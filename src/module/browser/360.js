import _Chrome from './Chrome.js';
import getMime from '../method/getMime.js';
import userAgent from '../runtime/userAgent.js';
import globalThis from '../runtime/globalThis.js';

export default {
    name: '360',
    parse(ua = userAgent){
        return {
            is:ua.includes('QihooBrowser')
                ||ua.includes('QHBrowser')
                ||ua.includes('360Browser')
                ||ua.includes('360AIBrowser')
                ||ua.includes('Browser (v'),
            version:ua.match(/QihooBrowser(?:HD)?\/([\d.]+)/)?.[1]
                ||ua.match(/360AIBrowser\/([\d.]+)/)?.[1]
                ||ua.match(/360Browser\/([\d.]+)/)?.[1]
                ||ua.match(/Browser \(v([\d.]+)/)?.[1]
                ||''
        };
    },
    async is() {
        let isMatch = this.parse().is;
        // 不用 remoting-viewer/asx 判断：正版 Chrome 也会注册这两个 MIME，会把 Chrome 误判成 360
        if (globalThis?.chrome) {
            let chrome_version = parseInt(_Chrome.parse().version);
            if (getMime("type", "application/360softmgrplugin") || getMime("type", "application/mozilla-npqihooquicklogin") || getMime("type", "application/npjlgplayer3-chrome-jlp")) {
                isMatch = true;
            } else if (chrome_version > 36 && globalThis?.showModalDialog) {
                isMatch = true;
            }
        }
        return isMatch;
    }
}
