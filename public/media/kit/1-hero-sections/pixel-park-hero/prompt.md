# pixel-park-hero
Reference: hero-desktop.webp (layout inspiration; original names and art)

Build a responsive hero component. Pixel-style park, copy left, laptop right; tasks pop in 0.6s apart.
Background: #2496e8. Text: #fff. Accent: #fff. Font: Inter or system sans-serif (serif where set). Mobile breakpoint: 700px. Respect reduced motion.
Use exactly this code:

```html
<main class="s"><nav><b>Sidekick</b><span>Product&emsp;Pricing&emsp;Docs</span><button>Start a company</button></nav><div class="abs c"><i style="--i:0"></i><i style="--i:1"></i><i style="--i:2"></i></div><div class="abs hill"></div><div class="copy"><h1>Run your whole company with one helper</h1><p>Plan it, then hand off building, selling and support to agents.</p><div class="r"><button>Get started</button><button class="g">See how it works</button></div></div><div class="abs lap"><div></div></div><div class="abs task" style="--i:0">✓ Campaign sent</div><div class="abs task" style="--i:1">✓ Page published</div><div class="abs task" style="--i:2">✓ Bug fixed</div></main>
```
```css
*{box-sizing:border-box;margin:0;padding:0}.s{position:relative;overflow:hidden;min-height:100vh;background:var(--b);color:var(--f);font:1.1vw/1.5 Inter,system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2vw;text-align:center;padding:4vw}
h1,h2{font-size:4.6vw;line-height:1.05;letter-spacing:-.035em;font-weight:600}button,.btn{border:0;border-radius:.6vw;padding:.9vw 1.6vw;font:inherit;background:var(--a);color:var(--b);cursor:pointer}
nav{position:absolute;top:2vw;left:3vw;right:3vw;display:flex;justify-content:space-between;align-items:center}.r{display:flex;gap:1vw;justify-content:center;align-items:center}.abs{position:absolute}
@keyframes up{from{opacity:0;translate:0 3vw}}@keyframes fl{50%{translate:0 -1vw}}@keyframes sl{50%{translate:4vw 0}}@keyframes sp{to{rotate:360deg}}@keyframes mq{to{translate:-50% 0}}@keyframes pop{from{opacity:0;scale:.6}}
h1,h2,p{animation:up 1s both}
@media(max-width:700px){.s{font-size:15px;padding:24px}h1,h2{font-size:36px}nav span{display:none}.r{flex-wrap:wrap}.abs{opacity:.35}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
.s{--b:#2496e8;--f:#fff;--a:#fff;background-color:var(--b)}
.copy{position:absolute;left:6vw;top:9vw;width:38vw;text-align:left;display:grid;gap:1.4vw}.copy .r{justify-content:start}.g{background:#fff3;color:#fff}.c i{position:absolute;left:calc(var(--i)*32vw - 40vw);top:calc(var(--i)*3vw - 22vw);width:18vw;height:5vw;background:#fff;box-shadow:4vw -3vw #fff,9vw 0 #fff;animation:sl 6s infinite}.c{top:30vw;left:45vw}.hill{left:-10%;right:-10%;bottom:-12vw;height:30vw;border-radius:50% 50% 0 0;background:repeating-conic-gradient(#3f8d35 0 25%,#4c9d3b 0 50%) 0 0/1vw 1vw}.lap{right:14vw;bottom:8vw;width:20vw;height:13vw;border:.7vw solid #333;background:#8fd0ff}.lap div{position:absolute;top:100%;left:-4vw;right:-2vw;height:2vw;background:#999}.task{right:12vw;top:calc(17vw + var(--i)*3.6vw);background:#174d32;padding:.6vw 1.4vw;animation:pop .5s calc(1s + var(--i)*.6s) both,fl 4s infinite}
```
