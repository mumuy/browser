import {describe,it} from 'node:test';
import assert from 'node:assert/strict';
import browser from '../src/browser.js';
import screenParser from '../src/module/screen-parser.js';
import languageParser from '../src/module/language-parser.js';

const ua = {
    windowsChrome:'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
    windows7:'Mozilla/5.0 (Windows NT 6.1; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/109.0.0.0 Safari/537.36',
    windowsArm64:'Mozilla/5.0 (Windows NT 10.0; ARM64; Touch) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36 Edg/126.0.0.0',
    windowsRT:'Mozilla/5.0 (compatible; MSIE 10.0; Windows NT 6.2; ARM; Touch)',
    windowsCE:'Mozilla/4.0 (compatible; MSIE 6.0; Windows CE; IEMobile 7.11)',
    windowsCEX86:'Mozilla/4.0 (compatible; MSIE 6.0; Windows CE; IEMobile 7.11; x86)',
    windowsPhone10:'Mozilla/5.0 (Windows Phone 10.0; Android 6.0.1; Microsoft; Lumia 950) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/52.0.2743.116 Mobile Safari/537.36 Edge/15.15063',
    windowsPhone81:'Mozilla/5.0 (Windows Phone 8.1; ARM; Microsoft; Lumia 930) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/46.0.2490.76 Mobile Safari/537.36 Edge/12.10536',
    macChrome:'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
    macSafari:'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Safari/605.1.15',
    iPhone:'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1',
    ipadClassic:'Mozilla/5.0 (iPad; CPU OS 15_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.0 Mobile/15E148 Safari/604.1',
    crios:'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/126.0.6478.58 Mobile/15E148 Safari/604.1',
    androidPhone:'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36',
    harmonyOS:'Mozilla/5.0 (Phone; OpenHarmony 5.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36 ArkWeb/4.1.6.1 Mobile HuaweiBrowser/13.0.5.301',
    linuxX64:'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
    chromeOS:'Mozilla/5.0 (X11; CrOS x86_64 14541.0.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
    freebsdAmd64:'Mozilla/5.0 (X11; FreeBSD amd64; rv:109.0) Gecko/20100101 Firefox/115.0',
    linuxArmv7:'Mozilla/5.0 (X11; Linux armv7l) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
    linuxI686:'Mozilla/5.0 (X11; Linux i686) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
    qqBrowser:'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/90.0.4430.212 Safari/537.36 QQBrowser/7.5.16328.400',
    ucBrowser:'Mozilla/5.0 (Linux; U; Android 12; zh-CN; PEHM00 Build/SKQ1.211019.001) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 UCBrowser/15.5.2.1223 UCCore/2.6.6.0084 Mobile Safari/537.36',
    operaMini:'Mozilla/5.0 (iPhone; CPU iPhone OS 11_3 like Mac OS X) AppleWebKit/604.1.34 (KHTML, like Gecko) OPiOS/16.0.1.134363 Mobile/15E216 Safari/604.1',
    kindleSilk:'Mozilla/5.0 (Linux; U; Android 4.0.3; de-de; Kindle Fire Build/IML74K) AppleWebKit/534.30 (KHTML, like Gecko) Version/4.0 Mobile Safari/534.30 Silk/3.68',
    vivaldi:'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36 Vivaldi/6.10.2979.76',
    baiduApp:'Mozilla/5.0 (Linux; Android 12; M2102J2SC Build/SDK42) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/100.0.4896.58 Mobile Safari/537.36 baiduboxapp/13.18.0.10 (Baidu; P1 12)',
    honorBrowser:'Mozilla/5.0 (Linux; Android 14; FNE-AN00 Build/UKQ1.231108.001; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/116.0.0.0 Mobile Safari/537.36 bdhonorbrowser/12.15.1.101',
    headless:'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/126.0.6478.126 Safari/537.36',
    chromeBottle:'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36 Bottle/0.9.5',
    fastClient:'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36 YandexFastClient',
    googlebot:'Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
    googleAdsBot:'Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36 (compatible; AdsBot-Google-Mobile; +http://www.google.com/mobile/adsbot.html)',
    googleExtended:'Mozilla/5.0 (compatible; Google-Extended/1.0; +http://plus.google.com/Google-Extended.html)',
    baiduspider:'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Baiduspider-render/2.0; +http://www.baidu.com/search/spider.html)',
    sogouspider:'Sogou web spider/4.0(+http://www.sogou.com/docs/help/webmasters.htm#07)',
    bytespider:'Mozilla/5.0 (Linux; Android 5.0) AppleWebKit/537.36 (KHTML, like Gecko) Mobile Safari/537.36 (compatible; Bytespider; spider-feedback@bytedance.com)',
    perplexity:'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36; compatible; PerplexityBot/1.1; +https://perplexity.ai/perplexitybot',
    ccb:'Mozilla/5.0 (compatible; CCBot/2.0; https://commoncrawl.org/faq/)',
    claudeUser:'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Claude-User/1.0; +claude-user@anthropic.com)',
    metaExternal:'Mozilla/5.0 (compatible; meta-externalagent/1.1 (+https://developers.facebook.com/docs/sharing/webmasters/crawler))',
    facebookBot:'Mozilla/5.0 (compatible; FacebookBot/1.0; +https://developers.facebook.com/docs/sharing/webmasters/facebookbot/)',
    grokBot:'GrokBot/1.0 (+https://x.ai)',
    duckassist:'Mozilla/5.0 (compatible; DuckAssistBot/1.0; +https://duck.ai/)',
    linkedinBot:'LinkedInBot/1.0 (compatible; Mozilla/5.0; Apache-HttpClient +http://www.linkedin.com)',
    discordBot:'Mozilla/5.0 (compatible; Discordbot/2.0; +https://discordapp.com)',
    slackBot:'Slackbot 1.0 (+https://api.slack.com/robots)',
    slackLinkExpanding:'Slackbot-LinkExpanding 1.0 (+https://api.slack.com/robots)',
    slackImgProxy:'Slack-ImgProxy 0.19 (+https://api.slack.com/robots)',
    pinterestBot:'Mozilla/5.0 (compatible; Pinterestbot/1.0; +http://www.pinterest.com/bot.html)',
    redditBot:'Mozilla/5.0 (compatible; redditbot/1.0; +http://www.reddit.com/feedback)',
};

