# 08. Editorial typography
Reference file: Discipline.jpg (inspiration only; names and art are original)

## Build prompt
Create a editorial typography component. Layout: Seated reader left, stacked right-aligned title.
Colours: background #FFFFFF, text #111111, accent #E24B38. Font: Archivo Black, with a system sans-serif fallback.
Motion: Words stack in; book bobs; asterisk spins. Entrance: 30px fade-up, 0.9s. Respect reduced motion.
Headline: clamp(34px, 6vw, 86px), line height 1.02, tracking -0.035em, unless the CSS below overrides it.
Responsive: fluid viewport sizing; at 600px and below hide nav links. Height 100vh, minimum 520px.
Use this markup and CSS exactly:

```html
<div class="s"><svg class="art" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice"><g class="man"><path d="M22 48h20l18 6 8 22h-7l-7-16-18 1-3 18h-6l3-23z" fill="#111"/><path d="M15 36h20l5 16H20z" fill="#222"/><path class="bk" d="M24 24l13 4 13-5-3 17-10 3-12-3z" fill="#E24B38"/></g><text class="x" x="55" y="24" font-size="22" fill="#E24B38">*</text></svg><div class="t"><span>THE</span><span>SECOND</span><span>CHOICE</span></div></div>
```
```css
@import url('https://fonts.googleapis.com/css2?family=Archivo+Black&display=swap');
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
.s{--bg:#FFFFFF;--fg:#111111;--ac:#E24B38;--f:'Archivo Black'}
.t{position:absolute;right:6vw;top:28%;text-align:right;font-size:9vw;line-height:.9;letter-spacing:-.05em}.t span{display:block;animation:up .7s both}.t span:nth-child(2){animation-delay:.2s}.t span:nth-child(3){animation-delay:.4s;color:#E24B38}.bk{animation:bob 2.5s infinite}.x{transform-origin:61px 17px;animation:spin 6s linear infinite}@keyframes spin{to{rotate:360deg}}
```
