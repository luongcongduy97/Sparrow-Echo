// Pictures for the itch.io page, into ../itch/: one cover (630x500) and five screenshots (1920x1080) in the game's own view, HUD included. node itch.mjs [cover,shot1,...]
import { spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { openGame, HERE } from './game.mjs';
import { KIT } from './acts.mjs';
import { flight, PLANS } from './plan.mjs';
const OUT = HERE + '/../itch', DT = 1000 / 30; mkdirSync(OUT, { recursive: true });
const F = {}; for (const k of Object.keys(PLANS)) try { F[k] = flight(k); } catch (e) {}
// [level, recorded turn, second of the turn]
const SHOTS = { shot1: [5, 'dinner', 3.4], shot2: [3, 'three', 4.0], shot3: [9, 'corners', 3.6], shot4: [10, 'party', 5.1], shot5: [1, 'none', 0] };

async function open(w, h) {
  const G = await openGame({ w, h });
  await G.page.evaluate(f => { window.__F = f; }, F); await G.page.evaluate(KIT);
  G.run = async (n, render) => { for (let i = 0; i < n; i++) { await G.page.evaluate(([m, k]) => { window.__skip = k; __tick(m); }, [DT, !(render && i === n - 1)]); } };
  return G;
}
async function screenshot(name) {
  const [lv, key, at] = SHOTS[name], G = await open(1920, 1080);
  await G.page.addStyleTag({ content: '#tools{display:flex!important}' });
  await G.page.evaluate(([l, k, t]) => { document.body.classList.add('says'); __T.fly(l, k, Math.max(0, t - 1.2)); }, [lv, key, at]);
  await G.run(at ? 36 : 75, true);
  writeFileSync(`${OUT}/${name}.jpg`, await G.shot(92)); await G.browser.close();
}
async function cover() {
  const G = await open(1260, 1000);
  await G.page.evaluate(() => {
    __ev(`window.__cover=(t)=>{
      const h=pt(1.12,.85),r=hd(-.40);theHen(h,r,{chase:true});glow(h[0]-1,2.2,h[1]+1.4,4.2,C.glow,.55);
      [[-.55,1.85,.34,-.55],[-1.95,1.20,.24,-.20],[-1.30,.10,.55,-.15],[-2.15,-.95,.60,-.05],[.12,-.30,.30,-.30]].forEach(([a,b,y,ry],i)=>{const me=i===0,tip=sparrow(i,pt(a+Math.sin(t*2.1+i)*.05,b),y+Math.sin(t*3+i*1.4)*.05,hd(ry),1,{tint:me?null:ECHOC[i-1],a:.9,size:me?1.14:.92,carry:me});
        if(me){seed(tip[0]-.02,tip[1]-.10,tip[2],1.45);glow(tip[0],tip[1]+.2,tip[2]+.5,2.4,C.seed,.9);}});
      if(rnd()<fdt*6)feathers(h[0]+rr(-.8,.3),1.7,h[1]+.5,1,[C.hen,C.henb],.30);if(rnd()<fdt*14)puff(h[0]+rr(-.8,.8),.1,h[1]+rr(0,.8),2,C.dust,1.6,.26);}`);
    __T.film('MEM', [{ mood: 1, play: t => window.__cover(t) }]);
    const shot = __T.shot({ x: -.45, z: .2, y: 1.15, w: 7.7, p: -.66, yaw: 0, cy: -.34 }); window.__cam = () => shot;
    const d = document.createElement('div');
    d.innerHTML = `<style>.cov{position:fixed;inset:0;z-index:99;pointer-events:none;font:900 234px/.84 Nunito;letter-spacing:-.035em;text-align:center;color:#FFF9EC;padding-top:34px;background:linear-gradient(rgba(42,36,64,.50),rgba(42,36,64,.20) 40%,transparent 52%)}
      .cov b{display:block;text-shadow:0 8px 0 #2A2440,0 18px 40px rgba(42,36,64,.55)}.cov i{display:block;font-style:normal;margin-right:.2em;text-shadow:.07em .05em 0 #49B8FF,.14em .1em 0 #A97BFF,.21em .15em 0 #FF8A3D,.28em .2em 0 #FF6FB5,0 8px 0 #2A2440}</style><div class="cov"><b>Sparrow</b><i>Echo</i></div>`;
    document.body.appendChild(d);
  });
  await G.run(45, true);
  const big = OUT + '/.cover.jpg'; writeFileSync(big, await G.shot(96)); await G.browser.close();
  const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', big, '-vf', 'scale=630:500:flags=lanczos', OUT + '/cover.png']); rmSync(big); if (r.status) throw new Error(String(r.stderr));
}
const want = (process.argv[2] || ['cover', ...Object.keys(SHOTS)].join()).split(',');
await Promise.all(want.map(n => n === 'cover' ? cover() : screenshot(n)));
