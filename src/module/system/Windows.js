import userAgent from '../runtime/userAgent.js';
import getHighEntropyValues from '../utils/getHighEntropyValues.js';

export default {
    name:'Windows',
    parse(ua = userAgent){
        let version_number  = ua.match(/Windows NT ([\d.]+)/)?.[1]||'';
        let version_code = '';
        let hash = {
            '10.0':'10',
            '6.4':'10 Technical Preview',
            '6.3':'8.1',
            '6.2':'8',
            '6.1':'7',
            '6.0':'Vista',
            '5.2':'XP 64-bit',
            '5.1':'XP',
            '5.01':'2000 SP1',
            '5.0':'2000',
            '4.0':'NT',
            '4.90':'ME'
        };
        // 只认 Windows RT 的 "; ARM;" 写法，Windows 11 ARM 的 UA 带 ARM64 不是 RT
        if(ua.match(/;\s*ARM;/)){
            version_code = 'RT';
        }else if(ua.match(/Windows CE/)){
            version_code = 'CE';
        }else if(ua.match(/Phone|WPDesktop/)){
            version_code = 'Phone';
        }
        return {
            is:ua.includes('Windows'),
            version: version_code|| hash[version_number] || version_number
        };
    },
    async version(){
        let version = this.parse().version;
        const uaData = await getHighEntropyValues();
        if (uaData.platform === "Windows") {
            const majorPlatformVersion = parseInt(uaData.platformVersion.split('.')[0]);
            if(majorPlatformVersion>=13){
                version = '11';
            }else{
                version = '10';
            }
        }
        return version;
    }
}