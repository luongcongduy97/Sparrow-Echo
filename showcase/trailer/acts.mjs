// What happens in each scene. Everything here runs inside the game page, through the game's own functions and rules (flights.json holds real, recorded turns).
// Yard: x -7.5..7.5 (left to right), z -4.5..4.5 (back to front), y up. Camera: looks at (x, y, z), w = how many units fit across the picture, p = tilt (0 = the game's own view, -.7 = close to the grass), yaw = walk around.
export const KIT = () => {
  const E = window.__ev, T = window.__T = {};
  E(`show=()=>{ui='';};ending=()=>{};fade=f=>f()`);      // no menus, and the ending stays a secret
  T.sm = u => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }; T.mix = (a, b, u) => { const o = {}; for (const k in b) o[k] = (a[k] ?? 0) + (b[k] - (a[k] ?? 0)) * u; return o; };
  T.shot = c => ({ ...c, D: c.w * 9 / 16 / (2 * Math.tan(.24)) });
  T.move = (...k) => (t, d) => { const u = T.sm(t / d) * (k.length - 1), i = Math.min(k.length - 2, Math.floor(u)); return T.shot(T.mix(k[i], k[i + 1], u - i)); };      // glide through key positions
  T.follow = (i, off, lag = 3) => { let p = null; return (t, d, dt) => { const [x, z] = E(`[now[${i}*BF],now[${i}*BF+1]]`), o = typeof off === 'function' ? off(t, d) : off; if (!p) p = [x, z]; const k = 1 - Math.exp(-dt * lag); p[0] += (x - p[0]) * k; p[1] += (z - p[1]) * k; return T.shot({ ...o, x: p[0] + (o.x || 0), z: p[1] + (o.z || 0) }); }; };
  T.fly = (lv, key, from = 0) => {      // open a level and play a recorded turn, starting `from` seconds in
    const recs = window.__F[key] || []; window.__R = recs; E(`level(${lv - 1})`); E(`(()=>{V.born=9;const R=__R,n=Math.max(1,R.length),path=R.slice(0,-1).map(()=>[]),A=Sim.init(L,n);
      for(let t=0;t<Sim.TURN&&n>1;t++){if(t%12===0)path.forEach((p,i)=>{if(t<R[i].length)p.push([A.birds[i].x,A.birds[i].z,A.birds[i].air,t]);});Sim.step(A,L,A.birds.map((b,i)=>R[i][t]??Sim.NONE));if(A.home>=L.need)break;}
      echoes=R.slice(0,-1).map((r,i)=>({rec:r,path:path[i]}));hudBirds=9;start();read=()=>mode==='play'&&R.length?(R[n-1][S.t]??Sim.NONE):Sim.NONE;})()`);
    if (recs.length) { E(`mode='play';acc=0;hud()`); const n = Math.max(0, Math.round(from * 60)); E(`for(let i=0;i<${n};i++)tick();tf=S.t;V.calls=[];V.trauma=0;V.flash=0;hud()`); }
  };
  T.film = (yard, beats) => { window.__B = beats; E(`(()=>{const b=__B.map(o=>({len:1e9,shot:()=>({x:0,z:0,w:6,h:3}),...o}));roll(${yard},b,()=>{},()=>{});V.born=9;})()`); };
  T.kick = (i, v = 4.4) => E(`(()=>{const c=V.c[${i}];kick(c.q||(c.q={}),'up',${v});})()`);
};

