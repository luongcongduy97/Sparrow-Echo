// Flight plans. A small autopilot flies each sparrow through the game's own rules (cut out of index.html), one turn after another, exactly like a player would.
// A plan is a list of [x, z] way points · 'peck' · a number (wait that many steps) · {hen:[x,z,r]} (wait until the hen is that far from a point)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { ROOT, HERE } from './game.mjs';
const src = readFileSync(ROOT + '/index.html', 'utf8'), a = src.indexOf('const Sim=(()=>{'), b = src.indexOf('/* ===== END SIM ===== */');
export const { Sim, LEVELS } = new Function(src.slice(a, b) + ';return{Sim,LEVELS}')();

export function solve(lv, plans, { log = false, turn = Sim.TURN } = {}) {
  const L = LEVELS[lv - 1], recs = []; let out;
  plans.forEach((plan, me) => {
    const S = Sim.init(L, me + 1), rec = [], ev = []; let caught = 0, i = 0, wait = 0, press = 0, stuck = 0;
    while (S.t < turn) {
      const b = S.birds[me]; let n = Sim.NONE;
      if (press) press = 0; else for (let guard = 0; guard < 9 && i < plan.length; guard++) {
        const p = plan[i];
        if (p === 'peck') { n = Sim.pack(0, 0, 1); press = 1; i++; break; }
        if (typeof p === 'number') { if (++wait >= p) { wait = 0; i++; } break; }
        if (p.hen) { if (Math.hypot(S.hen.x - p.hen[0], S.hen.z - p.hen[1]) > p.hen[2]) { i++; continue; } break; }
        const dx = p[0] - b.x, dz = p[1] - b.z, d = Math.hypot(dx, dz); if (d < .28 || stuck > 240) { i++; stuck = 0; continue; }
        stuck++; n = Sim.pack(Math.round(dx / d * 7), Math.round(dz / d * 7), 0); break;
      }
      rec.push(n); Sim.step(S, L, S.birds.map((_, k) => k < me ? recs[k][S.t] ?? Sim.NONE : n));
      for (const [k, w] of S.ev) if (k === 'caught' && ++caught, log) ev.push(`${(S.t / 60).toFixed(1)}s ${k}${w}`);
      if (S.home >= L.need) break;
    }
    recs.push(rec); out = { win: S.home >= L.need, t: S.t, home: S.home, caught };
    if (log) console.log(`L${lv} bird${me}`, JSON.stringify(out), ev.join(' '));
  });
  return { recs, ...out };
}

