import globalThis from './runtime/globalThis.js';

// 隐藏标签页不触发 requestAnimationFrame，超时后用已采集到的帧算，采集不足则返回 0
async function getScreenFPS(){
    let raf = globalThis?.requestAnimationFrame;
    if(typeof raf!=='function'){
        return 0;
    }
    // rAF 脱离 Window 调用会 Illegal invocation，这里通过 globalThis 取属性再调用
    let requestFrame = function(timestampCallback){
        globalThis.requestAnimationFrame(timestampCallback);
    };
    return new Promise(function(resolve){
        let lastTime = 0;
        let count = 1;
        let list = [];
        let handler = null;
        let finish = function(){
            handler&&clearTimeout(handler);
            // 去掉最高最低各一个间隔后仍需剩 2 个样本，否则算不出刷新率
            if(list.length<4){
                resolve(0);
                return;
            }
            list.sort((a,b)=>a-b);
            list = list.slice(1,-1);
            let sum = list.reduce((a,b)=>a+b,0);
            resolve(Math.round(list.length*1000/sum));
        };
        let tick = function(timestamp){
            if(lastTime>0){
                if(count<12){   // 最多采集 11 个帧间隙
                    list.push(timestamp-lastTime);
                    lastTime = timestamp;
                    count++;
                    requestFrame(tick);
                }else{
                    finish();
                }
            }else{
                lastTime = timestamp;
                requestFrame(tick);
            }
        };
        handler = setTimeout(finish,1000);
        requestFrame(tick);
    });
}

export default {
    name:'screen',
    parse(){
        // 像素比
        const devicePixelRatio = globalThis?.devicePixelRatio||1;
        // 屏幕尺寸
        const screenDesignWidth = globalThis?.screen?.width||0;        // 逻辑尺寸
        const screenDesignHeight = globalThis?.screen?.height||0;      // 逻辑尺寸
        return {
            screenDesignWidth,
            screenDesignHeight,
            screenWidth:screenDesignWidth * devicePixelRatio,
            screenHeight:screenDesignHeight * devicePixelRatio,
            clientWidth:globalThis?.document?.documentElement?.clientWidth||globalThis?.document?.body?.clientWidth||0,
            clientHeight:globalThis?.document?.documentElement?.clientHeight||globalThis?.document?.body?.clientHeight||0,
            screenColorDepth:globalThis?.screen?.colorDepth||0,
            screenPixelDepth:globalThis?.screen?.pixelDepth||0,
            screenOrientation:globalThis?.screen?.orientation?.type||'',
            isTouch:globalThis?.navigator?.maxTouchPoints>0||false
        };
    },
    async getInfo(){
        let {
            screenDesignWidth,
            screenDesignHeight,
            screenWidth,
            screenHeight,
            clientWidth,
            clientHeight,
            screenColorDepth,
            screenPixelDepth,
            screenOrientation,
            isTouch
        } = this.parse();
        // 屏幕刷新率
        const screenFPS = await getScreenFPS();

        return {
            screenDesignWidth,
            screenDesignHeight,
            screenWidth,
            screenHeight,
            clientWidth,
            clientHeight,
            screenFPS,
            screenColorDepth,
            screenPixelDepth,
            screenOrientation,
            isTouch
        };
    }
}