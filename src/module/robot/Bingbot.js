import userAgent from '../runtime/userAgent.js';

export default {
    name:'Bingbot',
    parse(ua = userAgent){
        return {
            is:/bingbot/i.test(ua),
            version:ua.match(/bingbot\/([\d.]+)/)?.[1]||''
        };
    }
}