export const PLANS = {
  sneak: [1, [[[-3.6, 3.6], [-.9, 3.6], 30, [.6, 3.0], 24, [1.9, 2.0], 26, 'peck', 170, [-.6, 3.5]]]],
  loud: [1, [[[-3.6, 3.6], [-.4, 3.6], [1.9, 2.0], 'peck', 14, 'peck', 40, [1.0, 2.9], [-.6, 3.5], [-3.4, 3.5], [-5.6, 1]]]],
  two: [2, [[[-3.4, -2.6], [-.4, -2.9], 'peck', 40, [-1.6, -3.4], [-4.2, -3.6], [-4.8, -1.6], 'peck', [-4.4, 1.6], [-3, 3.3], 'peck'],
            [[-4, 2.4], [-.4, 2.6], 40, { hen: [2.2, 0, 2.2] }, [1.2, .1], [6.1, 0], 'peck', 8, [1.6, 0], [-.6, 2.3], [-3.2, 2.1], [-6.3, 0]]]],
  three: [3, [[[-3.4, -2.6], [-.4, -2.9], 'peck', 50, 'peck', 40, [-1.6, -3.6], [-4.2, -3.6], 'peck', [-4.8, -1.2], [-6.3, 0]],
              [[-4, 2.6], 60, [.6, 3.4], [5.8, 3.4], 'peck', 8, [.6, 3.7], [-3.6, 2.6], [-6.3, 0], 20, [-3.6, -2.6], [5.8, -3.4], 'peck', 8, [.6, -3.6], [-3.6, -2.6], [-6.3, 0]],
              [[-3.4, 2.6], 60, { hen: [2.2, 0, 2] }, [1.6, 1.2], [2.6, 0], [6, 0], 'peck', 8, [2.4, 0], [-.4, 2.3], [-3.6, 2.1], [-6.3, 0]]]],
  caught: [1, [[[-3.6, 3.6], [-.4, 3.6], [1.9, 2.0], 26, 'peck', 14, 'peck', 95, [1.2, 2.9], 20, [-.2, 3.4], [-3.4, 3.5]]]],
  late: [1, [[[-3.6, -2.6], [-1, -2.6], [1.2, -1.4], [1, 2.6], [-1.2, 3.7], [-4, 3.4], [-4, -1], [-3.2, -3.4], [0, -3.2], [1.6, -.4], [.4, .6], [1, 3.4], [-1.4, 3.8], [-3.6, 2.8], [-3.4, -2], [-.2, -3.4], [1.4, -1], [-.2, 3.6], [-2.6, 3], [-2.8, -2.4], [-1.2, -3], [.4, -2.6], [.8, .6], [1.2, 3.2], [1.4, 3.8], [2, 2.2], 'peck', 6, [1.2, 3.2], [-.6, 3.6], [-3, 3.2], [-5.6, 1]]]],
  wake: [6, [[[-4.8, .6], [-4.8, 3.2]], [[-3, -1.6], 40, [-.6, -1.2], [.6, 1], [1.2, -1], 'peck', 60, [-.6, -1.4], [-3.4, -1.6]], [[-3.4, -1.4], 70, [0, -2], [1.2, -3.5]]]],
  beat: [8, [[[-3.2, -3.7]], [[-3.2, 3.7]], [[-2, 1.6], [0, 1.8], 'peck', 20, [-2.4, 2.4], [-4.4, 1.4], 'peck', 40], [[-1.4, -1.8], 60, [1.6, -1.6], [3.4, 0], [5.4, 1.5], 'peck', 8, [3.4, 0], [.6, 1.8], [-6.2, 0]], [[-1.4, -2], 80, [1.6, -1.8], [3.4, 0], [5.4, -1.5], 'peck', 8, [3.4, 0], [.6, -1.8], [-6.2, 0]]]],
  door: [4, [[[-4.4, -2.4], [-2.6, -3.2]], [[-3, .6], 60, [0, 0], [2, .2], [4.6, 1], 'peck', 8, [2, 0], [-1, 0], [-6, 1.2]]]],
  dinner: [5, [[[-2.8, 3.5]], [[-1.6, 0], 20, [.8, -.4], [1.4, -2.4], 'peck', 30, [1.2, 0], [-1.6, -.4], [-3.4, -3], 'peck', 60, [-4.2, -1]],
               [[-1.6, .6], 60, [.6, 0], [1.2, 2.6], [4.6, 3.4], 'peck', 8, [1.2, 2.6], [.6, 0], [-1.6, 0], [-4.8, 0]],
               [[-1.6, .6], 90, [.6, 0], [1.2, -2.6], [4.6, -3.4], 'peck', 8, [1.2, -2.6], [.6, 0], [-1.6, 0], [-4.8, 0]]]],
  corners: [9, [[[2.4, -.4], [4.6, .6], [6.4, 3.4]], [[-2.4, -.4], [-4.6, .6], [-6.4, 3.4]],
                [[0, .2], 'peck', 40, [1.6, .4], [2, 2.6], 'peck', 30, [-1, 0], 'peck', 60, [0, -2.4]],
                [[-2, -3], 90, [-5.8, -3.4], 'peck', 8, [-2.4, -3], [0, -2.4], 20, [-1.6, .4], [-1.6, 3.8], [-.6, 3.9], 'peck', 8, [-1.8, 2.6], [-1, 0], [0, -2.4]],
                [[2, -3], 90, [5.8, -3.4], 'peck', 8, [2.4, -3], [0, -2.4]]]],
  party: [10, [[[-3.6, 3.6]],
               [[-2.4, .2], 40, [-.4, 0], [.6, -2], [3.6, -2.6], [4.9, -3.6], 230, [3.2, -3.2], 'peck', 8, [.4, -2.4], [-.4, 0], [-4.6, 0]],
               [[-2.4, 0], 60, [-.4, 0], [.4, 1.8], 'peck', 40, [3.4, 1.4], [4.2, 0], [6.6, 0], 'peck', 60, 'peck', 60, 'peck'],
               [[-2.4, .3], 200, [-.4, 0], [.2, 2], [1.2, 2.9], 'peck', 8, [-.3, 1], [-.6, 0], [-4.6, 0], 10, [-.4, 0], [.6, 2.4], [2.6, 3.4], 'peck', 8, [.2, 2], [-.5, 0], [-4.6, 0]],
               [[-2.4, -.3], 220, [-.4, 0], [.2, -2], [1.2, -2.9], 'peck', 8, [-.3, -1], [-.6, 0], [-4.6, 0]]]],
};
/* node plan.mjs --search two,three   shakes the way points and waits at random until every seed gets home, then keeps the recordings in flights.json */
const FILE = HERE + '/flights.json', load = () => existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : {};
const pack = r => { const o = []; for (const n of r) if (o.length && o[o.length - 1][0] === n) o[o.length - 1][1]++; else o.push([n, 1]); return o; };      // run length
export const flight = k => load()[k].map(r => r.flatMap(([n, c]) => Array(c).fill(n)));
function search(key, ms) {
  const [lv, base] = PLANS[key], t0 = Date.now(); let best = null, cur = base, score = -1e9, tries = 0, sd = 0;
  const g = () => (Math.random() + Math.random() + Math.random() - 1.5) * .9;
  const jig = (p, k) => p.map(q => Math.random() > .4 ? q : Array.isArray(q) ? [q[0] + g() * k, q[1] + g() * k] : typeof q === 'number' ? Math.max(4, Math.round(q + g() * 70 * k)) : q.hen ? { hen: [q.hen[0], q.hen[1], q.hen[2] + g() * k] } : q);
  while (Date.now() - t0 < ms) {
    tries++; sd = best && best.win ? .25 : [.3, .6, 1][tries % 3]; const pl = tries === 1 ? base : (Math.random() < .15 ? base : cur).map(p => Math.random() < .5 ? p : jig(p, sd)), r = solve(lv, pl), s = r.home * 1000 + (r.win ? 3000 : 0) - r.t * .5 - r.caught * 120;
    if (s > score) { score = s; best = r; cur = pl; }
  }
  return { best, cur, tries };
}
if (process.argv[1].endsWith('plan.mjs')) {
  const S = process.argv[2] === '--search', keys = ((S ? process.argv[3] : process.argv[2]) || Object.keys(PLANS).join()).split(',');
  for (const k of keys) { console.log('==', k); if (!S) { solve(...PLANS[k], { log: true }); continue; }
    const { best, cur, tries } = search(k, +(process.argv[4] || 40) * 1000); solve(PLANS[k][0], cur, { log: true }); console.log(k, 'tries', tries, 'win', best.win, 'caught', best.caught);
    if (best.win || process.argv[5]) { const F = load(); F[k] = best.recs.map(pack); writeFileSync(FILE, JSON.stringify(F)); } }
}
