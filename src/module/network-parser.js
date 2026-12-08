import globalThis from './runtime/globalThis.js';
import getPublicIP from './method/getPublicIP.js';

export default {
    name:'network',
    parse(){
        return {};
    },
    async getInfo(){
        let network = '';
        let bandWidth = 0;
        let connection = globalThis?.navigator?.connection;
        if(connection){
            // effectiveType 是新标准（4g/3g/2g/slow-2g），type 是旧 Firefox 枚举
            network = connection.effectiveType || connection.type || '';
            bandWidth = connection.downlink || 0;
            // 旧版 Chrome 的 type 是数字枚举，2 表示 wifi；unknown 不猜成 wifi
            if(network == '2'){
                network = 'wifi';
            }else if(network == 'unknown'){
                network = '';
            }
        }
        let isOnline = globalThis?.navigator?.onLine||false;
        let ip = await getPublicIP().catch(()=>'');
        return {
            network,
            bandWidth,
            isOnline,
            ip
        };
    }
}