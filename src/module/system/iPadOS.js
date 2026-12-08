import userAgent from '../runtime/userAgent.js';
import globalThis from '../runtime/globalThis.js';

// iPadOS 请求桌面版后 UA 冻结为 Macintosh，没有系统版本令牌，只有 Safari 的 Version/ 令牌继续跟随真实系统版本
function getVersionFromUA(ua){
    let osVersion = ua.match(/OS ([\d_]+) like/)?.[1].replace(/_/g, '.')||'';
    let safariVersion = ua.match(/like Gecko\) Version\/([\d.]+)/)?.[1]||'';
    return +safariVersion.split('.')[0] > +osVersion.split('.')[0]? safariVersion: osVersion;
}

export default {
    name:'iPadOS',
    parse(ua = userAgent){
        return {
            is:ua.includes('iPad'),
            version:getVersionFromUA(ua)
        };
    },
    async is(){
        let isMatch = this.parse().is;
        if(!isMatch){
            // iPad 的 Client Hints 平台与 iPhone 同为 iOS，需再看 formFactors 是否为 tablet
            if(globalThis?.navigator?.userAgentData){
                const uaData = await globalThis.navigator.userAgentData.getHighEntropyValues([
                    "platform",
                    "formFactors"
                ]);
                if(uaData.platform === "iOS" && (uaData.formFactors||[]).includes("tablet")){
                    return true;
                }
            }
            // 桌面版 UA 与真机 Mac 完全一致，真机 Mac 不支持触控
            return globalThis?.navigator?.platform === 'MacIntel' && globalThis?.navigator?.maxTouchPoints > 1;
        }
        return isMatch;
    },
    async version(){
        let version = this.parse().version;
        if(globalThis?.navigator?.userAgentData){
            const uaData = await globalThis.navigator.userAgentData.getHighEntropyValues([
                "platformVersion"
            ]);
            if(uaData.platform === "iOS"){
                version = uaData.platformVersion||version;
            }
        }
        return version;
    }
}
