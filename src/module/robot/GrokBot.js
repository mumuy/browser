import userAgent from '../runtime/userAgent.js';

export default {
    name:'GrokBot',
    parse(ua = userAgent){
        // GrokBot / Grok-DeepSearch / xAI-Grok 都是 xAI 自家抓取，统一归到 GrokBot
        return {
            is:/GrokBot|Grok-DeepSearch|xAI-Grok/i.test(ua),
            version:ua.match(/(?:GrokBot-LinkPreview|GrokBot|Grok-DeepSearch|xAI-Grok)\/([\d.]+)/i)?.[1]||''
        };
    }
}
