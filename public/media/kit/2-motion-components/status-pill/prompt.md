# status-pill
Reference: 658.mp4 (layout inspiration; original names and art)

Build a responsive motion component. Pill cycles four states, 2s each, with a small overshoot.
Background: #ffffff. Text: #222. Accent: #222. Font: Inter or system sans-serif (serif where set). Mobile breakpoint: 700px. Respect reduced motion.
Use exactly this code:

```html
<main class="s"><div class="p"><span style="--i:0;background:#eadffd;color:#4b23a0">☺ To do</span><span style="--i:1;background:#dde8fd;color:#1e429f">◔ In review</span><span style="--i:2;background:#fbdce6;color:#a11d55">♥ Shipped</span><span style="--i:3;background:#fcedb8;color:#73560a">❚❚ Paused</span></div></main>
```
```css
*{box-sizing:border-box;margin:0;padding:0}.s{position:relative;overflow:hidden;min-height:100vh;background:var(--b);color:var(--f);font:1.1vw/1.5 Inter,system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2vw;text-align:center;padding:4vw}
h1,h2{font-size:4.6vw;line-height:1.05;letter-spacing:-.035em;font-weight:600}button,.btn{border:0;border-radius:.6vw;padding:.9vw 1.6vw;font:inherit;background:var(--a);color:var(--b);cursor:pointer}
nav{position:absolute;top:2vw;left:3vw;right:3vw;display:flex;justify-content:space-between;align-items:center}.r{display:flex;gap:1vw;justify-content:center;align-items:center}.abs{position:absolute}
@keyframes up{from{opacity:0;translate:0 3vw}}@keyframes fl{50%{translate:0 -1vw}}@keyframes sl{50%{translate:4vw 0}}@keyframes sp{to{rotate:360deg}}@keyframes mq{to{translate:-50% 0}}@keyframes pop{from{opacity:0;scale:.6}}
h1,h2,p{animation:up 1s both}
@media(max-width:700px){.s{font-size:15px;padding:24px}h1,h2{font-size:36px}nav span{display:none}.r{flex-wrap:wrap}.abs{opacity:.35}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
.s{--b:#ffffff;--f:#222;--a:#222;background-color:var(--b)}
.p{position:relative;width:24vw;height:6vw}.p span{position:absolute;inset:0;margin:auto;width:max-content;padding:1vw 2vw;border-radius:1.2vw;font-size:2.6vw;opacity:0;animation:c 8s calc(var(--i)*2s) infinite}@keyframes c{0%{opacity:0;scale:.7}4%{opacity:1;scale:1.08}8%,23%{opacity:1;scale:1}26%{opacity:0;scale:.9}}
```
