import userAgent from '../runtime/userAgent.js';

export default {
    name:'Sogouspider',
    parse(ua = userAgent){
        return {
            is:/sogou\s+\S+\s+spider\/[\d.]+/i.test(ua),
            version:ua.match(/sogou\s+\S+\s+spider\/([\d.]+)/i)?.[1]||''
        };
    }
}
