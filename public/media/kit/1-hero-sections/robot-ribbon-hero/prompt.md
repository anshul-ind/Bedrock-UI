# robot-ribbon-hero
Reference: hero-desktop__5_.webp (layout inspiration; original names and art)

Build a responsive hero component. Centred copy, robot arm swinging, colour ribbons flowing right.
Background: #ffffff. Text: #0b0b0b. Accent: #0b0b0b. Font: Inter or system sans-serif (serif where set). Mobile breakpoint: 700px. Respect reduced motion.
Use exactly this code:

```html
<main class="s"><nav><b>orbit</b><span>Product&emsp;Pricing&emsp;Docs</span><button>Get started</button></nav><svg class="abs" viewBox="0 0 160 90" style="inset:0;width:100%;height:100%"><path d="M70 80C105 70 100 40 120 35S165 15 175 0" fill="none" stroke="hsl(0 85% 60%)" stroke-width="2" opacity=".75" stroke-dasharray="90 8" style="animation:d 2.0s linear infinite"/><path d="M70 80C105 69 100 37 127 33S165 16 175 3" fill="none" stroke="hsl(40 85% 60%)" stroke-width="2" opacity=".75" stroke-dasharray="90 8" style="animation:d 2.2s linear infinite"/><path d="M70 80C105 68 100 34 134 31S165 17 175 6" fill="none" stroke="hsl(80 85% 60%)" stroke-width="2" opacity=".75" stroke-dasharray="90 8" style="animation:d 2.4s linear infinite"/><path d="M70 80C105 67 100 31 141 29S165 18 175 9" fill="none" stroke="hsl(120 85% 60%)" stroke-width="2" opacity=".75" stroke-dasharray="90 8" style="animation:d 2.6s linear infinite"/><path d="M70 80C105 66 100 28 148 27S165 19 175 12" fill="none" stroke="hsl(160 85% 60%)" stroke-width="2" opacity=".75" stroke-dasharray="90 8" style="animation:d 2.8s linear infinite"/><path d="M70 80C105 65 100 25 155 25S165 20 175 15" fill="none" stroke="hsl(200 85% 60%)" stroke-width="2" opacity=".75" stroke-dasharray="90 8" style="animation:d 3.0s linear infinite"/><path d="M70 80C105 64 100 22 162 23S165 21 175 18" fill="none" stroke="hsl(240 85% 60%)" stroke-width="2" opacity=".75" stroke-dasharray="90 8" style="animation:d 3.2s linear infinite"/><path d="M70 80C105 63 100 19 169 21S165 22 175 21" fill="none" stroke="hsl(280 85% 60%)" stroke-width="2" opacity=".75" stroke-dasharray="90 8" style="animation:d 3.4000000000000004s linear infinite"/><path d="M70 80C105 62 100 16 176 19S165 23 175 24" fill="none" stroke="hsl(320 85% 60%)" stroke-width="2" opacity=".75" stroke-dasharray="90 8" style="animation:d 3.6s linear infinite"/><g stroke="#ddd" stroke-width="6" stroke-linecap="round" fill="none"><ellipse cx="72" cy="83" rx="9" ry="3" stroke="#222" stroke-width="3"/><g class="arm"><path d="M72 80L68 62L54 74"/><path d="M54 74l-3 6" stroke="#222" stroke-width="3"/></g></g></svg><h1>The data layer<br>for physical AI</h1><p>Record, understand and improve every robot data loop.</p><div class="r"><button>Get started</button><button class="g">See how it works</button></div><div style="height:18vw"></div></main>
```
```css
*{box-sizing:border-box;margin:0;padding:0}.s{position:relative;overflow:hidden;min-height:100vh;background:var(--b);color:var(--f);font:1.1vw/1.5 Inter,system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2vw;text-align:center;padding:4vw}
h1,h2{font-size:4.6vw;line-height:1.05;letter-spacing:-.035em;font-weight:600}button,.btn{border:0;border-radius:.6vw;padding:.9vw 1.6vw;font:inherit;background:var(--a);color:var(--b);cursor:pointer}
nav{position:absolute;top:2vw;left:3vw;right:3vw;display:flex;justify-content:space-between;align-items:center}.r{display:flex;gap:1vw;justify-content:center;align-items:center}.abs{position:absolute}
@keyframes up{from{opacity:0;translate:0 3vw}}@keyframes fl{50%{translate:0 -1vw}}@keyframes sl{50%{translate:4vw 0}}@keyframes sp{to{rotate:360deg}}@keyframes mq{to{translate:-50% 0}}@keyframes pop{from{opacity:0;scale:.6}}
h1,h2,p{animation:up 1s both}
@media(max-width:700px){.s{font-size:15px;padding:24px}h1,h2{font-size:36px}nav span{display:none}.r{flex-wrap:wrap}.abs{opacity:.35}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
.s{--b:#ffffff;--f:#0b0b0b;--a:#0b0b0b;background-color:var(--b)}
@keyframes d{to{stroke-dashoffset:-98}}.arm{transform-origin:72px 80px;animation:arm 3s ease-in-out infinite}@keyframes arm{50%{rotate:-14deg}}.g{background:#eee;color:#111}
```
