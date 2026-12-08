import userAgent from '../runtime/userAgent.js';

export default {
    name:'CCBot',
    parse(ua = userAgent){
        return {
            is:/CCBot\//i.test(ua),
            version:ua.match(/CCBot\/([\d.]+)/i)?.[1]||''
        };
    }
}
