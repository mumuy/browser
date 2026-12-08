import userAgent from '../runtime/userAgent.js';

export default {
    name:'DuckAssistBot',
    parse(ua = userAgent){
        return {
            is:/DuckAssistBot/i.test(ua),
            version:ua.match(/DuckAssistBot\/([\d.]+)/i)?.[1]||''
        };
    }
}