export const ACT = {
  /* the thumbnail: a real picture of the game, staged close to the lens */
  T00: { pre: () => { const T = __T, E = __ev; E(`window.__thumb=(t)=>{
        const h=pt(1.62,1.15),r=hd(-.38);theHen(h,r,{chase:true});glow(h[0]-1,2.2,h[1]+1.4,4.2,C.glow,.55);
        const P=[[-.55,2.15,.30,-.72],[-2.30,1.55,.22,-.25],[-1.62,.35,.50,-.20],[-3.05,-.15,.42,-.05],[-.28,-1.25,.80,-.30]];
        P.forEach(([a,b,y,ry],i)=>{const me=i===0,j=i-1,k=pt(a+Math.sin(t*2.1+i)*.07,b),tip=sparrow(i,k,y+Math.sin(t*3+i*1.4)*.07,hd(ry),1,{tint:me?null:ECHOC[j],a:.9,size:me?1.12:.92,carry:me});if(me){seed(tip[0]-.02,tip[1]-.10,tip[2],1.45);glow(tip[0],tip[1]+.2,tip[2]+.5,2.4,C.seed,.9);if(rnd()<fdt*20)spark(0,tip[0]+rr(-.2,.2),tip[1]-.1,tip[2]+rr(-.1,.1),0,-.1,0,rr(.5,.9),C.seed,.16,-.8,1);}});
        {const b=node(ID,h[0]-1.02,2.02+Math.sin(t*5)*.05,h[1]+.25,-.3,turnedY,.20+Math.sin(t*11)*.04,1.0);put('O','Mbang',b,0,.22,0,0,0,0,1.25,1.25,1.25,C.red,1,0,0,1.5);}
        if(rnd()<fdt*7)feathers(h[0]+rr(-.8,.3),1.7,h[1]+.5,1,[C.hen,C.henb],.30);if(rnd()<fdt*16)puff(h[0]+rr(-.8,.8),.1,h[1]+rr(0,.8),2,C.dust,1.6,.26);}`);
      T.film('MEM', [{ mood: 1, play: t => window.__thumb(t) }]); },
    cam: (t, d) => __T.move({ x: -.35, z: .3, y: 1.4, w: 6.5, p: -.70, yaw: -.02, cy: -.13 }, { x: -.3, z: .3, y: 1.38, w: 6.0, p: -.70, yaw: .03, cy: -.13 })(t, d) },

  A01: { pre: () => { __T.fly(1, 'sneak', 0); __ev(`mode='ready';armed=false`); }, at: [[.5, () => __T.kick(0)], [1.1, () => __T.kick(2)], [1.5, () => __T.kick(1)], [2.2, () => { __T.kick(0); __T.kick(2); }], [3.1, () => __T.kick(1)], [3.9, () => { __T.kick(0); __T.kick(2); }], [2.0, () => __ev(`mode='play'`)]],
    cam: () => __T.move({ x: -5.75, z: .95, y: .6, w: 4.4, p: -.56, yaw: .5 }, { x: -6.3, z: .85, y: .62, w: 2.5, p: -.56, yaw: .72 }) },
  A02: { pre: () => __T.fly(1, 'sneak', .7), cam: () => __T.move({ x: 2.6, z: .1, y: .4, w: 9.4, p: -.40, yaw: -.12 }, { x: 3.2, z: .55, y: .4, w: 7.8, p: -.42, yaw: .10 }) },
  A03: { pre: () => __T.fly(1, 'caught', 2.35), cam: () => __T.follow(0, (t, d) => __T.mix({ x: 1.3, z: -1.4, y: .5, w: 8.2, p: -.42, yaw: -.05 }, { x: .3, z: .1, y: .5, w: 6.4, p: -.30, yaw: -.10 }, __T.sm(t / d * 1.3)), 2.6) },
  A04: { pre: () => __T.fly(1, 'late', 17.6), each: dt => __ev(`if(mode==='rewind')rewT-=${dt}/.7*.62`) },
  A05: { pre: () => __T.fly(2, 'two', .05) },
  A06: { pre: () => __T.fly(2, 'two', 5.45), cam: () => __T.move({ x: -4.9, z: .5, y: .5, w: 6.2, p: -.5, yaw: .3 }, { x: -5.9, z: .2, y: .55, w: 4.3, p: -.56, yaw: .12 }) },
  A07: { pre: () => __T.fly(3, 'three', 1.0), cam: () => __T.follow(0, (t, d) => __T.mix({ x: 1.6, z: 1.0, y: .4, w: 9.2, p: -.42, yaw: -.16 }, { x: 1.5, z: .5, y: .5, w: 8.6, p: -.42, yaw: .08 }, __T.sm(t / d)), 1.6) },
  A08: { pre: () => __T.fly(4, 'door', .35), cam: () => __T.move({ x: -1.8, z: -1.2, y: .3, w: 8.0, p: -.38, yaw: .2 }, { x: 1.7, z: -.5, y: .3, w: 10.6, p: -.34, yaw: -.04 }) },
  A09: { pre: () => __T.fly(5, 'dinner', 0) },
  M10: { pre: () => __T.fly(6, 'wake', 1.6), cam: () => __T.move({ x: -.6, z: 0, y: 0, w: 14.5, p: -.18, yaw: -.16 }, { x: .4, z: 0, y: 0, w: 13.2, p: -.22, yaw: .04 }) },
  M11: { pre: () => __T.fly(8, 'beat', 2.6), cam: () => __T.move({ x: 0, z: 0, y: 0, w: 14.0, p: -.2, yaw: .14 }, { x: 1.4, z: 0, y: 0, w: 12.0, p: -.26, yaw: -.02 }) },
  M12: { pre: () => __T.fly(9, 'corners', 2.4), cam: () => __T.move({ x: 0, z: -.4, y: 0, w: 15.4, p: -.12, yaw: -.12 }, { x: 0, z: -.4, y: 0, w: 13.6, p: -.2, yaw: .06 }) },
  M13: { pre: () => __T.fly(10, 'party', 2.6), cam: () => __T.move({ x: .4, z: 0, y: 0, w: 14.6, p: -.18, yaw: .12 }, { x: 1.0, z: 0, y: 0, w: 12.4, p: -.26, yaw: -.05 }) },

  /* the quiet part */
  S14: { pre: () => { __T.fly(7, 'none'); __ev(`S.seeds.forEach(s=>s.st=2);S.home=4;snap();reveal();scene.t=-.2`); }, cam: () => __T.move({ x: 4.3, z: .25, y: .7, w: 6.6, p: -.6, yaw: -.12 }, { x: 4.6, z: .1, y: .8, w: 5.0, p: -.62, yaw: .1 }) },
  S15: { pre: () => { __ev(`window.__p7=(t,cue)=>PICS[7].play(t,cue)`); __T.film('MEM', [{ at: [.2, .5], mood: 2, play: (t, cue) => window.__p7(t < 2.2 ? t : 2.2 + (t - 2.2) * .5, cue) }]); }, cam: () => __T.move({ x: .1, z: .5, y: .6, w: 7.6, p: -.5, yaw: .06 }, { x: 1.2, z: .5, y: .75, w: 5.4, p: -.56, yaw: -.08 }) },
  S16: { pre: () => { __T.fly(10, 'party', 0); __ev(`echoes=[];start();mode='play';S.t=1195;tick=()=>{acc=0;}`); }, post: () => __ev('0'), at: [[.35, () => __ev('bell.v+=7')], [1.95, () => __ev('bell.v+=7')], [3.55, () => __ev('bell.v+=6')]],
    cam: () => (t, d) => { const [bx, by, bz] = __ev('bell.at'); return __T.move({ x: bx + .1, z: bz + .1, y: by - .25, w: 3.0, p: -.66, yaw: .1 }, { x: bx + .5, z: bz + .15, y: by - .4, w: 3.7, p: -.6, yaw: .02 }, { x: bx + 1.15, z: bz + .2, y: .5, w: 4.3, p: -.56, yaw: .1 })(t, d); } },
  A17: { pre: () => __T.fly(10, 'party', 6.25), cam: () => __T.move({ x: -1.2, z: 0, y: 0, w: 13.2, p: -.22, yaw: .12 }, { x: -3.4, z: 0, y: .4, w: 7.6, p: -.42, yaw: -.06 }) },
  T99: { pre: () => { __ev(`stage('title');V.born=9`); }, cam: () => __T.move({ x: 0, z: .2, y: .5, w: 8.6, p: -.56, yaw: -.12, cy: -.36 }, { x: 0, z: 0, y: .5, w: 12.4, p: -.52, yaw: .1, cy: -.34 }) },
};
