import _Mobile from './device/Mobile.js';
import _Tablet from './device/Tablet.js';
import _Wearable from './device/Wearable.js';

import globalThis from './runtime/globalThis.js';
import userAgent from './runtime/userAgent.js';

let deviceList = [_Mobile,_Tablet,_Wearable];

deviceList.forEach(item=>{
    if(!item.is){
        item.is = async function(){
            return item.parse().is;
        };
    }
});

export default {
    name:'device',
    parse(ua = userAgent){
        let device = 'Desktop';
        for(let loader of deviceList){
            if(loader.parse(ua).is){
                device = loader.name;
            }
        }
        return {
            device
        };
    },
    async getInfo(){
        let devicePixelRatio = globalThis?.devicePixelRatio||1;
        // 不支持 deviceMemory 的浏览器（Safari、Firefox）不给假数据，用 null 表示未知
        let deviceMemory = globalThis?.navigator?.deviceMemory||null;
        let data = this.parse();
        for(let loader of deviceList){
            if(await loader.is()){
                data.device = loader.name;
            }
        }
        return Object.assign({
            devicePixelRatio,
            deviceMemory
        },data);
    }
}