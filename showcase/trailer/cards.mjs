// Everything written on the screen: captions, the thumbnail and the title, drawn once as transparent pictures (cards/). The film join only moves and fades them.
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { HERE, FONTS } from './game.mjs';
import { SEGMENTS } from './shots.mjs';
const { chromium } = createRequire(import.meta.url)('playwright'), out = HERE + '/cards'; mkdirSync(out, { recursive: true });
const CSS = `${FONTS}*{box-sizing:border-box;margin:0}body{background:transparent;font-family:Nunito;color:#FFF9EC;width:1920px;height:1080px;position:relative;overflow:hidden}
.cap{position:absolute;left:0;right:0;bottom:0;height:300px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding-bottom:62px;gap:12px;background:linear-gradient(transparent,rgba(30,24,48,.50))}
.cap b{font-weight:900;font-size:66px;line-height:1.08;letter-spacing:-.012em;text-shadow:0 3px 0 rgba(42,36,64,.75),0 5px 22px rgba(42,36,64,.85)}.cap em{font-style:normal;color:#FFD23F}
.tag{font-weight:900;font-size:25px;letter-spacing:.12em;color:#2A2440;background:#FFC933;border-radius:99px;padding:5px 22px 4px;box-shadow:0 4px 0 #C98B12,0 8px 18px rgba(42,36,64,.45)}
.mem{background:linear-gradient(transparent,rgba(30,20,50,.62))}.mem b{font-weight:700;font-style:italic;font-size:60px;letter-spacing:0;color:#FFF3DB}
.thumb{position:absolute;left:56px;top:34px;font-family:"Lilita One";line-height:.86;transform:rotate(-3deg);transform-origin:0 50%}
.thumb div{paint-order:stroke fill;-webkit-text-stroke:26px #2A2440;filter:drop-shadow(0 10px 0 rgba(42,36,64,.55))}.t1{font-size:252px;color:#FFD23F}.t2{font-size:122px;color:#fff;margin-top:26px}.t2 i{font-style:normal;color:#FF6A55}
.end{position:absolute;left:0;right:0;top:0;height:640px;padding-top:92px;text-align:center;background:linear-gradient(rgba(42,36,64,.42),rgba(42,36,64,.26) 60%,transparent)}
.end h1{font-weight:900;font-size:186px;line-height:.95;letter-spacing:-.035em;color:#FFF9EC;text-shadow:0 7px 0 #2A2440,0 14px 34px rgba(42,36,64,.6)}.end h1 span{margin-left:.22em}
.end p{font-weight:800;font-size:44px;margin-top:26px;text-shadow:0 3px 0 rgba(42,36,64,.7),0 4px 16px rgba(42,36,64,.8)}.end p+p{font-size:34px;color:#FFD23F;margin-top:12px}`;
const em = s => s.replace(/\*(.+?)\*/g, '<em>$1</em>'), ECHO = ['#4FB3F2', '#B48CFF', '#FF9A4D', '#FF86B5'];
const browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
const draw = async (name, html, clip) => { await page.setContent(`<style>${CSS}</style>${html}`); await page.evaluate(() => document.fonts.ready.then(() => 1)); await page.screenshot({ path: `${out}/${name}.png`, omitBackground: true, clip }); };
for (const s of SEGMENTS) if (s.say) await draw(s.id, `<div class="cap ${s.memory ? 'mem' : ''}">${s.tag ? `<span class="tag">${s.tag}</span>` : ''}<b>${em(s.say)}</b></div>`, { x: 0, y: 780, width: 1920, height: 300 });
const THUMB = `<div class="thumb"><div class="t1">5 OF ME</div><div class="t2">vs. 1 <i>FAT HEN</i></div></div>`;
await draw('thumb', THUMB);
await draw('end', `<div class="end"><h1>Sparrow<span>${[...'Echo'].map((c, i) => `<i style="font-style:normal;color:${ECHO[i]}">${c}</i>`).join('')}</span></h1><p>Twenty seconds. One hungry sparrow. Team up with your past selves.</p><p>Plays right in your browser</p></div>`);
const still = process.argv[2] || HERE + '/cards/T00.jpg';
if (existsSync(still)) { const url = 'data:image/jpeg;base64,' + readFileSync(still).toString('base64'), pic = `<img src="${url}" style="position:absolute;inset:0;width:1920px;height:1080px">${THUMB}`; await draw('../thumbnail', pic);
  await page.setViewportSize({ width: 1280, height: 720 }); await page.setContent(`<style>${CSS}</style><div style="transform:scale(.66667);transform-origin:0 0;width:1920px;height:1080px;position:absolute">${pic}</div>`); await page.evaluate(() => document.fonts.ready.then(() => 1)); await page.screenshot({ path: HERE + '/thumbnail.jpg', type: 'jpeg', quality: 90 }); }
await browser.close();
