# connect-strip
Reference: download__5_.jpg (layout inspiration; original names and art)

Build a responsive section component. Curved row of five photo slots and email signup.
Background: #fff. Text: #000. Accent: #000. Font: Inter or system sans-serif (serif where set). Mobile breakpoint: 700px. Respect reduced motion.
Use exactly this code:

```html
<main class="s"><b>Join the community</b><h2>Let’s connect</h2><div class="r t"><i style="--h:10;height:18vw"></i><i style="--h:70;height:16vw"></i><i style="--h:130;height:15vw"></i><i style="--h:190;height:16vw"></i><i style="--h:250;height:18vw"></i></div><div class="r"><input placeholder="Email"><button>Submit</button></div></main>
```
```css
*{box-sizing:border-box;margin:0;padding:0}.s{position:relative;overflow:hidden;min-height:100vh;background:var(--b);color:var(--f);font:1.1vw/1.5 Inter,system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2vw;text-align:center;padding:4vw}
h1,h2{font-size:4.6vw;line-height:1.05;letter-spacing:-.035em;font-weight:600}button,.btn{border:0;border-radius:.6vw;padding:.9vw 1.6vw;font:inherit;background:var(--a);color:var(--b);cursor:pointer}
nav{position:absolute;top:2vw;left:3vw;right:3vw;display:flex;justify-content:space-between;align-items:center}.r{display:flex;gap:1vw;justify-content:center;align-items:center}.abs{position:absolute}
@keyframes up{from{opacity:0;translate:0 3vw}}@keyframes fl{50%{translate:0 -1vw}}@keyframes sl{50%{translate:4vw 0}}@keyframes sp{to{rotate:360deg}}@keyframes mq{to{translate:-50% 0}}@keyframes pop{from{opacity:0;scale:.6}}
h1,h2,p{animation:up 1s both}
@media(max-width:700px){.s{font-size:15px;padding:24px}h1,h2{font-size:36px}nav span{display:none}.r{flex-wrap:wrap}.abs{opacity:.35}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
.s{--b:#fff;--f:#000;--a:#000;background-color:var(--b)}
.t i{width:17vw;background:linear-gradient(hsl(var(--h) 40% 75%),hsl(var(--h) 45% 28%));border-radius:.5vw}input{padding:.9vw;width:16vw;font:inherit}
```
