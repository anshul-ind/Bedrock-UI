# voice-prompt
Reference: 648.mp4 (layout inspiration; original names and art)

Build a responsive motion component. Tilting dark input; status cycles every 2s; rainbow dot waveform.
Background: #090909. Text: #999. Accent: #eee. Font: Inter or system sans-serif (serif where set). Mobile breakpoint: 700px. Respect reduced motion.
Use exactly this code:

```html
<main class="s"><div class="box"><div class="w"><span>Ask me anything…</span><span>Listening…</span><span>Thinking…</span></div><div class="r"><b>＋</b><b style="margin-left:auto">◉</b><b>✕</b></div><div class="dots"></div></div></main>
```
```css
*{box-sizing:border-box;margin:0;padding:0}.s{position:relative;overflow:hidden;min-height:100vh;background:var(--b);color:var(--f);font:1.1vw/1.5 Inter,system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2vw;text-align:center;padding:4vw}
h1,h2{font-size:4.6vw;line-height:1.05;letter-spacing:-.035em;font-weight:600}button,.btn{border:0;border-radius:.6vw;padding:.9vw 1.6vw;font:inherit;background:var(--a);color:var(--b);cursor:pointer}
nav{position:absolute;top:2vw;left:3vw;right:3vw;display:flex;justify-content:space-between;align-items:center}.r{display:flex;gap:1vw;justify-content:center;align-items:center}.abs{position:absolute}
@keyframes up{from{opacity:0;translate:0 3vw}}@keyframes fl{50%{translate:0 -1vw}}@keyframes sl{50%{translate:4vw 0}}@keyframes sp{to{rotate:360deg}}@keyframes mq{to{translate:-50% 0}}@keyframes pop{from{opacity:0;scale:.6}}
h1,h2,p{animation:up 1s both}
@media(max-width:700px){.s{font-size:15px;padding:24px}h1,h2{font-size:36px}nav span{display:none}.r{flex-wrap:wrap}.abs{opacity:.35}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
.s{--b:#090909;--f:#999;--a:#eee;background-color:var(--b)}
.box{width:44vw;height:17vw;background:#202020;border-radius:2vw;padding:2vw;position:relative;overflow:hidden;text-align:left;animation:tilt 6s infinite}@keyframes tilt{30%{transform:perspective(60vw) rotateY(12deg)}65%{transform:perspective(60vw) rotateY(-8deg)}}.w{height:7vw;font-size:2vw;position:relative}.w span{position:absolute;opacity:0;animation:w 6s infinite}.w span:nth-child(2){animation-delay:2s}.w span:nth-child(3){animation-delay:4s}@keyframes w{3%,30%{opacity:1}34%{opacity:0}}.r b{background:#333;border-radius:50%;width:3.6vw;line-height:3.6vw;text-align:center}.dots{position:absolute;bottom:0;left:0;right:0;height:3vw;background:linear-gradient(90deg,#f0a,#fa0,#0fc,#08f,#f0a) 0 0/50% 100%;mask:radial-gradient(#000 45%,#0000 50%) 0 0/.5vw .5vw;animation:wave 2s linear infinite}@keyframes wave{50%{height:1vw}to{background-position:100% 0}}
```
