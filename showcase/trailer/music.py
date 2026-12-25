# "Twenty Seconds to Supper": the trailer's own tune, made from nothing but numpy. A slow farm waltz in G, 112.5 bpm, one bar = 1.6 s, 51 bars and a tail.
# Players: finger-picked guitar, felt piano, fiddle, accordion, cello, upright bass, a music box, brushes, and the brass supper bell of the story.
import numpy as np, wave, sys
SR, BAR = 48000, 1.6; BEAT = BAR / 3; LEN = 82.0 + 1.2; N = int(LEN * SR); rng = np.random.default_rng(1225)
dry, wet = np.zeros((2, N)), np.zeros((2, N)); LEAD = .2                       # the down-beat falls in the middle of each cross-fade
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
NOTE = {n: i for i, n in enumerate('C C# D D# E F F# G G# A A# B'.split())}
def m(s): return NOTE[s[:-1]] + 12 * (int(s[-1]) + 1)
def at(sig, bar, beat, g=1., pan=0., send=.3, hum=.006):
    i = int((LEAD + bar * BAR + beat * BEAT + rng.normal(0, hum)) * SR); i = max(0, i); n = min(len(sig), N - i)
    if n <= 0: return
    a = (pan + 1) * np.pi / 4
    for c, k in enumerate((np.cos(a), np.sin(a))): dry[c, i:i + n] += sig[:n] * g * k; wet[c, i:i + n] += sig[:n] * g * k * send
def lp(x, fc, order=1):
    f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(np.fft.rfft(x) / (1 + (f / fc) ** 2) ** (order / 2 * 1.0), len(x))
def bp(x, lo, hi):
    f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(np.fft.rfft(x) * (f / lo) / np.sqrt(1 + (f / lo) ** 2) / (1 + (f / hi) ** 2), len(x))
T = lambda d: np.arange(int(d * SR)) / SR
def env(t, d, a, r): return np.clip(t / a, 0, 1) * np.clip((d - t) / r, 0, 1)

def guitar(p, d=2.6, v=.8):                                                    # plucked string: decaying partials with a plucking point and a wooden body
    t, f = T(d), hz(p); x = np.zeros_like(t); b = 6e-5
    for k in range(1, 26):
        fk = f * k * np.sqrt(1 + b * k * k)
        if fk > 11000: break
        x += np.sin(np.pi * k * .19) / k ** 1.05 * np.exp(-t * (1.0 + f / 320 + k * (.55 + .5 * (1 - v)))) * np.sin(2 * np.pi * fk * t + k)
    pick = bp(rng.normal(size=len(t)), 900, 3600) * np.exp(-t * 260) * .10
    return (x + pick) * np.clip(t / .0015, 0, 1) * np.clip((d - t) / .2, 0, 1) * v * .55 + .16 * bp(x, 95, 230) * v
def piano(p, d=3.4, v=.7):                                                     # felt piano: soft hammer, three strings slightly apart
    t, f = T(d), hz(p); x = np.zeros_like(t)
    for k in range(1, 15):
        fk = f * k * np.sqrt(1 + 3.2e-4 * k * k * (f / 440))
        if fk > 9000: break
        a = np.exp(-(k - 1) * (.62 - .22 * v)) * np.exp(-t * (.55 + f / 700 + .32 * k))
        for dt in (-.35, 0, .4): x += a * np.sin(2 * np.pi * (fk + dt * k * .5) * t + dt * 5)
    return (x * .22 + lp(rng.normal(size=len(t)), 300) * np.exp(-t * 55) * .22) * np.clip(t / .006, 0, 1) * np.clip((d - t) / .3, 0, 1) * v
