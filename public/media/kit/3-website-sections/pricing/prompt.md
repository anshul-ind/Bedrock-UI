# pricing
Reference: pricing-desktop.webp (layout inspiration; original names and art)

Build a responsive section component. Two plan cards with a working monthly/yearly switch.
Background: #000. Text: #fff. Accent: #eee. Font: Inter or system sans-serif (serif where set). Mobile breakpoint: 700px. Respect reduced motion.
Use exactly this code:

```html
<main class="s"><h2>Free to create.<br>Pro to export.</h2><label><input type="checkbox" checked> Yearly, 3 months free</label><div class="r cards"><div><b>Free</b><h3>$0</h3><p>✓ Full studio</p><p>✓ 720p export</p><p>✓ 9 saved designs</p><button>Open studio</button></div><div><b>Pro</b><h3><span class="y">$6.75</span><span class="mo">$9</span> / month</h3><p>✓ 4K export</p><p>✓ No watermark</p><p>✓ Unlimited saves</p><button>Get Pro</button></div></div></main>
```
```css
*{box-sizing:border-box;margin:0;padding:0}.s{position:relative;overflow:hidden;min-height:100vh;background:var(--b);color:var(--f);font:1.1vw/1.5 Inter,system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2vw;text-align:center;padding:4vw}
h1,h2{font-size:4.6vw;line-height:1.05;letter-spacing:-.035em;font-weight:600}button,.btn{border:0;border-radius:.6vw;padding:.9vw 1.6vw;font:inherit;background:var(--a);color:var(--b);cursor:pointer}
nav{position:absolute;top:2vw;left:3vw;right:3vw;display:flex;justify-content:space-between;align-items:center}.r{display:flex;gap:1vw;justify-content:center;align-items:center}.abs{position:absolute}
@keyframes up{from{opacity:0;translate:0 3vw}}@keyframes fl{50%{translate:0 -1vw}}@keyframes sl{50%{translate:4vw 0}}@keyframes sp{to{rotate:360deg}}@keyframes mq{to{translate:-50% 0}}@keyframes pop{from{opacity:0;scale:.6}}
h1,h2,p{animation:up 1s both}
@media(max-width:700px){.s{font-size:15px;padding:24px}h1,h2{font-size:36px}nav span{display:none}.r{flex-wrap:wrap}.abs{opacity:.35}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
.s{--b:#000;--f:#fff;--a:#eee;background-color:var(--b)}
.cards{align-items:stretch}.cards>div{border:1px solid #333;border-radius:1vw;padding:2vw;width:28vw;text-align:left;display:grid;gap:.6vw}h3{font-size:2.4vw}.mo,.s:has(input:not(:checked)) .y{display:none}.s:has(input:not(:checked)) .mo{display:inline}@media(max-width:700px){.cards>div{width:100%}}
```
