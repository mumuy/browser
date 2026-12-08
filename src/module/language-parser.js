import globalThis from './runtime/globalThis.js';

export default {
    name:'language',
    parse(){
        return {};
    },
    async getInfo(){
        let language = globalThis?.navigator?.language||globalThis?.navigator?.languages?.[0]||globalThis?.navigator?.browserLanguage||globalThis?.navigator?.systemLanguage;
        if(typeof language != 'string'||!language){
            return {language:''};
        }
        // 语言段小写、脚本段首字母大写(Hans/Latn)、地区段大写(CN/US)
        let arr = language.split('-');
        arr[0] = arr[0].toLowerCase();
        for(let i=1;i<arr.length;i++){
            arr[i] = arr[i].length==4?arr[i].charAt(0).toUpperCase()+arr[i].slice(1).toLowerCase():arr[i].toUpperCase();
        }

        return {
            language:arr.join('-')
        };
    }
}