describe('browser - 浏览器识别',()=>{
    it('桌面内核浏览器',()=>{
        assert.equal(browser.parse(ua.windowsChrome).browser,'Chrome');
        assert.equal(browser.parse(ua.windowsChrome).browserVersion,'126.0.0.0');
        assert.equal(browser.parse(ua.windowsChrome).engine,'Blink');
        assert.equal(browser.parse(ua.macSafari).browser,'Safari');
        assert.equal(browser.parse(ua.macSafari).engine,'WebKit');
        assert.equal(browser.parse(ua.windowsArm64).browser,'Edge');
        assert.equal(browser.parse(ua.vivaldi).browser,'Vivaldi');
        assert.equal(browser.parse(ua.vivaldi).browserVersion,'6.10.2979.76');
    });
    it('国产与移动浏览器取自身版本而非 Chrome 版本',()=>{
        assert.equal(browser.parse(ua.qqBrowser).browser,'QQBrowser');
        assert.equal(browser.parse(ua.qqBrowser).browserVersion,'7.5.16328.400');
        assert.equal(browser.parse(ua.ucBrowser).browser,'UC');
        assert.equal(browser.parse(ua.ucBrowser).browserVersion,'15.5.2.1223');
        assert.equal(browser.parse(ua.operaMini).browser,'Opera');
        assert.equal(browser.parse(ua.operaMini).browserVersion,'16.0.1.134363');
        assert.equal(browser.parse(ua.kindleSilk).browser,'Kindle');
        assert.equal(browser.parse(ua.kindleSilk).browserVersion,'3.68');
    });
    it('iOS 上的三方浏览器内核仍是 WebKit',()=>{
        assert.equal(browser.parse(ua.crios).browser,'Chrome');
        assert.equal(browser.parse(ua.crios).engine,'WebKit');
    });
    it('品牌浏览器不再被机型串覆盖',()=>{
        assert.equal(browser.parse(ua.honorBrowser).browser,'HONOR');
        assert.equal(browser.parse(ua.baiduApp).browser,'Baidu');
        assert.equal(browser.parse(ua.baiduApp).browserVersion,'13.18.0.10');
    });
    it('空 UA 不抛异常',()=>{
        assert.doesNotThrow(()=>browser.parse(''));
        assert.doesNotThrow(()=>browser.parse(undefined));
    });
});

