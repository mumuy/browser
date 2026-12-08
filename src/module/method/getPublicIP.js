import globalThis from '../runtime/globalThis.js';

const reg = {
    'IPv4':/\b((25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\b/,
    'IPv6':/\b(?:[A-F0-9]{1,4}:){7}[A-F0-9]{1,4}\b/i
};
const PeerConnection = globalThis.RTCPeerConnection || globalThis.mozRTCPeerConnection || globalThis.webkitRTCPeerConnection;

// 内网、回环、链路本地地址，公网候选优先
const isPrivate = function(ip){
    return /^(0\.|10\.|127\.|169\.254\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(ip)||/^(::1$|fe80:|f[cd])/i.test(ip);
};

export default async function(){
    const ipSet = new Set();
    const onicecandidate = (ice) => {
        const candidate = ice?.candidate?.candidate;
        if (candidate) {
            for (const regex of [reg['IPv4'], reg['IPv6']]) {
                const match = candidate.match(regex);
                if (match) {
                    ipSet.add(match[0]);
                }
            }
        }
    };
    return new Promise(function(resolve){
        if(PeerConnection){
            let conn = null;
            try{
                conn = new PeerConnection({
                    iceServers: [{
                        urls: 'stun:stun.cloudflare.com:3478'
                    },{
                        urls: 'stun:stun.l.google.com:19302',
                    },{
                        urls: 'stun:stun.services.mozilla.com'
                    }]
                });
            }catch{
                // 策略禁用 ICE 时构造函数直接抛错
                return resolve('');
            }
            conn.addEventListener('icecandidate', onicecandidate);
            conn.createDataChannel('');
            let count = 15;
            let handler = null;
            let finish = function(){
                closeConnect();
                let ips = [...ipSet];
                let publicIPs = ips.filter(ip=>!isPrivate(ip));
                let list = publicIPs.length?publicIPs:ips;
                resolve(list[list.length-1]||'');
            };
            function closeConnect(){
                try {
                    conn.removeEventListener('icecandidate', onicecandidate);
                    conn.close();
                }catch{
                }
                handler&&clearInterval(handler);
            }
            // setLocalDescription 也可能被策略拒绝，统一兜住避免未处理的 Promise 拒绝
            conn.createOffer().then(offer=>conn.setLocalDescription(offer)).catch(()=>{
                closeConnect();
                resolve('');
            });
            // 候选收集结束就不再等，避免固定空转
            conn.addEventListener('icegatheringstatechange', () => {
                if(conn.iceGatheringState === 'complete'){
                    finish();
                }
            });
            handler = setInterval(function(){
                if(ipSet.size){
                    finish();
                }else if(count){
                    count--;
                }else{
                    finish();
                }
            }, 100);
        }else{
            resolve('');
        }
    });
};