def bowed(p, d, v=.7, vib=.006, bright=1., frm=((290, 1.), (460, 1.1), (1150, .8), (2900, .7)), a=.09, r=.16, slide=0):      # fiddle and cello: a bowed string through a wooden body
    t = T(d + r); f = hz(p) * (1 + vib * np.clip((t - .22) / .35, 0, 1) * np.sin(2 * np.pi * 5.4 * t + rng.uniform(0, 6)) + .0012 * lp(rng.normal(size=len(t)), 6) * 60)
    if slide: f *= 2 ** (-slide / 12 * np.exp(-t * 16))
    ph = 2 * np.pi * np.cumsum(f) / SR; x = np.zeros_like(t); f0 = hz(p)
    for k in range(1, 34):
        fk = f0 * k
        if fk > 10500: break
        g = .22 + sum(h / (1 + ((fk - c) / (c * .28)) ** 2) for c, h in frm); x += g / k ** (1.18 / bright) * np.sin(k * ph + k * k * .7)
    bow = bp(rng.normal(size=len(t)), 1600, 5200) * .035
    sw = .82 + .18 * np.sin(np.pi * np.clip(t / d, 0, 1)); return (x * .20 + bow) * env(t, d + r, a, r) * sw * v
def cello(p, d, v=.7, **k): return bowed(p, d, v, vib=.0048, bright=.92, frm=((110, .9), (220, 1.1), (430, .8), (900, .45)), a=.16, r=.3, **k)
def accordion(p, d, v=.5):                                                     # two reeds a hair apart, breathing bellows
    t = T(d + .25); x = np.zeros_like(t); f = hz(p)
    for det, g in ((-.0016, 1), (.0021, .9)):
        for k in range(1, 20):
            if f * k > 8000: break
            x += g * (1 if k % 2 else .62) / k ** 1.28 * np.sin(2 * np.pi * f * k * (1 + det) * t + k * det * 900)
    return lp(x, 2600) * .16 * env(t, d + .25, .14, .25) * (.86 + .14 * np.sin(2 * np.pi * .625 * t - 1.2)) * v
def bass(p, d=1.2, v=.8):
    t, f = T(d), hz(p); x = sum(np.sin(2 * np.pi * f * k * t + k) / k ** 1.5 * np.exp(-t * (1.5 + .9 * k)) for k in range(1, 9))
    return (x * .5 + lp(rng.normal(size=len(t)), 700) * np.exp(-t * 90) * .35) * env(t, d, .006, .15) * v
def box(p, d=2.8, v=.5):                                                       # music box
    t, f = T(d), hz(p); return sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * q) for r, a, q in ((1, 1, 2.2), (2.76, .34, 4.8), (5.40, .16, 9), (8.9, .05, 16))) * np.clip(t / .001, 0, 1) * .34 * v
def bell(p=79, d=5.5, v=.7):                                                   # the brass supper bell
    t, f = T(d), hz(p); return sum(a * np.sin(2 * np.pi * f * r * t + r) * np.exp(-t * q) for r, a, q in ((.5, .35, .7), (1, 1, .9), (1.004, .7, 1.0), (1.19, .45, 1.5), (1.5, .30, 1.8), (2.0, .55, 2.0), (2.52, .28, 3.0), (3.01, .2, 4.0), (4.1, .13, 6))) * np.clip(t / .002, 0, 1) * .22 * v
def brush(d=.22, v=.5, lo=2600, hi=8200): t = T(d); return bp(rng.normal(size=len(t)), lo, hi) * np.clip(t / .018, 0, 1) * np.exp(-t * 17) * v * .55
def stomp(v=.6): t = T(.4); return (np.sin(2 * np.pi * (52 * t + 34 * (1 - np.exp(-t * 34)) / 34)) * np.exp(-t * 11) + lp(rng.normal(size=len(t)), 420) * np.exp(-t * 60) * .5) * v

