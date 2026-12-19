# 01. Comic / racing
Reference file: download__4_.jpg (inspiration only; names and art are original)

## Build prompt
Create a comic / racing component. Layout: Portrait-first poster: dark speed wall on the left, car at centre, title top right.
Colours: background #E80B24, text #F6E9C4, accent #111416. Font: Anton, with a system sans-serif fallback.
Motion: Speed lines loop 0.35s; car shakes 0.12s. Entrance: 30px fade-up, 0.9s. Respect reduced motion.
Headline: clamp(34px, 6vw, 86px), line height 1.02, tracking -0.035em, unless the CSS below overrides it.
Responsive: fluid viewport sizing; at 600px and below hide nav links. Height 100vh, minimum 520px.
Use this markup and CSS exactly:

```html
<div class="s"><svg class="art" viewBox="0 0 160 284" preserveAspectRatio="xMidYMid slice"><path d="M0 0H30L45 250L0 290Z" fill="#111416"/><path class="l" d="M45 250L1 18" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L10 146" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L-34 -2" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L28 4" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L6 129" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L-33 109" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L-13 -11" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L-29 91" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L13 -3" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L-10 3" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L30 88" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L-33 191" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L-25 37" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L-33 127" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L10 -8" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L-12 -9" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L-23 54" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L13 16" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L29 10" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L-1 123" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L-17 6" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L-16 75" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L-28 120" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L-32 124" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L-33 138" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L-14 107" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L28 89" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L0 99" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L18 72" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L-2 43" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L-17 158" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L-9 0" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L-2 114" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L23 67" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L17 53" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L-31 10" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L25 87" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L-19 173" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L3 18" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L22 87" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L-35 151" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L-31 175" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L0 67" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L4 132" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L23 128" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L18 -3" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L-29 49" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L20 158" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L-32 -5" stroke="#66747a" stroke-width=".6"/><path class="l" d="M45 250L-1 145" stroke="#66747a" stroke-width=".6"/><g class="car"><rect x="42" y="105" width="48" height="24" rx="11" fill="#111416"/><path d="M52 126H95L90 175H55Z" fill="#202d52"/><rect x="48" y="163" width="58" height="34" rx="15" fill="#111416"/><text x="65" y="155" fill="#F6E9C4" font-size="20">07</text></g></svg><h1>VELOCE</h1></div>
```
```css
@import url('https://fonts.googleapis.com/css2?family=Anton&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
.s{position:relative;overflow:hidden;width:100%;height:100vh;min-height:520px;background:var(--bg);color:var(--fg);font-family:var(--f),system-ui,sans-serif;text-align:center}
.art{position:absolute;inset:0;width:100%;height:100%}
nav{position:absolute;inset:0 0 auto;display:flex;justify-content:space-between;padding:3vh 4vw;font-size:14px;z-index:3}
h1{position:relative;font-size:clamp(34px,6vw,86px);line-height:1.02;letter-spacing:-.035em;padding:15vh 5vw 0;z-index:2}
p{position:relative;max-width:46ch;margin:2vh auto;padding:0 20px;line-height:1.5;z-index:2}
button{position:relative;z-index:2;border:0;border-radius:99px;padding:13px 26px;background:var(--ac);color:var(--bg);font:600 14px var(--f),sans-serif;cursor:pointer}
button:focus-visible{outline:3px solid var(--ac);outline-offset:4px}
@keyframes up{from{opacity:0;transform:translateY(30px)}}
@keyframes bob{50%{translate:0 -14px}}
@keyframes drift{50%{translate:5% 0}}
@keyframes pop{from{opacity:0;scale:0}}
h1,p,button{animation:up .9s both}p{animation-delay:.25s}button{animation-delay:.45s}
@media(max-width:600px){nav span{display:none}h1{padding-top:18vh}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
.s{--bg:#E80B24;--fg:#F6E9C4;--ac:#111416;--f:'Anton'}
.car{animation:shake .12s infinite alternate}.l{stroke-dasharray:30 18;animation:run .35s linear infinite}@keyframes run{to{stroke-dashoffset:-48}}@keyframes shake{to{translate:.8px 1px}}h1{text-align:right}
```
