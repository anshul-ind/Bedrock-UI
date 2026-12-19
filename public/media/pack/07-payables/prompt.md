# 07. Minimal SaaS
Reference file: Landing_Page_Design_Tips_for_High_Conversions.jpg (inspiration only; names and art are original)

## Build prompt
Create a minimal saas component. Layout: Sticky note, headline, button; paper chips peeking from the bottom edge.
Colours: background #F7F9FB, text #111111, accent #222222. Font: Inter, with a system sans-serif fallback.
Motion: Note pops; chips rise in sequence and float. Entrance: 30px fade-up, 0.9s. Respect reduced motion.
Headline: clamp(34px, 6vw, 86px), line height 1.02, tracking -0.035em, unless the CSS below overrides it.
Responsive: fluid viewport sizing; at 600px and below hide nav links. Height 100vh, minimum 520px.
Use this markup and CSS exactly:

```html
<div class="s"><div class="note">All paid.<br>Thanks!</div><h1>Start your accounts<br>payable today</h1><p>Approve and pay invoices from one place.</p><button>See a demo</button><div class="chips"><div style="--i:0">Invoice approved</div><div style="--i:1">Payment sent</div><div style="--i:2">PAID</div><div style="--i:3">Receipt filed</div></div></div>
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
.s{--bg:#F7F9FB;--fg:#111111;--ac:#222222;--f:'Inter'}
.note{position:absolute;top:6vh;left:calc(50% - 60px);width:120px;height:110px;padding:30px 8px;background:#FFE94D;rotate:-10deg;box-shadow:30px 30px 30px #0002;font-family:cursive;animation:pop .7s both,bob 4s 1s infinite}h1{padding-top:30vh}.chips{position:absolute;bottom:-10px;left:0;right:0;display:flex;justify-content:space-around}.chips div{background:#fff;padding:18px 2vw 30px;border-radius:10px;box-shadow:0 8px 25px #0002;font-size:13px;rotate:calc((var(--i) - 1.5)*5deg);animation:up .8s calc(.6s + var(--i)*.15s) both,bob 4s calc(1.5s + var(--i)*.4s) infinite}
```
