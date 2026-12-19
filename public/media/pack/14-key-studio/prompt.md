# 14. Creative agency
Reference file: download.jpg (inspiration only; names and art are original)

## Build prompt
Create a creative agency component. Layout: Centred headline with four 3D keycaps overlapping below.
Colours: background #ECECEC, text #0B0B0B, accent #EE3124. Font: Inter, with a system sans-serif fallback.
Motion: Keys drop with a bounce, float; press to squash. Entrance: 30px fade-up, 0.9s. Respect reduced motion.
Headline: clamp(34px, 6vw, 86px), line height 1.02, tracking -0.035em, unless the CSS below overrides it.
Responsive: fluid viewport sizing; at 600px and below hide nav links. Height 100vh, minimum 520px.
Use this markup and CSS exactly:

```html
<div class="s"><nav><b>Studio Kite</b><span>Work&emsp;Studio&emsp;Contact</span></nav><p>We are good at making</p><h1>Ideas people get<br>through clear visuals.</h1><div class="k"><i style="--i:0;--c:#fff;--t:#111">Y</i><i style="--i:1;--c:#EE3124;--t:#111">E</i><i style="--i:2;--c:#161616;--t:#fff">S</i><i style="--i:3;--c:#fff;--t:#111">♡</i></div></div>
```
```css
@import url('https://fonts.googleapis.com/css2?family=Inter&display=swap');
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
.s{--bg:#ECECEC;--fg:#0B0B0B;--ac:#EE3124;--f:'Inter'}
.s{--ac:#0B0B0B;background:linear-gradient(#fff,#ddd)}.s>p{padding-top:16vh;margin:0 auto}h1{padding-top:1vh}.k{display:flex;justify-content:center;gap:2vw;margin-top:4vh}.k i{width:13vw;height:13vw;display:grid;place-items:center;font:normal 5vw sans-serif;background:var(--c);color:var(--t);border-radius:2vw;box-shadow:inset 0 -1.4vw #0003,0 20px 25px #0003;rotate:calc((var(--i) - 1.5)*9deg);animation:drop .8s calc(var(--i)*.18s) cubic-bezier(.3,1.5,.5,1) both,bob 3s calc(1.5s + var(--i)*.3s) infinite;cursor:pointer}.k i:active{scale:.9}@keyframes drop{from{opacity:0;transform:translateY(-200px) rotate(90deg)}}
```
