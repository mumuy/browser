import userAgent from '../runtime/userAgent.js';
import _Tizen from '../system/Tizen.js';
import _watchOS from '../system/watchOS.js';
import _Wear_OS from '../system/Wear OS.js';

export default {
    name:'Wearable',
    parse(ua = userAgent){
        let tizen = _Tizen.parse(ua);
        let watchos = _watchOS.parse(ua);
        let wearos = _Wear_OS.parse(ua);
        return {
            is: tizen.is
                ||watchos.is
                ||wearos.is,
            version:tizen.version
                ||watchos.version
                ||wearos.version
        };
    }
}