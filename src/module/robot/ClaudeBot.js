import userAgent from '../runtime/userAgent.js';

export default {
    name:'ClaudeBot',
    parse(ua = userAgent){
        // Claude 家族与 anthropic-ai 都是 Anthropic 自家抓取，统一归到 ClaudeBot
        return {
            is:/Claude(?:Bot|-User|-SearchBot|-Agent|-Data-Access|-Web)|anthropic-ai|claude-web/i.test(ua),
            version:ua.match(/Claude(?:Bot|-User|-SearchBot|-Agent|-Data-Access|-Web)?\/([\d.]+)/i)?.[1]
            ||ua.match(/(?:anthropic-ai|claude-web)\/([\d.]+)/i)?.[1]
            ||''
        };
    }
}
