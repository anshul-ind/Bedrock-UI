# curved-gallery-hero
Reference: hero-desktop__2_.webp (layout inspiration; original names and art)

Build a responsive hero component. Serif headline, concave strip of tiles looping in 16s, dark prompt box.
Background: #e4e4e4. Text: #151515. Accent: #f05023. Font: Inter or system sans-serif (serif where set). Mobile breakpoint: 700px. Respect reduced motion.
Use exactly this code:

```html
<main class="s"><nav><b>Loomen</b><span>Product&emsp;Pricing&emsp;Docs</span><button>Start free</button></nav><h1>One studio.<br>Every creative result.</h1><div class="abs track"><i style="--h:0;height:30vw"></i><i style="--h:31;height:22vw"></i><i style="--h:62;height:17vw"></i><i style="--h:93;height:12vw"></i><i style="--h:124;height:8vw"></i><i style="--h:155;height:6vw"></i><i style="--h:186;height:6vw"></i><i style="--h:217;height:8vw"></i><i style="--h:248;height:12vw"></i><i style="--h:279;height:17vw"></i><i style="--h:310;height:22vw"></i><i style="--h:341;height:30vw"></i><i style="--h:0;height:30vw"></i><i style="--h:31;height:22vw"></i><i style="--h:62;height:17vw"></i><i style="--h:93;height:12vw"></i><i style="--h:124;height:8vw"></i><i style="--h:155;height:6vw"></i><i style="--h:186;height:6vw"></i><i style="--h:217;height:8vw"></i><i style="--h:248;height:12vw"></i><i style="--h:279;height:17vw"></i><i style="--h:310;height:22vw"></i><i style="--h:341;height:30vw"></i></div><div class="gap"></div><p>You direct. The agents do the making.</p><div class="box">Design a product launch ↗</div></main>
```
```css
*{box-sizing:border-box;margin:0;padding:0}.s{position:relative;overflow:hidden;min-height:100vh;background:var(--b);color:var(--f);font:1.1vw/1.5 Inter,system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2vw;text-align:center;padding:4vw}
h1,h2{font-size:4.6vw;line-height:1.05;letter-spacing:-.035em;font-weight:600}button,.btn{border:0;border-radius:.6vw;padding:.9vw 1.6vw;font:inherit;background:var(--a);color:var(--b);cursor:pointer}
nav{position:absolute;top:2vw;left:3vw;right:3vw;display:flex;justify-content:space-between;align-items:center}.r{display:flex;gap:1vw;justify-content:center;align-items:center}.abs{position:absolute}
@keyframes up{from{opacity:0;translate:0 3vw}}@keyframes fl{50%{translate:0 -1vw}}@keyframes sl{50%{translate:4vw 0}}@keyframes sp{to{rotate:360deg}}@keyframes mq{to{translate:-50% 0}}@keyframes pop{from{opacity:0;scale:.6}}
h1,h2,p{animation:up 1s both}
@media(max-width:700px){.s{font-size:15px;padding:24px}h1,h2{font-size:36px}nav span{display:none}.r{flex-wrap:wrap}.abs{opacity:.35}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
.s{--b:#e4e4e4;--f:#151515;--a:#f05023;background-color:var(--b)}
h1{font-family:serif;font-weight:400}.gap{height:14vw}.track{left:0;top:calc(50% - 15vw);height:30vw;display:flex;align-items:center;width:max-content;animation:mq 16s linear infinite}.track i{width:10vw;background:linear-gradient(130deg,hsl(var(--h) 70% 60%),hsl(calc(var(--h) + 80) 60% 22%));margin-right:.2vw}.box{background:#1d1d1d;color:#ddd;padding:1.2vw 4vw;border-radius:1vw;animation:fl 3s infinite}
```
