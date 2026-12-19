# 06. Marketplace landing page
Reference file: Your_Store_s_Big_Picture__Beautifully_Organized___Free_Ecommerce_UI_Kits.jpg (inspiration only; names and art are original)

## Build prompt
Create a marketplace landing page component. Layout: Centred headline above a fan of 7 overlapping art cards.
Colours: background #F5F5F4, text #161616, accent #161616. Font: Inter, with a system sans-serif fallback.
Motion: Cards pop in 0.1s apart, float; hover enlarges. Entrance: 30px fade-up, 0.9s. Respect reduced motion.
Headline: clamp(34px, 6vw, 86px), line height 1.02, tracking -0.035em, unless the CSS below overrides it.
Responsive: fluid viewport sizing; at 600px and below hide nav links. Height 100vh, minimum 520px.
Use this markup and CSS exactly:

```html
<div class="s"><nav><b>Easel Row</b><span>Work&emsp;Studio&emsp;Contact</span></nav><h1>A place to hang your<br>best work.</h1><div class="row"><i style="--i:0;--h:0"></i><i style="--i:1;--h:51"></i><i style="--i:2;--h:102"></i><i style="--i:3;--h:153"></i><i style="--i:4;--h:204"></i><i style="--i:5;--h:255"></i><i style="--i:6;--h:306"></i></div><p>Artists show their pieces. Buyers find the ones that speak to them.</p><button>Join as an artist</button></div>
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
.s{--bg:#F5F5F4;--fg:#161616;--ac:#161616;--f:'Inter'}
.row{display:flex;justify-content:center;margin:5vh 0}.row i{width:12vw;height:14vw;min-height:80px;margin:0 -.6vw;border-radius:14px;background:radial-gradient(circle at 30% 35%,#fff9 18%,#0000 19%),linear-gradient(135deg,hsl(var(--h) 75% 55%),hsl(calc(var(--h) + 70) 70% 35%));rotate:calc((var(--i) - 3)*4deg);box-shadow:0 12px 24px #0003;animation:pop .6s calc(var(--i)*.1s) both,bob 3s calc(var(--i)*.2s + 1s) infinite;transition:scale .2s}.row i:hover{scale:1.15;z-index:2}
```
