# 02. Cinematic landscape
Reference file: download__3_.jpg (inspiration only; names and art are original)

## Build prompt
Create a cinematic landscape component. Layout: 16:9 scene: horizon at 55%, lone tree just right of centre, small figure left.
Colours: background #356B77, text #FFF1D6, accent #E8413A. Font: Manrope, with a system sans-serif fallback.
Motion: Cloud band drifts 8s; tree sways 4s. Entrance: 30px fade-up, 0.9s. Respect reduced motion.
Headline: clamp(34px, 6vw, 86px), line height 1.02, tracking -0.035em, unless the CSS below overrides it.
Responsive: fluid viewport sizing; at 600px and below hide nav links. Height 100vh, minimum 520px.
Use this markup and CSS exactly:

```html
<div class="s"><svg class="art" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice"><path class="w" d="M-20 40Q20 25 50 38T110 35T190 30V55H-20Z" fill="#E8413A"/><rect y="50" width="160" height="14" fill="#FFF1D6"/><rect y="64" width="160" height="26" fill="#0b2230"/><g class="t"><path d="M86 56V46" stroke="#14262e" stroke-width="1.5"/><circle cx="86" cy="42" r="8" fill="#2c4650"/></g><path d="M42 57v-5" stroke="#14262e" stroke-width="1.6"/><ellipse cx="86" cy="70" rx="8" ry="5" fill="#000" opacity=".4"/></svg><h1>Stand still a while</h1></div>
```
```css
@import url('https://fonts.googleapis.com/css2?family=Manrope&display=swap');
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
.s{--bg:#356B77;--fg:#FFF1D6;--ac:#E8413A;--f:'Manrope'}
.w{animation:drift 8s ease-in-out infinite}.t{transform-origin:86px 56px;animation:sway 4s ease-in-out infinite}@keyframes sway{50%{rotate:2deg}}
```
