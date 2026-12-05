import userAgent from '../runtime/userAgent.js';
import globalThis from '../runtime/globalThis.js';

// iOS 26 起 WebKit 把 UA 中的系统版本令牌冻结在 18_x，只有 Safari 的 Version/ 令牌继续跟随真实系统版本
function getVersionFromUA(ua){
    let osVersion = ua.match(/OS ([\d_]+) like/)?.[1].replace(/_/g, '.')||'';
    let safariVersion = ua.match(/like Gecko\) Version\/([\d.]+)/)?.[1]||'';
    return +safariVersion.split('.')[0] > +osVersion.split('.')[0]? safariVersion: osVersion;
}

export default {
    name:'iOS',
    parse(ua = userAgent){
        return {
            is:ua.includes('like Mac OS X'),
            version:getVersionFromUA(ua)
        };
    },
    async is(){
        let isMatch = this.parse().is;
        if(!isMatch){
            if(globalThis?.navigator?.userAgentData){
                const uaData = await globalThis.navigator.userAgentData.getHighEntropyValues([
                    "platform"
                ]);
                return uaData.platform === "iOS";
            }
        }
        return isMatch;
    },
    async version() {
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
