# data-coin-hero
Reference: hero-desktop__3_.webp (layout inspiration; original names and art)

Build a responsive hero component. Centred headline, hatched coin turning, two data cards floating.
Background: #f4faef. Text: #0b1206. Accent: #1a2a10. Font: Inter or system sans-serif (serif where set). Mobile breakpoint: 700px. Respect reduced motion.
Use exactly this code:

```html
<main class="s"><nav><b>TALLY</b><span>Product&emsp;Pricing&emsp;Docs</span><button>Contact sales</button></nav><h1>The data platform<br>for modern finance</h1><div class="st"><div class="coin"></div><div class="abs card l">Transaction ID<br>03331987635</div><div class="abs card rt">Corner Café<br><b>−$10.38</b></div></div><p>Messy transaction data in, clean verified records out.</p><button>Contact sales</button></main>
```
```css
*{box-sizing:border-box;margin:0;padding:0}.s{position:relative;overflow:hidden;min-height:100vh;background:var(--b);color:var(--f);font:1.1vw/1.5 Inter,system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2vw;text-align:center;padding:4vw}
h1,h2{font-size:4.6vw;line-height:1.05;letter-spacing:-.035em;font-weight:600}button,.btn{border:0;border-radius:.6vw;padding:.9vw 1.6vw;font:inherit;background:var(--a);color:var(--b);cursor:pointer}
nav{position:absolute;top:2vw;left:3vw;right:3vw;display:flex;justify-content:space-between;align-items:center}.r{display:flex;gap:1vw;justify-content:center;align-items:center}.abs{position:absolute}
@keyframes up{from{opacity:0;translate:0 3vw}}@keyframes fl{50%{translate:0 -1vw}}@keyframes sl{50%{translate:4vw 0}}@keyframes sp{to{rotate:360deg}}@keyframes mq{to{translate:-50% 0}}@keyframes pop{from{opacity:0;scale:.6}}
h1,h2,p{animation:up 1s both}
@media(max-width:700px){.s{font-size:15px;padding:24px}h1,h2{font-size:36px}nav span{display:none}.r{flex-wrap:wrap}.abs{opacity:.35}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
.s{--b:#f4faef;--f:#0b1206;--a:#1a2a10;background-color:var(--b)}
.st{position:relative;width:50vw;height:21vw}.coin{width:20vw;height:20vw;margin:auto;border-radius:50%;background:repeating-linear-gradient(135deg,#4a5a3f 0 .12vw,#f4faef 0 .7vw);border:1vw double #4a5a3f;animation:coin 6s ease-in-out infinite}@keyframes coin{50%{transform:rotateY(65deg)}}.card{background:#fff;border:1px solid #4a5a3f;padding:1vw 2vw;text-align:left;top:8vw;animation:fl 4s infinite}.l{left:0}.rt{right:0;top:4vw;animation-delay:-2s}button{color:#c6f59a}
```
