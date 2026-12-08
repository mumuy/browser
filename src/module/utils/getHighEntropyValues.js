import globalThis from '../runtime/globalThis.js';

// 各模块共用一次高熵取值，避免一轮 getInfo 里重复十次异步往返
const keys = ['platform','platformVersion','formFactors','architecture','bitness','uaFullVersion','brands'];
let cache = null;

export default function(){
    if(!globalThis?.navigator?.userAgentData?.getHighEntropyValues){
        return Promise.resolve({});
    }
    if(!cache){
        cache = globalThis.navigator.userAgentData.getHighEntropyValues(keys).catch(()=>({}));
    }
    return cache;
}