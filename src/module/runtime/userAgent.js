import globalThis from './globalThis.js';

// Node 20 等无 navigator 的环境取不到 UA，给空串而不是 undefined，避免各解析器直接抛错
export default globalThis?.navigator?.userAgent||'';