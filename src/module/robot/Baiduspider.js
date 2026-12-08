import userAgent from '../runtime/userAgent.js';

export default {
    name:'Baiduspider',
    parse(ua = userAgent){
        return {
            is:/baiduspider/i.test(ua),
            version:ua.match(/Baiduspider(?:-render)?\/([\d.]+)/i)?.[1]||''
        };
    }
}
