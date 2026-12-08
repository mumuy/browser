import userAgent from '../runtime/userAgent.js';

export default {
    name:'Pinterestbot',
    parse(ua = userAgent){
        return {
            is:/Pinterestbot/i.test(ua),
            version:ua.match(/Pinterestbot\/([\d.]+)/i)?.[1]||''
        };
    }
}