describe('system - 系统与平台识别',()=>{
    it('Windows 版本与平台',()=>{
        assert.equal(browser.parse(ua.windowsChrome).system,'Windows');
        assert.equal(browser.parse(ua.windowsChrome).systemVersion,'10');
        assert.equal(browser.parse(ua.windowsChrome).platform,'Win64');
        assert.equal(browser.parse(ua.windows7).systemVersion,'7');
        assert.equal(browser.parse(ua.windowsArm64).platform,'ARM64');
        assert.equal(browser.parse(ua.windowsRT).systemVersion,'RT');
        assert.equal(browser.parse(ua.windowsRT).platform,'WinARM');
        assert.equal(browser.parse(ua.windowsRT).architecture,'arm');
    });
    it('苹果 UA 冻结时按 Safari 版本推断 macOS',()=>{
        assert.equal(browser.parse(ua.macChrome).system,'macOS');
        assert.equal(browser.parse(ua.macSafari).systemVersion,'14.4');
    });
    it('iOS/iPadOS 独立且设备类型正确',()=>{
        assert.equal(browser.parse(ua.iPhone).system,'iOS');
        assert.equal(browser.parse(ua.iPhone).systemVersion,'17.5');
        assert.equal(browser.parse(ua.iPhone).device,'Mobile');
        assert.equal(browser.parse(ua.ipadClassic).system,'iPadOS');
        assert.equal(browser.parse(ua.ipadClassic).device,'Tablet');
        assert.equal(browser.parse(ua.iPhone).architecture,'arm');
        assert.equal(browser.parse(ua.iPhone).bitness,64);
    });
    it('Linux/CrOS 的 x64 不能被当成 Win64',()=>{
        assert.equal(browser.parse(ua.linuxX64).system,'Linux');
        assert.equal(browser.parse(ua.linuxX64).platform,'x64');
        assert.equal(browser.parse(ua.chromeOS).system,'Chrome OS');
        assert.equal(browser.parse(ua.chromeOS).systemVersion,'14541.0.0');
    });
    it('HarmonyOS 版本与架构',()=>{
        assert.equal(browser.parse(ua.harmonyOS).system,'HarmonyOS');
        assert.equal(browser.parse(ua.harmonyOS).systemVersion,'5.0');
        assert.equal(browser.parse(ua.harmonyOS).architecture,'arm');
        assert.equal(browser.parse(ua.harmonyOS).bitness,64);
    });
    it('Android 平台与架构推断',()=>{
        assert.equal(browser.parse(ua.androidPhone).system,'Android');
        assert.equal(browser.parse(ua.androidPhone).platform,'Android');
        assert.equal(browser.parse(ua.androidPhone).architecture,'arm');
        assert.equal(browser.parse(ua.androidPhone).bitness,64);
    });
    it('Windows CE 归为移动设备',()=>{
        assert.equal(browser.parse(ua.windowsCE).platform,'WinCE');
        assert.equal(browser.parse(ua.windowsCEX86).platform,'WinCE');
        assert.equal(browser.parse(ua.windowsCE).device,'Mobile');
    });
    it('Windows Phone 的 Android 兼容令牌不算安卓平台',()=>{
        assert.equal(browser.parse(ua.windowsPhone10).system,'Windows Phone');
        assert.equal(browser.parse(ua.windowsPhone10).platform,'');
        assert.equal(browser.parse(ua.windowsPhone81).platform,'WinARM');
        assert.equal(browser.parse(ua.windowsPhone81).architecture,'arm');
    });
    it('BSD 的 amd64 算 64 位',()=>{
        assert.equal(browser.parse(ua.freebsdAmd64).platform,'x64');
        assert.equal(browser.parse(ua.freebsdAmd64).bitness,64);
    });
    it('32 位架构令牌也能给出平台',()=>{
        assert.equal(browser.parse(ua.linuxArmv7).platform,'ARM32');
        assert.equal(browser.parse(ua.linuxArmv7).architecture,'arm');
        assert.equal(browser.parse(ua.linuxArmv7).bitness,32);
        assert.equal(browser.parse(ua.linuxI686).platform,'x86');
        assert.equal(browser.parse(ua.linuxI686).bitness,32);
    });
});

