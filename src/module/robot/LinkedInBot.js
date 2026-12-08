import userAgent from '../runtime/userAgent.js';

export default {
    name:'LinkedInBot',
    parse(ua = userAgent){
        return {
            is:ua.includes('LinkedInBot'),
            version:ua.match(/LinkedInBot\/([\d.]+)/)?.[1]||''
        };
    }
}