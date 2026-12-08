import userAgent from '../runtime/userAgent.js';

export default {
    name:'Redditbot',
    parse(ua = userAgent){
        // 实际日志里多为小写 redditbot
        return {
            is:/Redditbot/i.test(ua),
            version:ua.match(/Redditbot\/([\d.]+)/i)?.[1]||''
        };
    }
}