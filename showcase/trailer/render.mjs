// Joins clips, captions and music into the finished trailer. node render.mjs [--out trailer.mp4] [--draft]
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { HERE } from './game.mjs';
import { SEGMENTS, FPS, FADE, BAR, timeline } from './shots.mjs';
const i0 = process.argv.indexOf('--out'), out = i0 < 0 ? HERE + '/sparrow-echo-trailer.mp4' : process.argv[i0 + 1], draft = process.argv.includes('--draft'), { starts, total } = timeline();
const run = a => { const r = spawnSync('ffmpeg', a, { encoding: 'utf8', maxBuffer: 1 << 26 }); if (r.status) { console.error(r.stderr.slice(0, 700)); process.exit(1); } return r.stderr; };
const miss = SEGMENTS.filter(s => !existsSync(`${HERE}/clips/${s.id}.mp4`)); if (miss.length) { console.error('missing clips:', miss.map(s => s.id).join()); process.exit(1); }
const inp = [], fl = []; let n = 0; const add = (...a) => { inp.push(...a); return n++; };
const clips = SEGMENTS.map(s => add('-i', `${HERE}/clips/${s.id}.mp4`)), still = f => add('-loop', '1', '-framerate', String(FPS), '-t', '8', '-i', `${HERE}/cards/${f}.png`);
const th = still('thumb'); fl.push(`[${clips[0]}:v][${th}:v]overlay=0:0:shortest=1,format=yuv420p,settb=1/${FPS}[c0]`);
SEGMENTS.forEach((s, i) => { if (i) fl.push(`[${clips[i]}:v]settb=1/${FPS},format=yuv420p[c${i}]`); });
let v = 'c0'; SEGMENTS.forEach((s, i) => { if (!i) return; fl.push(`[${v}][c${i}]xfade=transition=${s.tin || 'fade'}:duration=${FADE}:offset=${starts[i].toFixed(3)}[x${i}]`); v = 'x' + i; });
SEGMENTS.forEach((s, i) => {      // captions rise a little as they appear
  const f = s.end ? 'end' : s.say ? s.id : null; if (!f) return; const k = still(f), a = starts[i] + (s.end ? 1.0 : s.memory ? .75 : .38), z = s.end ? total : starts[i] + (s.hold || s.bars) * BAR + .12, d = s.end || s.memory ? .7 : .32, L = z - a;
  fl.push(`[${k}:v]trim=duration=${L.toFixed(3)},fade=in:st=0:d=${d}:alpha=1${s.end ? '' : `,fade=out:st=${(L - .3).toFixed(3)}:d=0.3:alpha=1`},setpts=PTS-STARTPTS+${a.toFixed(3)}/TB[k${i}]`);
  fl.push(`[${v}][k${i}]overlay=0:'${s.end ? 0 : 780}+${s.memory || s.end ? 0 : 20}*pow(1-clip((t-${a.toFixed(3)})/.4,0,1),3)':enable='between(t,${a.toFixed(3)},${z.toFixed(3)})':eof_action=pass[o${i}]`); v = 'o' + i;
});
fl.push(`[${v}]fade=out:st=${(total - .7).toFixed(3)}:d=0.7,format=yuv420p[v]`);
const lufs = +run(['-hide_banner', '-nostats', '-i', HERE + '/music.wav', '-af', 'ebur128', '-f', 'null', '-']).match(/Integrated loudness:\s+I:\s+(-?[\d.]+)/)[1], mu = add('-i', HERE + '/music.wav');
fl.push(`[${mu}:a]volume=${(-14 - lufs).toFixed(2)}dB,alimiter=limit=.88:level=0:attack=4:release=90,atrim=duration=${total}[a]`);
run(['-y', '-hide_banner', '-loglevel', 'error', ...inp, '-filter_complex', fl.join(';'), '-map', '[v]', '-map', '[a]', '-t', String(total), '-r', String(FPS), '-c:v', 'libx264', '-preset', draft ? 'veryfast' : 'medium', '-crf', draft ? '26' : '20', '-maxrate', '9M', '-bufsize', '18M', '-profile:v', 'high', '-c:a', 'aac', '-b:a', '256k', '-ar', '48000', '-movflags', '+faststart', '-metadata', 'title=Sparrow Echo: Trailer', out]);
console.log(out, total + 's', 'music', lufs, 'LUFS -> -14');
