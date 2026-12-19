# 05. Brand identity
Reference file: brasca-v20261031.webp (inspiration only; names and art are original)

## Build prompt
Create a brand identity component. Layout: Oversized wordmark behind a black carry box.
Colours: background #EEE7DD, text #141414, accent #F0371B. Font: Russo One, with a system sans-serif fallback.
Motion: Wordmark marquee 18s; box rises then floats. Entrance: 30px fade-up, 0.9s. Respect reduced motion.
Headline: clamp(34px, 6vw, 86px), line height 1.02, tracking -0.035em, unless the CSS below overrides it.
Responsive: fluid viewport sizing; at 600px and below hide nav links. Height 100vh, minimum 520px.
Use this markup and CSS exactly:

```html
<div class="s"><div class="big">BRASA&nbsp;BRASA&nbsp;BRASA&nbsp;BRASA&nbsp;BRASA&nbsp;BRASA&nbsp;</div><div class="box"><i></i><b>BRASA</b></div></div>
```
```css
@import url('https://fonts.googleapis.com/css2?family=Russo+One&display=swap');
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
.s{--bg:#EEE7DD;--fg:#141414;--ac:#F0371B;--f:'Russo One'}
.big{position:absolute;top:4vh;left:0;white-space:nowrap;font-size:34vh;color:#F0371B;animation:m 18s linear infinite}@keyframes m{to{translate:-50% 0}}.box{position:absolute;left:10%;right:10%;bottom:12%;height:30%;background:#141414;border-bottom:3px solid #F0371B;display:grid;place-items:center;font-size:clamp(36px,9vw,120px);color:#F0371B;box-shadow:0 30px 40px #0004;animation:up 1s both,bob 5s 1s infinite}.box i{position:absolute;bottom:100%;left:30%;right:30%;height:45%;border:22px solid #141414;border-bottom:0;border-radius:30px 30px 0 0}
```
