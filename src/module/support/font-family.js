import globalThis from '../runtime/globalThis.js';

const defaultValue = 'Arial';
const world = '永';
const fontSize = 100;
const width = 100;
const height = 100;

let context = null;
let baseData = null;

// 画布与基线字形只建一次，字体指纹要连续测几十个字体
const getContext = function(){
    if(context){
        return context;
    }
    if(!globalThis?.document){
        return null;
    }
    let $canvas = globalThis.document.createElement('canvas');
    context = $canvas.getContext('2d',{willReadFrequently:true});
    if(!context){
        // canvas 被禁用时无法测量字形
        return null;
    }
    $canvas.width = width;
    $canvas.height = height;
    context.textAlign = 'center';
    context.fillStyle = 'black';
    context.textBaseline = 'middle';
    return context;
};

const getPixels = function(fontFamily){
    context.clearRect(0,0,width,height);
    context.font = `${fontSize}px '${fontFamily}', ${defaultValue}`;
    context.fillText(world,width/2,height/2);
    return context.getImageData(0,0,width,height).data;
};

// 逐个比对非零像素，不同即返回；不拼字符串，避免 [1,23] 与 [12,3] 拼成同一串误判为相同
const isSame = function(a,b){
    let i = 0,j = 0;
    while(i<a.length&&j<b.length){
        while(i<a.length&&!a[i]){i++;}
        while(j<b.length&&!b[j]){j++;}
        if(i>=a.length||j>=b.length){
            break;
        }
        if(a[i]!==b[j]){
            return false;
        }
        i++;
        j++;
    }
    while(i<a.length&&!a[i]){i++;}
    while(j<b.length&&!b[j]){j++;}
    return i>=a.length&&j>=b.length;
};

export default {
    name:'font-family',
    is(value='Arial'){
        if(typeof value != 'string'||!getContext()){
            return false;
        }
        if(!baseData){
            baseData = getPixels(defaultValue);
        }
        return !isSame(baseData,getPixels(value));
    }
};