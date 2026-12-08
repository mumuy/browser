import userAgent from '../runtime/userAgent.js';
import globalThis from '../runtime/globalThis.js';

// macOS 11 起 WebKit 把 UA 中的系统版本令牌冻结在 10_15_7，只有 Safari 的 Version/ 令牌继续跟随真实系统版本
// Safari 14~18 对应 macOS 11~15，Safari 26 起与系统同号，次版本两边同步发布
function getVersionFromUA(ua){
    let osVersion = ua.match(/Mac OS X -?([\d_\.]+)/)?.[1].replace(/_/g, '.')||'';
    let safariVersion = ua.match(/like Gecko\) Version\/([\d.]+)/)?.[1]||'';
    let major = +safariVersion.split('.')[0];
    if(major>=14&&major<=18){
        return safariVersion.replace(/^1[4-8]/, major-3);
    }
    if(major>=19){
        return safariVersion;
    }
    return osVersion;
}

export default {
    name:'macOS',
    parse(ua = userAgent){
        return {
            is:ua.includes('Macintosh'),
            version:getVersionFromUA(ua)
        };
    },
    async is(){
        let isMatch = this.parse().is;
        if(globalThis?.navigator?.userAgentData){
            const uaData = await globalThis.navigator.userAgentData.getHighEntropyValues([
                "platform"
            ]);
            if(uaData.platform){
                return uaData.platform === "macOS";
            }
        }
        // iPadOS 桌面版 UA 冻结为 Macintosh，真机 Mac 不支持触控
        if(globalThis?.navigator?.platform === 'MacIntel' && globalThis?.navigator?.maxTouchPoints > 1){
            return false;
        }
        return isMatch;
    },
    async version(){
        let version = this.parse().version;
        if(globalThis?.navigator?.userAgentData){
            const uaData = await globalThis.navigator.userAgentData.getHighEntropyValues([
                "platformVersion"
            ]);
            if(uaData.platform === "macOS"){
                version = uaData.platformVersion||version;
            }
        }
        return version;
    }
}