CH = {'G': 'G2 D3 G3 B3 D4', 'G/B': 'B2 D3 G3 B3 D4', 'C': 'C3 G3 C4 E4 G4', 'C9': 'C3 G3 D4 E4 G4', 'D': 'D3 A3 D4 F#4 A4', 'D/F#': 'F#2 D3 A3 D4 F#4', 'Dsus': 'D3 A3 D4 G4 A4', 'Em': 'E2 B2 G3 B3 E4', 'Em7': 'E2 B2 G3 D4 E4', 'Am': 'A2 E3 A3 C4 E4', 'Am7': 'A2 E3 G3 C4 E4', 'Bm': 'B2 F#3 B3 D4 F#4', 'Cm': 'C3 G3 C4 D#4 G4', 'E': 'E2 B2 G#3 B3 E4', 'D7': 'D3 A3 C4 F#4 A4'}
CH = {k: [m(x) for x in v.split()] for k, v in CH.items()}
#  bars 0-1 thumbnail | 2-10 nest, tiptoe, caught | 11-13 time runs back | 14-19 echo | 20-29 be loud, be there, be a team | 30-33 ten yards | 34-43 quiet part | 44-46 everyone home | 47-50 title
SONG = 'G D/F# | Em7 C9 G/B | Am7 G/B Dsus | Em C D | Em D/F# G | G/B C D Em | C Dsus | G D/F# Em | C G/B Am7 | Dsus G Em C | G D/F# Em D | Em7 C9 G/B | Am7 Em7 C Cm | G/B Em7 Dsus | G D/F# C | G Em C Cm G'
bars = [c for c in SONG.replace('|', ' ').split()]; assert len(bars) == 52, len(bars)
quiet = lambda b: 34 <= b < 44
def level(b): return .62 if b < 2 else .5 if b < 8 else .66 if b < 11 else .6 if b < 14 else .8 if b < 20 else .92 if b < 30 else 1. if b < 34 else .42 if b < 41 else .55 if b < 44 else 1.05 if b < 47 else .8 if b < 49 else .55

for b, c in enumerate(bars):
    n, L = CH[c], level(b)
    if b == 51: break
    if not quiet(b) and b < 49:                                                # guitar: thumb, then rolling fingers
        pat = [(0, 0), (.5, 2), (1, 3), (1.5, 4), (2, 3), (2.5, 2)] if b % 2 == 0 else [(0, 0), (.5, 3), (1, 2), (1.5, 4), (2, 2), (2.5, 3)]
        for q, k in pat: at(guitar(n[k], 2.4, (.86 if q == 0 else .62) * (.75 + .25 * L)), b, q, .50 * L ** .4, -.28, .28)
    if quiet(b):                                                               # the quiet part: felt piano and little else
        for q, k in [(0, 0), (.5, 1), (1, 3), (2, 4 if b % 2 else 2)]: at(piano(n[k] + (12 if k > 2 else 0), 3.6, .62 if q == 0 else .48), b, q, .62, -.1, .5, .010)
    elif b >= 14 and b < 47: at(piano(n[4] + 12, 2.6, .5), b, 1, .22 * L, .2, .45); at(piano(n[3] + 12, 2.6, .45), b, 2, .20 * L, .2, .45)
    root = n[0] if n[0] < 45 else n[0] - 12
    if 5 <= b < 34 or 44 <= b < 49: at(bass(root, 1.3, .8), b, 0, .55 * L, 0, .08); (b % 2 and b >= 20) and at(bass(root + 7 if root + 7 < 48 else root - 5, .6, .6), b, 2, .40 * L, 0, .08)
    if 14 <= b < 34 or 44 <= b < 47:                                           # brushes: one foot, two hands
        at(stomp(.55), b, 0, .55 * L, 0, .10); [at(brush(.2, .5), b, q, .26 * L, .3 * (-1) ** q, .25) for q in (1, 2)]; b >= 20 and [at(brush(.09, .3, 4200, 9500), b, q, .16 * L, .42, .2) for q in (.5, 1.5, 2.5)]
    if 11 <= b < 34 or 44 <= b < 50:
        for k in (2, 3, 4): at(accordion(n[k], BAR * .96, .5), b, 0, (.15 if b < 20 else .20) * L, .36, .4, .004)
    if 34 <= b < 51:
        for k, o in ((0, 0), (2, 0)): at(cello(n[k] + o if n[k] + o > 38 else n[k] + 12, BAR * 1.02, .55), b, 0, .26 if quiet(b) else .20, -.35 + .2 * k, .55, .003)

