import userAgent from '../runtime/userAgent.js';

export default {
    name:'Opera',
    parse(ua = userAgent){
        return {
            is:ua.includes('Opera')
                ||ua.includes('OPR')
                ||/(?:OPiOS|OPT)\//.test(ua),
            // 新版 Opera 的 UA 固定带 Opera/9.80 伪装串，先取 OPR/ 与 Opera Mini/ 的真实版本
            version:ua.match(/OPR\/([\d.]+)/)?.[1]
                ||ua.match(/Opera Mini\/([\d.]+)/)?.[1]
                ||ua.match(/OPiOS\/([\d.]+)/)?.[1]
                ||ua.match(/OPT\/([\d.]+)/)?.[1]
                ||ua.match(/Version\/([\d.]+)/)?.[1]
                ||ua.match(/Opera\/([\d.]+)/)?.[1]
                ||''
        };
    }
}
