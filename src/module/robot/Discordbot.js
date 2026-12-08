import userAgent from '../runtime/userAgent.js';

export default {
    name:'Discordbot',
    parse(ua = userAgent){
        return {
            is:ua.includes('Discordbot'),
            version:ua.match(/Discordbot\/([\d.]+)/)?.[1]||''
        };
    }
}