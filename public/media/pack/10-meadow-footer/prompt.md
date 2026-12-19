# 10. Landscape footer
Reference file: Landscape_Footer_by__robinspells__.jpg (inspiration only; names and art are original)

## Build prompt
Create a landscape footer component. Layout: Link columns on top; giant wordmark tucked behind hills.
Colours: background #F0F0F0, text #1C1C1C, accent #3F8F2F. Font: Manrope, with a system sans-serif fallback.
Motion: Wordmark rises from behind the hills. Entrance: 30px fade-up, 0.9s. Respect reduced motion.
Headline: clamp(34px, 6vw, 86px), line height 1.02, tracking -0.035em, unless the CSS below overrides it.
Responsive: fluid viewport sizing; at 600px and below hide nav links. Height 100vh, minimum 520px.
Use this markup and CSS exactly:

```html
<div class="s"><footer><div><b>Fernly</b><br>Privacy by default.</div><div><b>Product</b><br>Features<br>Pricing<br>Roadmap</div><div><b>Company</b><br>About<br>Careers<br>Contact</div><div><b>Legal</b><br>Privacy<br>Terms<br>Security</div></footer><div class="w">fernly</div><svg class="art" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice"><path d="M0 68Q40 48 85 67T160 62V90H0Z" fill="#3F8F2F"/><path d="M0 80Q70 62 160 84V90H0Z" fill="#63ad35"/></svg></div>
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
.s{--bg:#F0F0F0;--fg:#1C1C1C;--ac:#3F8F2F;--f:'Manrope'}
.s{background:linear-gradient(#F0F0F0 30%,#63cdf0 70%)}footer{display:flex;justify-content:space-around;text-align:left;padding:7vh 3vw;line-height:2.2;font-size:14px}.w{position:absolute;bottom:13%;width:100%;font-size:27vw;font-weight:800;color:#fff;letter-spacing:-.06em;line-height:1;animation:rise 1.8s cubic-bezier(.2,.8,.2,1) both}@keyframes rise{from{translate:0 60%}}.art{z-index:1;pointer-events:none}@media(max-width:600px){footer{flex-wrap:wrap;gap:12px}}
```
