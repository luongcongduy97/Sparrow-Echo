// The timeline of the trailer. One bar of the music (3/4, 112.5 bpm) is 1.6 s; every scene starts on a bar line and lasts 2 to 4 bars, plus the cross-fade. No scene reaches 7 s.
export const W = 1920, H = 1080, FPS = 30, BAR = 1.6, FADE = .4, MAX = 7;
const b = n => +(n * BAR + FADE).toFixed(3);
export const SEGMENTS = [
  { id: 'T00', bars: 2, what: 'Thumbnail, alive: five sparrows run from one furious hen' },
  { id: 'A01', bars: 3, tin: 'circleopen', what: 'Three chicks beg in the nest, the sparrow leaves', say: 'Three hungry beaks. One tiny thief.' },
  { id: 'A02', bars: 3, what: 'Tiptoe past the sleeping hen, the first seed', say: 'She\'s asleep. Take one. *Quietly.*' },
  { id: 'A03', bars: 3, tin: 'fadefast', what: 'She wakes, she runs, she wins', say: 'That was *not* quiet.' },
  { id: 'A04', bars: 3, what: 'The clock runs out, time runs back', hud: 1, tag: '20 SECONDS', say: 'Out of time? Time runs *back.*' },
  { id: 'A05', bars: 4, what: 'Level 2: the blue echo lures her, you take the seed', hud: 1, tag: 'YOUR ECHO', say: 'Your last flight comes back as a *second you.*' },
  { id: 'A06', bars: 2, what: 'The seed lands in the nest', say: 'One lures. One steals.' },
  { id: 'A07', bars: 3, tin: 'smoothleft', what: 'Level 3: calling pulls her away', tag: 'BE LOUD', say: 'She chases the *loudest* bird.' },
  { id: 'A08', bars: 3, tin: 'smoothleft', what: 'Level 4: an echo stands on the plate', tag: 'BE THERE', say: 'Hold the door. For *yourself.*' },
  { id: 'A09', bars: 4, tin: 'smoothleft', what: 'Level 5: four sparrows, two seeds, one second', hud: 1, tag: 'BE A TEAM', say: 'Hold. Distract. Carry. *Carry.*' },
  { id: 'M10', bars: 1, tin: 'smoothleft', what: 'Level 6', say: '10 little yards, from noon to *moonlight*', hold: 4 },
  { id: 'M11', bars: 1, tin: 'smoothleft', what: 'Level 8' },
  { id: 'M12', bars: 1, tin: 'smoothleft', what: 'Level 9' },
  { id: 'M13', bars: 1, tin: 'smoothleft', what: 'Level 10' },
  { id: 'S14', bars: 3, tin: 'fade', what: 'The hen sings alone behind the gate, the sparrow looks in', memory: 1, say: 'Doors keep things in, too.' },
  { id: 'S15', bars: 4, what: 'She hears a chirp, runs to the fence, nobody there', memory: 1, say: '“I still answer every chirp. Every single one.”' },
  { id: 'S16', bars: 3, what: 'Night. The bell, and a red thread leading into the dark', memory: 1, say: 'So who keeps ringing that bell?' },
  { id: 'A17', bars: 3, tin: 'fadewhite', what: 'Level 10: all four seeds come home', say: 'Bring *everyone* home.' },
  { id: 'T99', bars: 4, what: 'Title', end: 1 },
].map(s => ({ ...s, dur: b(s.bars) }));
export function timeline(segs = SEGMENTS) { let t = 0; const starts = segs.map(s => { const a = t; t += s.bars * BAR; return +a.toFixed(3); }); return { starts, total: +(t + FADE).toFixed(3) }; }
for (const s of SEGMENTS) if (s.dur >= MAX) throw new Error(s.id + ' is too long: ' + s.dur);
