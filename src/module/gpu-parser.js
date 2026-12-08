import globalThis from './runtime/globalThis.js';

export default {
    name:'gpu',
    parse(){
        return {};
    },
    async getInfo(){
        let gpu = '';
        let gpuModel = '';
        if(globalThis?.document){
            let $canvas = globalThis.document.createElement('canvas');
            let webgl = $canvas.getContext('webgl')||$canvas.getContext('experimental-webgl');
            if(webgl){
                // 部分内核（Firefox 开启防指纹）拿不到该扩展，只能返回空值
                let debugInfo = webgl.getExtension('WEBGL_debug_renderer_info');
                let gpu_str = debugInfo?webgl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL)||'':'';
                gpu = gpu_str.match(/ANGLE \((.+?),/)?.[1]||'';
                gpuModel = gpu_str.match(/, (.+?) (\(|vs_)/)?.[1]||'';
                if(!gpu&&!gpuModel&&gpu_str){
                    // 非 ANGLE 串（Firefox/Linux Mesa、Apple 原生 GL）本身就是型号
                    gpuModel = gpu_str;
                    gpu = gpu_str.match(/NVIDIA|AMD|ATI|Intel|Apple|ARM|Qualcomm|Samsung|Google|Microsoft|VMware|Imagination|PowerVR|Vivante|Broadcom|Nouveau|llvmpipe|SwiftShader/i)?.[0]||'';
                }
                webgl.getExtension('WEBGL_lose_context')?.loseContext();
            }
        }

        return {
            gpu,
            gpuModel
        };
    }
}