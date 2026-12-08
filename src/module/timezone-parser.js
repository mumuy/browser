import globalThis from './runtime/globalThis.js';

export default {
    name:'timezone',
    parse(){
        return {};
    },
    async getInfo(){
        let timezone = globalThis?.Intl?.DateTimeFormat()?.resolvedOptions()?.timeZone||'';

        const offsetMinutes = (new Date()).getTimezoneOffset();
        const offsetHours = -offsetMinutes / 60;
        return {
            timezone,
            timezoneOffset: offsetHours
        };
    }
}
