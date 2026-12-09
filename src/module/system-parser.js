import _Windows from './system/Windows.js';
import _Linux from './system/Linux.js';
import _macOS from './system/macOS.js';
import _Android from './system/Android.js';
import _HarmonyOS from './system/HarmonyOS.js';
import _Ubuntu from './system/Ubuntu.js';
import _FreeBSD from './system/FreeBSD.js';
import _OpenBSD from './system/OpenBSD.js';
import _Debian from './system/Debian.js';
import _Deepin from './system/Deepin.js';
import _iOS from './system/iOS.js';
import _iPadOS from './system/iPadOS.js';
import _Windows_Phone from './system/Windows Phone.js';
import _BlackBerry from './system/BlackBerry.js';
import _MeeGo from './system/MeeGo.js';
import _Symbian from './system/Symbian.js';
import _Chrome_OS from './system/Chrome OS.js';
import _WebOS from './system/WebOS.js';
import _UOS from './system/UOS.js';
import _CentOS from './system/CentOS.js';
import _Fedora from './system/Fedora.js';
import _Gentoo from './system/Gentoo.js';
import _Red_Hat from './system/Red Hat.js';
import _SUSE from './system/SUSE.js';
import _Slackware from './system/Slackware.js';
import _Tizen from './system/Tizen.js';
import _watchOS from './system/watchOS.js';
import _Wear_OS from './system/Wear OS.js';
import _Fuchsia from './system/Fuchsia.js';

import userAgent from './runtime/userAgent.js';
import globalThis from './runtime/globalThis.js';
import getHighEntropyValues from './utils/getHighEntropyValues.js';

const systemList = [_Windows, _Linux, _macOS, _Android, _HarmonyOS, _Ubuntu, _FreeBSD, _OpenBSD, _Debian, _Deepin, _iOS, _iPadOS, _Windows_Phone, _BlackBerry, _MeeGo, _Symbian, _Chrome_OS, _WebOS, _UOS, _CentOS, _Fedora, _Gentoo, _Red_Hat, _SUSE, _Slackware, _Wear_OS, _Tizen, _watchOS, _Fuchsia];

systemList.forEach(item=>{
    if(!item.is){
        item.is = async function(){
            return item.parse().is;
        };
    }
    if(!item.version){
        item.version = async function(){
            return item.parse().version;
        };
    }
});


export default {
    name:'system',
    parse(ua = userAgent){
        let system = '';
        let systemVersion = '';
        for(let loader of systemList){
            let item = loader.parse(ua);
            if(item.is){
                system = loader.name;
                systemVersion = item.version;
            }
        }

        let platform = '';
        // Win64/Win32 令牌只在 Windows UA 里出现，Linux x86_64、CrOS x86_64 不能算 Windows
        // Windows CE 要先判，否则 UA 里的 x86 令牌会把它算成 Win32
        if(ua.includes('Windows CE')){
            platform = 'WinCE';
        }else if(ua.includes('Windows')&&ua.match(/(Win64|x64|WOW64)/i)){
            platform = 'Win64';
        }else if(ua.includes('Windows')&&ua.match(/(Win32|x86|WOW32)/i)){
            platform = 'Win32';
        }else if(ua.includes('Windows')&&ua.match(/ARM64|aarch64/i)){
            platform = 'ARM64';
        }else if(ua.includes('Windows')&&ua.match(/ARM/i)){
            platform = 'WinARM';
        }else if(ua.match(/x86_64|x64|AMD64/i)){
            platform = 'x64';
        }else if(ua.match(/i686|i386/i)){
            platform = 'x86';
        }else if(ua.match(/aarch64|arm64/i)){
            platform = 'ARM64';
        }else if(ua.match(/arm32|armv\d+l|aarch32/i)){
            platform = 'ARM32';
        }else if(ua.match(/iPhone/)){
            platform = 'iPhone';
        }else if(ua.match(/iPad/)){
            platform = 'iPad';
        }else if(ua.match(/iPod/)){
            platform = 'iPod';
        }else if(ua.match(/Android/)&&!ua.includes('Windows Phone')){
            // Windows Phone 10 的 UA 带 Android 兼容令牌，不能当成安卓平台
            platform = 'Android';
        }
    
        let architecture = '';
        let keyStr = ua+'|'+platform;
        if(keyStr.match(/armv?\d+|\bARM\b/i)){
            architecture = 'arm';
        }else if(keyStr.match(/aarch64|arm64/i)){
            architecture = 'arm';
        }else if(keyStr.match(/loongarch64/)){
            architecture = 'loongarch';
        }else if(system === 'iOS'||system === 'iPadOS'||system === 'watchOS'||system === 'HarmonyOS'){
            // 苹果移动设备与鸿蒙 UA 无架构令牌，iPhone 5s（2013）之后全是 arm64
            architecture = 'arm';
        }else if(system === 'Android'){
            // 安卓机型串无架构令牌，Google Play 自 2021 年起要求 64 位，x86 模拟器与极少数老机除外
            architecture = 'arm';
        }else{
            architecture = 'x86';
        }
        let bitness = ua.match(/Win64|x64|WOW64|x86_64|AMD64|aarch64|arm64|loongarch64/i)?64:32;
        // 苹果全系与主流安卓机早已只发 64 位内核，UA 冻结后无令牌只能按系统推断
        if(bitness === 32 && (system === 'iOS'||system === 'iPadOS'||system === 'watchOS'||system === 'macOS'||system === 'Android'||system === 'HarmonyOS')){
            bitness = 64;
        }

        return {
            system,
            systemVersion,
            platform,
            architecture,
            bitness
        };
    },
    async getInfo(){
        let {
            system,
            systemVersion,
            platform,
            architecture,
            bitness
        } = this.parse();
        for(let loader of systemList){
            if(await loader.is()){
                system = loader.name;
                systemVersion = await loader.version();
            }
        }

        // navigator.platform 在 64 位 Windows 上恒为 Win32，只在 UA 推不出平台时兜底
        if(!platform&&globalThis?.navigator?.platform){
            platform = globalThis.navigator.platform;
        }
        const hints = await getHighEntropyValues();
        architecture = hints.architecture||architecture;
        bitness = +hints.bitness||bitness;

        let cores = 1;
        if(globalThis?.navigator?.hardwareConcurrency){
            cores = globalThis.navigator.hardwareConcurrency;
        }

        return {
            system,
            systemVersion,
            platform,
            architecture,
            bitness,
            cores
        };
    }
}