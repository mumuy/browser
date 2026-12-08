import userAgent from '../runtime/userAgent.js';

export default {
    name:'Slackbot',
    parse(ua = userAgent){
        // Slackbot / Slackbot-LinkExpanding / Slack-ImgProxy 都是 Slack 自家抓取，版本号用空格分隔
        return {
            is:/Slackbot|Slack-ImgProxy/i.test(ua),
            version:ua.match(/(?:Slackbot-LinkExpanding|Slackbot|Slack-ImgProxy) ([\d.]+)/i)?.[1]||''
        };
    }
}