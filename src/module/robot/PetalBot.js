import userAgent from '../runtime/userAgent.js';
export default {
    name:'PetalBot',
    parse(ua = userAgent){
        return {
            is:/petalbot/i.test(ua),
            version:ua.match(/PetalBot\/([\d.]+)/)?.[1]||''
        };
    }
}
