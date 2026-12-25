// Opens the real game in a private browser, on a virtual clock, with a free camera. The game file on disk is never changed: the hook is added to the copy the browser receives.
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
export const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = join(HERE, '../..');
const { chromium } = createRequire(import.meta.url)('playwright');
const font = (family, file, weight, style = 'normal') => `@font-face{font-family:"${family}";font-weight:${weight};font-style:${style};src:url(data:font/woff2;base64,${readFileSync(join(HERE, 'fonts', file)).toString('base64')})}`;
export const FONTS = [font('Nunito', 'nunito-latin-700-normal.woff2', 700), font('Nunito', 'nunito-latin-800-normal.woff2', 800), font('Nunito', 'nunito-latin-900-normal.woff2', 900), font('Nunito', 'nunito-latin-700-italic.woff2', 700, 'italic'), font('Lilita One', 'lilita-one-latin-400-normal.woff2', 400)].join('');

/* time only moves when the recorder says so: performance.now, rAF, timers and CSS animations all follow __vt */
const CLOCK = () => {
  let vt = 1000, id = 1; const raf = new Map(), tm = new Map();
  performance.now = () => vt; Date.now = () => 1.76e12 + vt;
  window.requestAnimationFrame = f => { raf.set(id, f); return id++; }; window.cancelAnimationFrame = i => raf.delete(i);
  window.setTimeout = (f, d = 0, ...a) => { tm.set(id, [vt + (+d || 0), () => typeof f === 'function' && f(...a)]); return id++; }; window.clearTimeout = i => tm.delete(i);
  const born = new WeakMap();
  window.__css = () => { for (const a of document.getAnimations()) { if (!born.has(a)) { born.set(a, vt); a.pause(); } const e = a.effect && a.effect.getComputedTiming(), t = vt - born.get(a); if (e && t >= e.endTime) a.finish(); else a.currentTime = t; } };
  window.__tick = ms => { vt += ms; for (const [k, [at, f]] of [...tm].sort((a, b) => a[1][0] - b[1][0])) if (at <= vt) { tm.delete(k); f(); } const fs = [...raf.values()]; raf.clear(); for (const f of fs) f(vt); window.__css(); };
};

const HOOK = `
  Snd.play=()=>{};Snd.music=()=>{};Snd.around=()=>{};Snd.wake=()=>{};
  window.__ev=s=>eval(s);
  {const v0=Gfx.view,r0=Gfx.render;window.__cam=null;window.__grade=null;
   Gfx.view=(D,o)=>{const c=window.__cam&&window.__cam();if(!c){v0(D,o);return;}cam.cx=c.cx||0;cam.cy=c.cy||0;const s=c.shake?V.trauma*V.trauma:0;v0(c.D,{x:c.x,y:c.y,z:c.z,pitch:c.p,yaw:c.yaw||0,roll:(c.roll||0)+s*.012*Math.sin(time*47)});};
   Gfx.render=o=>{if(window.__grade)window.__grade(o);if(!window.__skip)r0(o);};}
`;
export async function openGame({ w = 1920, h = 1080, gfx = 3 } = {}) {
  let html = readFileSync(join(ROOT, 'index.html'), 'utf8');
  const cut = html.lastIndexOf('  window.SparrowEcho='); if (cut < 0) throw new Error('hook point not found');
  html = html.slice(0, cut) + HOOK + html.slice(cut);
  html = html.replace('</style>', FONTS + '\nbody{cursor:none}#skip,#tools,#panel{display:none!important}body.nohud #top,body.nohud .tag{display:none!important}body:not(.says) #say{display:none!important}body:not(.bans) #ban{display:none!important}</style>');
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--hide-scrollbars'] });
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  page.on('pageerror', e => console.error('PAGE', e.message)); page.on('console', m => m.type() === 'error' && console.error('PAGE', m.text()));
  await page.route('**/*', r => r.request().url() === 'http://game.local/' ? r.fulfill({ contentType: 'text/html; charset=utf-8', body: html }) : r.abort());
  await page.addInitScript(CLOCK);
  await page.addInitScript(g => { try { localStorage.setItem('sparrow_echo_save', JSON.stringify({ best: [], sound: false, music: false, skip: 0, at: 0, gfx: g })); } catch (e) {} }, gfx);
  await page.goto('http://game.local/'); await page.evaluate(() => document.fonts.ready.then(() => 1));
  const cdp = await page.context().newCDPSession(page);
  return { browser, page, cdp, tick: ms => page.evaluate(m => __tick(m), ms), shot: async (q = 92) => Buffer.from((await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: q, optimizeForSpeed: true })).data, 'base64') };
}
