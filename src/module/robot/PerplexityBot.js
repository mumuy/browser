import userAgent from '../runtime/userAgent.js';

export default {
    name:'PerplexityBot',
    parse(ua = userAgent){
        return {
            is:/Perplexity(?:Bot|User(?:Agent)?|Crawler)/i.test(ua),
            version:ua.match(/Perplexity(?:Bot|User(?:Agent)?|Crawler)\/([\d.]+)/i)?.[1]||''
        };
    }
}