def line(play, bar, txt, g, pan, send, **kw):                                  # "D5:1 E5:.5 -:1" note:beats
    q = 0
    for w in txt.split():
        p, d = w.split(':'); d = float(d)
        if p != '-': at(play(m(p), d * BEAT * (.98 if play in (bowed, cello) else 1), **kw) if play in (bowed, cello, accordion) else play(m(p), **kw), bar, q, g, pan, send)
        q += d
fid = dict(v=.62)
at(bell(79, 5.5, .8), 0, 0, .34, .1, .6, 0); at(bell(86, 4, .5), 0, 1.5, .16, .15, .6, 0)
line(bowed, 0, 'D5:1.5 G5:.5 A5:1 B5:2 A5:1', .34, .18, .5, **fid)                                                 # the hook
line(box, 2, 'G5:1 B5:1 D6:1 E6:1.5 D6:.5 B5:1 D6:2 G5:1', .40, .25, .55, v=.62)                                      # the nest
line(guitar, 5, 'C5:1 -:1 B4:1 D5:1 -:1 G4:1 A4:.5 -:.5 A4:.5 -:.5 D5:1', .46, .3, .3, v=.8)                          # on tiptoe
line(bowed, 8, 'E5:.5 F#5:.5 G5:.5 F#5:.5 G5:.5 B5:.5 E5:.5 G5:.5 C6:.5 B5:.5 A5:.5 G5:.5 A5:1 F#5:.5 D5:.5 -:1', .27, .15, .35, v=.6, a=.03, r=.07)      # the chase
line(box, 11, 'E6:.5 D6:.5 B5:.5 G5:.5 E5:.5 D5:.5 F#6:.5 D6:.5 A5:.5 F#5:.5 D5:.5 A4:.5 G4:.5 B4:.5 D5:.5 G5:.5 B5:.5 D6:.5', .34, .1, .6, v=.6)      # time runs back, and sets out again
A = 'D5:1 G5:1.5 A5:.5 E5:2 G5:1 F#5:1.5 E5:.5 D5:1 G5:3 E5:1 G5:1 C6:1 B5:1 A5:2'
line(bowed, 14, A, .36, .12, .42, **fid)                                                                              # the tune
B = 'B5:1.5 A5:.5 G5:1 A5:1.5 F#5:.5 D5:1 G5:1 F#5:.5 E5:.5 B4:1 C5:1 E5:1 G5:1 B5:1.5 A5:.5 G5:1 C5:1 D5:1 E5:1 D5:1 G5:1 A5:1 B5:2 G5:1 E5:1 G5:1 B5:1 C6:1.5 B5:.5 A5:1'
line(bowed, 20, B, .37, .12, .40, **fid)
line(cello, 20, 'D4:3 D4:3 B3:3 G3:3 G3:3 E3:3 G3:3 D4:3 B3:3 C4:3', .22, -.3, .45, v=.6)
H = 'D6:1.5 B5:.5 G5:1 A5:1.5 F#5:.5 A5:1 G5:1 B5:1 E6:1 D6:3'
line(bowed, 30, H, .37, .10, .42, **fid); line(bowed, 30, 'B5:1.5 G5:.5 D5:1 F#5:1.5 D5:.5 F#5:1 E5:1 G5:1 B5:1 A5:3', .22, -.2, .42, v=.55)      # two fiddles over ten yards
line(piano, 34, 'D5:1 G5:2 E5:2 D5:1 B4:3 C5:1 E5:1 G5:1 F#5:1 G5:2 E5:1 G5:1 C6:1 D#5:1.5 D5:.5 C5:1', .60, .05, .6, v=.72)      # her song, alone
line(cello, 37, 'E4:3 B3:2 D4:1 E4:3 D#4:3', .34, -.12, .6, v=.62)
line(box, 41, 'D6:1 B5:1 G5:1 E6:1 D6:1 B5:1 A5:1 D6:2', .30, .25, .65, v=.55)
for q in (0, 1, 2): at(bell(79, 5, .75 - .1 * q), 41 + q, 0, .36, .05, .65, 0)                                        # the bell in the night, three times, with the picture
line(bowed, 43, 'D5:1 F#5:1 A5:1', .20, .1, .6, v=.5)
line(bowed, 44, 'D6:1.5 B5:.5 G5:1 A5:1 D6:1 F#6:1 E6:1.5 D6:.5 C6:1', .40, .12, .42, **fid); line(bowed, 44, 'B5:1.5 G5:.5 D5:1 F#5:1 A5:1 D6:1 C6:1.5 B5:.5 G5:1', .25, -.22, .42, v=.55)
line(bowed, 47, 'B5:1.5 A5:.5 G5:1 G5:2 D5:1 E5:1.5 G5:.5 E5:1 D#5:2 D5:1', .33, .1, .55, v=.6)                           # and home
line(box, 47, 'D6:1 B5:1 G5:1 E6:1 B5:1 G5:1 C6:1 G5:1 E5:1 C6:1 G5:1 D#5:1', .22, .3, .6, v=.5)
for k, p in enumerate(CH['G'] + [m('G4'), m('B4'), m('D5')]): at(guitar(p, 2.6, .7), 51, k * .07, .34, -.25 + .07 * k, .5, 0)
at(bell(79, 2.4, .7), 51, 0, .24, .05, .6, 0)

