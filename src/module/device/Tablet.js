import userAgent from '../runtime/userAgent.js';
import globalThis from '../runtime/globalThis.js';

export default {
    name:'Tablet',
    parse(ua = userAgent){
        return {
            is:ua.includes('Tablet')
                ||ua.includes('Pad')
                ||ua.includes('Nexus 7')
        };
    },
    async is(){
        if(this.parse().is){
            return true;
        }
        // iPadOS 桌面版 UA 冻结为 Macintosh，真机 Mac 不支持触控
        if(globalThis?.navigator?.platform === 'MacIntel' && globalThis?.navigator?.maxTouchPoints > 1){
            return true;
        }
        // 安卓平板 UA 既无 Tablet/Pad 令牌也不含 Mobi，按 Android + 触摸 + 最小视边判断
        return /Android/.test(userAgent||'')
            && globalThis?.navigator?.maxTouchPoints > 0
            && Math.min(globalThis?.innerWidth||0,globalThis?.innerHeight||0) >= 600;
    }
}