describe('isRobot - 蜘蛛识别',()=>{
    it('常见搜索引擎与 AI 爬虫',()=>{
        assert.equal(browser.parse(ua.googlebot).browser,'Googlebot');
        assert.equal(browser.parse(ua.googleAdsBot).browser,'Googlebot');
        assert.equal(browser.parse(ua.googleExtended).browser,'Googlebot');
        assert.equal(browser.parse(ua.baiduspider).browser,'Baiduspider');
        assert.equal(browser.parse(ua.baiduspider).browserVersion,'2.0');
        assert.equal(browser.parse(ua.sogouspider).browser,'Sogouspider');
        assert.equal(browser.parse(ua.bytespider).browser,'Bytespider');
        assert.equal(browser.parse(ua.perplexity).browser,'PerplexityBot');
        assert.equal(browser.parse(ua.ccb).browser,'CCBot');
        assert.equal(browser.parse(ua.duckassist).browser,'DuckAssistBot');
        assert.equal(browser.parse(ua.claudeUser).browser,'ClaudeBot');
        assert.equal(browser.parse(ua.metaExternal).browser,'FacebookBot');
        assert.equal(browser.parse(ua.facebookBot).browserVersion,'1.0');
        assert.equal(browser.parse(ua.grokBot).browser,'GrokBot');
        [ua.googlebot,ua.googleExtended,ua.baiduspider,ua.sogouspider,ua.bytespider,ua.perplexity,ua.claudeUser,ua.metaExternal,ua.grokBot,ua.ccb,ua.duckassist].forEach(item=>{
            assert.equal(browser.parse(item).isRobot,true);
        });
    });
    it('无头浏览器算爬虫，正常浏览器不算',()=>{
        assert.equal(browser.parse(ua.headless).browser,'Headless');
        assert.equal(browser.parse(ua.headless).isRobot,true);
        assert.equal(browser.parse(ua.windowsChrome).isRobot,false);
        assert.equal(browser.parse(ua.androidPhone).isRobot,false);
    });
    it('含 bot 字样的组件不误判为爬虫',()=>{
        assert.equal(browser.parse(ua.chromeBottle).browser,'Chrome');
        assert.equal(browser.parse(ua.chromeBottle).isRobot,false);
        assert.equal(browser.parse(ua.fastClient).browser,'Chrome');
        assert.equal(browser.parse(ua.fastClient).isRobot,false);
    });
    it('社交分享预览爬虫',()=>{
        assert.equal(browser.parse(ua.linkedinBot).browser,'LinkedInBot');
        assert.equal(browser.parse(ua.linkedinBot).browserVersion,'1.0');
        assert.equal(browser.parse(ua.discordBot).browser,'Discordbot');
        assert.equal(browser.parse(ua.discordBot).browserVersion,'2.0');
        assert.equal(browser.parse(ua.slackBot).browser,'Slackbot');
        assert.equal(browser.parse(ua.slackBot).browserVersion,'1.0');
        assert.equal(browser.parse(ua.slackLinkExpanding).browser,'Slackbot');
        assert.equal(browser.parse(ua.slackImgProxy).browser,'Slackbot');
        assert.equal(browser.parse(ua.slackImgProxy).browserVersion,'0.19');
        assert.equal(browser.parse(ua.pinterestBot).browser,'Pinterestbot');
        assert.equal(browser.parse(ua.redditBot).browser,'Redditbot');
        [ua.linkedinBot,ua.discordBot,ua.slackBot,ua.slackLinkExpanding,ua.slackImgProxy,ua.pinterestBot,ua.redditBot].forEach(item=>{
            assert.equal(browser.parse(item).isRobot,true);
        });
    });
});

