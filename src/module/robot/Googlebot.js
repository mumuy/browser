import userAgent from '../runtime/userAgent.js';

export default {
    name:'Googlebot',
    parse(ua = userAgent){
        // AdsBot/Mediapartners/GoogleOther/Google-Extended 都是谷歌自家抓取，统一归到 Googlebot
        return {
            is:/Googlebot|AdsBot-Google|Mediapartners-Google|GoogleOther|Google-Extended/i.test(ua),
            version:ua.match(/(?:Googlebot|AdsBot-Google|Mediapartners-Google|GoogleOther|Google-Extended)\/([\d.]+)/i)?.[1]||'',
        };
    }
}
