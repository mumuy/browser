import globalThis from '../runtime/globalThis.js';

export default {
    name:'webgl',
    is(){
        if (!globalThis?.document) {
            return false;
        }
        const $canvas = globalThis.document.createElement('canvas');
        const gl =  $canvas.getContext('webgl')||$canvas.getContext('experimental-webgl');
        // 不引用 WebGLRenderingContext 全局，部分有 DOM 无该构造器的环境会直接抛错
        return !!gl;
    }
};