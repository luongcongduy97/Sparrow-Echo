// Records the scenes from the running game, frame by frame. node capture.mjs [--preview] [--only A01,T99] [--jobs 4]
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { openGame, HERE } from './game.mjs';
import { KIT, ACT } from './acts.mjs';
import { SEGMENTS, FPS, W, H } from './shots.mjs';
import { flight } from './plan.mjs';
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : process.argv[i + 1]; }, PRE = process.argv.includes('--preview');
const only = arg('only', '').split(',').filter(Boolean), jobs = +arg('jobs', 4), list = SEGMENTS.filter(s => !only.length || only.includes(s.id)).sort((a, b) => b.dur - a.dur), dir = HERE + (PRE ? '/preview' : '/clips'); mkdirSync(dir, { recursive: true });
const F = {}; for (const k of Object.keys(JSON.parse(readFileSync(HERE + '/flights.json', 'utf8')))) F[k] = flight(k);
const DT = 1000 / FPS, SETTLE = 40;

async function record(G, s) {
  const { page } = G, act = ACT[s.id], t0 = Date.now(), n = Math.round(s.dur * FPS);
  await page.goto('http://game.local/'); await page.evaluate(() => document.fonts.ready.then(() => 1));
  await page.evaluate(f => { window.__F = f; }, F); await page.evaluate(KIT);
  await page.evaluate(([pre, cam, at, each, hud, settle, dt, d]) => {
    window.__skip = true; const r = window.__grade; document.body.classList.toggle('nohud', !hud);
    (0, eval)('(' + pre + ')')();
    at.sort((a, b) => a[0] - b[0]); const c = cam && (0, eval)('(' + cam + ')'), f = c && (c.length ? c : c()), ev = at.map(([t, g]) => [t, (0, eval)('(' + g + ')')]), ea = each && (0, eval)('(' + each + ')'); let t = 0, last = 0;
    window.__cam = f ? () => { const q = f(t, d, Math.max(.001, t - last)); last = t; return q; } : null;
    window.__step = (ms, skip) => { window.__skip = skip; if (t > 0 && ea) ea(ms / 1000); while (ev.length && t >= ev[0][0]) ev.shift()[1](); __tick(ms); t += ms / 1000; };
    // springs, grass and leaves find their place before the first picture, while the rules stand still
    const play = __ev('mode') === 'play', hold = play && __ev('(()=>{const f=tick;tick=()=>{acc=0;};return f;})()');
    for (let i = 0; i < settle; i++) { __tick(dt); t = 0; last = 0; } if (hold) { window.__hold = hold; if (!/tick=/.test(pre)) __ev('tick=window.__hold'); }
    if (__ev('!!film')) __ev('film.t=0;film.p=-1'); if (__ev('!!scene')) __ev('scene.t=0');
  }, [String(act.pre), act.cam ? String(act.cam) : null, (act.at || []).map(([t, f]) => [t, String(f)]), act.each ? String(act.each) : null, !!s.hud, SETTLE, DT, s.dur]);
  const step = skip => page.evaluate(([m, k]) => __step(m, k), [DT, skip]);
  if (PRE) { const want = [.08, .5, .92].map(u => Math.round(u * (n - 1))); for (let i = 0, k = 0; i < n && k < 3; i++) { const w = want[k] === i; await step(!w); if (w) writeFileSync(`${dir}/${s.id}_${k++}.jpg`, await G.shot(85)); } }
  else {
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', FPS, '-i', '-', '-c:v', 'libx264', '-preset', 'fast', '-crf', '13', '-pix_fmt', 'yuv420p', '-threads', '1', `${dir}/${s.id}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] }), done = new Promise(r => ff.on('close', r));
    for (let i = 0; i < n; i++) { await step(false); if (!ff.stdin.write(await G.shot(95))) await new Promise(r => ff.stdin.once('drain', r)); }
    ff.stdin.end(); await done;
  }
  console.log(s.id, n, 'frames', ((Date.now() - t0) / 1000).toFixed(0) + 's');
}
const q = [...list]; await Promise.all(Array.from({ length: Math.min(jobs, q.length) }, async () => { const G = await openGame(PRE ? { w: W / 2, h: H / 2, gfx: 3 } : { w: W, h: H }); while (q.length) { const s = q.shift(); try { await record(G, s); } catch (e) { console.error('FAILED', s.id, e.message.split('\n')[0]); process.exitCode = 1; } } await G.browser.close(); }));
