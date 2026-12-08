import userAgent from '../runtime/userAgent.js';

export default {
    name:'FacebookBot',
    parse(ua = userAgent){
        // meta-external* / meta-webindexer 与 FacebookBot 都是 Meta 自家抓取，统一归到 FacebookBot
        return {
            is:/FacebookBot|meta-external|meta-webindexer|Meta-External|Meta-WebIndexer/i.test(ua),
            version:ua.match(/(?:FacebookBot|meta-externalagent|meta-externalfetcher|meta-externalads|meta-webindexer)\/([\d.]+)/i)?.[1]||''
        };
    }
}
