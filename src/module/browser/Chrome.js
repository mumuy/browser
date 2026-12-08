import userAgent from '../runtime/userAgent.js';
import globalThis from '../runtime/globalThis.js';
import getHighEntropyValues from '../utils/getHighEntropyValues.js';

export default {
    name:'Chrome',
    parse(ua = userAgent){
        return {
            is:ua.includes('Chrome')
                ||ua.includes('CriOS'),
            version:ua.match(/Chrome\/([\d.]+)/)?.[1]
                ||ua.match(/CriOS\/([\d.]+)/)?.[1]
                ||''
        };
    },
    async version() {
        if (globalThis?.navigator?.userAgentData?.getHighEntropyValues) {
            const item = await getHighEntropyValues();
            return item.uaFullVersion || '';
        }
        return this.parse().version;
    }
}