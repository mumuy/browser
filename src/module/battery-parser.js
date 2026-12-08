import globalThis from './runtime/globalThis.js';

export default {
    name:'battery',
    parse(){
        return {};
    },
    async getInfo(){
        // Battery API 缺失时（Safari、Firefox）不给假数据，用 null 表示未知
        let isCharging = null;
        let battery = null;
        if(globalThis?.navigator?.getBattery){
            const batteryManager = await globalThis.navigator.getBattery().catch(()=>null);
            if(batteryManager){
                isCharging = batteryManager.charging;
                battery = typeof batteryManager.level === 'number'?batteryManager.level:null;
            }
        }

        return {
            isCharging,
            battery
        };
    }
}