def hall():                                                                    # a wooden barn: early boards, then a soft tail
    n = int(2.6 * SR); t = np.arange(n) / SR; o = []
    for c in range(2):
        x = rng.normal(size=n) * np.exp(-t * 3.0) * np.clip((t - .012) / .03, 0, 1); x = lp(bp(x, 160, 5200), 3800)
        for k in range(9): x[int((.009 + .0075 * k + rng.uniform(0, .004)) * SR)] += .55 * .82 ** k * rng.choice([-1, 1]) * np.sqrt((x ** 2).sum()) * .28
        o.append(x / np.sqrt((x ** 2).sum()))
    return o
F = 1 << int(np.ceil(np.log2(N + 3 * SR))); IR = hall(); mix = np.stack([dry[c] + .62 * np.fft.irfft(np.fft.rfft(wet[c], F) * np.fft.rfft(IR[c], F), F)[:N] for c in range(2)])
f = np.fft.rfftfreq(N, 1 / SR); eq = (f / 32) ** 2 / (1 + (f / 32) ** 2) * (1 + .22 / (1 + ((f - 260) / 160) ** 2) * -1) * (1 + .18 / (1 + ((f - 5200) / 3000) ** 2)); mix = np.fft.irfft(np.fft.rfft(mix) * eq, N)
e = np.sqrt(np.convolve((mix ** 2).mean(0), np.ones(4800) / 4800, 'same')) + 1e-9; thr = np.percentile(e, 80); g = np.where(e > thr, (thr / e) ** .15, 1.); mix *= np.convolve(g, np.ones(9600) / 9600, 'same')
swell = np.interp(np.arange(N) / SR, [0, 54, 55.4, 65, 70, 70.6, 76, 82], [1, 1, .74, .74, .86, 1.06, 1.0, .95]); mix *= swell; mix = np.tanh(mix / np.percentile(np.abs(mix), 99.95) * .82); t = np.arange(N) / SR; mix *= np.clip(t / .03, 0, 1) * np.clip((82.0 - t) / 1.1, 0, 1) ** 1.3
out = sys.argv[1] if len(sys.argv) > 1 else 'music.wav'
with wave.open(out, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mix * .92, -1, 1).T * 32767).astype('<i2').tobytes())
print('rms per 4 bars', [round(float(20 * np.log10(np.sqrt((mix[:, int(i * 6.4 * SR):int((i + 1) * 6.4 * SR)] ** 2).mean()) + 1e-9)), 1) for i in range(13)])
