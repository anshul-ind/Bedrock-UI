# 12. Editorial illustration
Reference file: 選択肢は増えたのに_望む人生を選べない__世界人口白書_が明かす若者の現実.jpg (inspiration only; names and art are original)

## Build prompt
Create a editorial illustration component. Layout: Line-art group gazing up, red sun behind, pale brush strokes.
Colours: background #FBF8F4, text #161616, accent #E5322D. Font: Inter, with a system sans-serif fallback.
Motion: Sun rises; figures enter 0.12s apart. Entrance: 30px fade-up, 0.9s. Respect reduced motion.
Headline: clamp(34px, 6vw, 86px), line height 1.02, tracking -0.035em, unless the CSS below overrides it.
Responsive: fluid viewport sizing; at 600px and below hide nav links. Height 100vh, minimum 520px.
Use this markup and CSS exactly:

```html
<div class="s"><svg class="art" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice"><circle class="sun" cx="105" cy="22" r="17" fill="#E5322D"/><path class="w" d="M-10 30Q25 0 55 14Q25 16 -10 45M100 36q30-22 70-12q-30 0-70 12" fill="#BFDDEA"/><g class="p" style="animation-delay:0.0s" stroke="#161616" stroke-width=".8" fill="#fff"><path d="M4 90Q6 52 18 51T32 90Z"/><circle cx="18" cy="38" r="8"/><path d="M10 38q0-12 10-10t6 9q-8-7-16 1z" fill="#161616"/></g><g class="p" style="animation-delay:0.12s" stroke="#161616" stroke-width=".8" fill="#fff"><path d="M25 90Q27 61 39 60T53 90Z"/><circle cx="39" cy="47" r="8"/><path d="M31 47q0-12 10-10t6 9q-8-7-16 1z" fill="#161616"/></g><g class="p" style="animation-delay:0.24s" stroke="#161616" stroke-width=".8" fill="#fff"><path d="M46 90Q48 52 60 51T74 90Z"/><circle cx="60" cy="38" r="8"/><path d="M52 38q0-12 10-10t6 9q-8-7-16 1z" fill="#161616"/></g><g class="p" style="animation-delay:0.36s" stroke="#161616" stroke-width=".8" fill="#fff"><path d="M67 90Q69 61 81 60T95 90Z"/><circle cx="81" cy="47" r="8"/><path d="M73 47q0-12 10-10t6 9q-8-7-16 1z" fill="#161616"/></g><g class="p" style="animation-delay:0.48s" stroke="#161616" stroke-width=".8" fill="#fff"><path d="M88 90Q90 52 102 51T116 90Z"/><circle cx="102" cy="38" r="8"/><path d="M94 38q0-12 10-10t6 9q-8-7-16 1z" fill="#161616"/></g><g class="p" style="animation-delay:0.6s" stroke="#161616" stroke-width=".8" fill="#fff"><path d="M109 90Q111 61 123 60T137 90Z"/><circle cx="123" cy="47" r="8"/><path d="M115 47q0-12 10-10t6 9q-8-7-16 1z" fill="#161616"/></g><g class="p" style="animation-delay:0.72s" stroke="#161616" stroke-width=".8" fill="#fff"><path d="M130 90Q132 52 144 51T158 90Z"/><circle cx="144" cy="38" r="8"/><path d="M136 38q0-12 10-10t6 9q-8-7-16 1z" fill="#161616"/></g></svg></div>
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
.s{--bg:#FBF8F4;--fg:#161616;--ac:#E5322D;--f:'Inter'}
.sun{animation:rise 3s both}@keyframes rise{from{translate:0 25px}}.w{animation:drift 7s infinite}.p{animation:up .8s both}
```
