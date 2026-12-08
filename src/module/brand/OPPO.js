import userAgent from '../runtime/userAgent.js';

export default {
    name:'OPPO',
    parse(ua = userAgent){
        return {
            is:ua.includes('HeyTapBrowser'),
            version:ua.match(/HeyTapBrowser\/([\d.]+)/)?.[1]||'',
        };
    }
}