import userAgent from '../runtime/userAgent.js';

export default {
    name:'HONOR',
    parse(ua = userAgent){
        return {
            // 机型串里也含 HONOR，只认荣耀浏览器自己的 token
            is:ua.includes('bdhonorbrowser/'),
            version:ua.match(/bdhonorbrowser\/([\d.]+)/)?.[1]||''
        };
    }
}
