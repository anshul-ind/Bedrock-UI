# agent-flow-hero
Reference: hero-desktop__1_.webp (layout inspiration; original names and art)

Build a responsive hero component. Workflow line across top, agent steps in sequence, big headline bottom left.
Background: #eeeee2. Text: #222222. Accent: #3150ff. Font: Inter or system sans-serif (serif where set). Mobile breakpoint: 700px. Respect reduced motion.
Use exactly this code:

```html
<main class="s"><nav><b>relay</b><span>Product&emsp;Pricing&emsp;Docs</span><button>Request a demo</button></nav><div class="abs line"></div><div class="abs card p">Find the leaks in our repeat purchases and fix them.</div><div class="abs steps"><div style="--i:0">✓ Review campaigns</div><div style="--i:1">✓ Write brief</div><div style="--i:2">✓ Set guardrails</div><div style="--i:3">✓ Get approval</div><div style="--i:4">✓ Send</div></div><div class="abs trip"><b>Discover the Alps</b><br>Book now</div><div class="copy"><h1>The marketer,<br>multiplied</h1><p>Agents run the work and personalise every message.</p><button>Request a demo</button></div></main>
```
```css
*{box-sizing:border-box;margin:0;padding:0}.s{position:relative;overflow:hidden;min-height:100vh;background:var(--b);color:var(--f);font:1.1vw/1.5 Inter,system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2vw;text-align:center;padding:4vw}
h1,h2{font-size:4.6vw;line-height:1.05;letter-spacing:-.035em;font-weight:600}button,.btn{border:0;border-radius:.6vw;padding:.9vw 1.6vw;font:inherit;background:var(--a);color:var(--b);cursor:pointer}
nav{position:absolute;top:2vw;left:3vw;right:3vw;display:flex;justify-content:space-between;align-items:center}.r{display:flex;gap:1vw;justify-content:center;align-items:center}.abs{position:absolute}
@keyframes up{from{opacity:0;translate:0 3vw}}@keyframes fl{50%{translate:0 -1vw}}@keyframes sl{50%{translate:4vw 0}}@keyframes sp{to{rotate:360deg}}@keyframes mq{to{translate:-50% 0}}@keyframes pop{from{opacity:0;scale:.6}}
h1,h2,p{animation:up 1s both}
@media(max-width:700px){.s{font-size:15px;padding:24px}h1,h2{font-size:36px}nav span{display:none}.r{flex-wrap:wrap}.abs{opacity:.35}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
.s{--b:#eeeee2;--f:#222222;--a:#3150ff;background-color:var(--b)}
.line{top:10vw;left:0;height:.15vw;background:var(--a);width:100%;animation:g 2s both}@keyframes g{from{width:0}}.card{left:3vw;top:12vw;width:16vw;background:#fff;padding:1.2vw;box-shadow:0 2vw 3vw #0003;animation:pop .7s .3s both}.steps{left:40vw;top:12vw;text-align:left}.steps div{border:1px solid #999;border-radius:2vw;padding:.2vw 1vw;margin:.5vw;animation:up .5s calc(.8s + var(--i)*.5s) both}.trip{right:4vw;top:12vw;width:19vw;height:23vw;padding:16vw 1vw 0;border-radius:1vw;color:#fff;background:linear-gradient(160deg,#59b4c4,#a4502c 45%,#1d1216);animation:pop .8s 2s both,fl 4s 3s infinite}.copy{position:absolute;left:3vw;bottom:4vw;text-align:left}.copy h1{font-size:7vw}.copy p{margin:1.5vw 0}
```
