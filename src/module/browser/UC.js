import userAgent from '../runtime/userAgent.js';

export default {
    name:'UC',
    parse(ua = userAgent){
        return {
            // 大小写混排的内核（ucbrowser/、UCBrowser/、UBrowser/、UCWEB/）都要认
            is:/(?:UCBrowser|UBrowser|UCWEB)\//i.test(ua),
            version:ua.match(/U[CU]Browser\/([\d.]+)/i)?.[1]
                ||ua.match(/UCWEB\/([\d.]+)/i)?.[1]
                ||''
        };
    }
}