describe('device - 设备类型与未知值',()=>{
    it('UA 里的 480 数字串不当成手机分辨率',()=>{
        assert.equal(browser.parse(ua.windowsChrome+' Build/480123').device,'Desktop');
        assert.equal(browser.parse('Mozilla/5.0 (Linux; U; Android 4.0.3; zh-cn; 480x800) AppleWebKit/534.30 (KHTML, like Gecko) Version/4.0 Mobile Safari/534.30').device,'Mobile');
    });
    it('取不到的值统一空串或 null，不给假数据',async()=>{
        let screen = await browser.getInfo(['screen']);
        assert.equal(screen.screenOrientation,'');
        assert.equal(screen.screenFPS,0);
        let device = await browser.getInfo(['device']);
        assert.equal(device.deviceMemory,null);
        let browserInfo = await browser.getInfo(['browser']);
        assert.equal(browserInfo.cookieEnabled,null);
        let network = await browser.getInfo(['network']);
        assert.equal(network.network,'');
        assert.equal(network.ip,'');
        let battery = await browser.getInfo(['battery']);
        assert.equal(battery.battery,null);
        assert.equal(battery.isCharging,null);
    });
    it('指纹只取静态屏幕字段，不等待刷新率采样',async()=>{
        let data = await browser.getFingerprint();
        assert.deepEqual(Object.keys(data),['webgl','canvas','font','audio','mime','value']);
        assert.match(data.value,/^[A-F0-9]{32}$/);
    });
});

describe('getInfo - 会话缓存与 Client Hints',()=>{
    it('重复调用复用采集结果，refresh 才重新采集',async()=>{
        let count = 0;
        let origin = screenParser.getInfo;
        screenParser.getInfo = async function(){
            count++;
            return origin.call(this);
        };
        await browser.getInfo(['screen'],true);
        assert.equal(count,1);
        await browser.getInfo(['screen']);
        await browser.getInfo(['screen']);
        assert.equal(count,1);
        await browser.getInfo(['screen'],true);
        assert.equal(count,2);
        screenParser.getInfo = origin;
        // 冷缓存下并发调用也只采集一次
        let languageCount = 0;
        let languageOrigin = languageParser.getInfo;
        languageParser.getInfo = async function(){
            languageCount++;
            return languageOrigin.call(this);
        };
        await Promise.all([browser.getInfo(['language']),browser.getInfo(['language'])]);
        assert.equal(languageCount,1);
        languageParser.getInfo = languageOrigin;
    });
    it('一轮采集只取一次高熵 Client Hints',async()=>{
        let count = 0;
        let keys = [];
        globalThis.navigator.userAgentData = {
            getHighEntropyValues(list){
                count++;
                keys = list;
                return Promise.resolve({
                    platform:'Windows',
                    platformVersion:'15.0.0',
                    architecture:'x86',
                    bitness:'64',
                    uaFullVersion:'126.0.6478.126',
                    brands:[],
                    formFactors:['Desktop']
                });
            }
        };
        let info = await browser.getInfo(['browser','system'],true);
        assert.equal(count,1);
        assert.deepEqual(keys,['platform','platformVersion','formFactors','architecture','bitness','uaFullVersion','brands']);
        assert.equal(info.architecture,'x86');
        assert.equal(info.bitness,64);
    });
});
