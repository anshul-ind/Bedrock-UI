# signup-footer
Reference: footer-desktop__1_.webp (layout inspiration; original names and art)

Build a responsive section component. Huge faded wordmark tucked behind a signup and links panel.
Background: #1a1816. Text: #ddd. Accent: #eee. Font: Inter or system sans-serif (serif where set). Mobile breakpoint: 700px. Respect reduced motion.
Use exactly this code:

```html
<main class="s"><div class="w">Loomen</div><div class="panel"><div><h3>Don’t miss out</h3><input placeholder="Enter your email"> <button>→</button></div><span>Product<br>Web app<br>Pricing</span><span>Company<br>About<br>Careers</span><span>Community<br>Discord<br>LinkedIn</span></div></main>
```
```css
*{box-sizing:border-box;margin:0;padding:0}.s{position:relative;overflow:hidden;min-height:100vh;background:var(--b);color:var(--f);font:1.1vw/1.5 Inter,system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2vw;text-align:center;padding:4vw}
h1,h2{font-size:4.6vw;line-height:1.05;letter-spacing:-.035em;font-weight:600}button,.btn{border:0;border-radius:.6vw;padding:.9vw 1.6vw;font:inherit;background:var(--a);color:var(--b);cursor:pointer}
nav{position:absolute;top:2vw;left:3vw;right:3vw;display:flex;justify-content:space-between;align-items:center}.r{display:flex;gap:1vw;justify-content:center;align-items:center}.abs{position:absolute}
@keyframes up{from{opacity:0;translate:0 3vw}}@keyframes fl{50%{translate:0 -1vw}}@keyframes sl{50%{translate:4vw 0}}@keyframes sp{to{rotate:360deg}}@keyframes mq{to{translate:-50% 0}}@keyframes pop{from{opacity:0;scale:.6}}
h1,h2,p{animation:up 1s both}
@media(max-width:700px){.s{font-size:15px;padding:24px}h1,h2{font-size:36px}nav span{display:none}.r{flex-wrap:wrap}.abs{opacity:.35}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
.s{--b:#1a1816;--f:#ddd;--a:#eee;background-color:var(--b)}
.w{font-size:20vw;line-height:.7;color:#444;margin-bottom:-4vw}.panel{position:relative;background:#2b2b2b;width:90%;padding:3vw;border-radius:.6vw;display:flex;justify-content:space-between;text-align:left;line-height:2.4}input{font:inherit;padding:.8vw}@media(max-width:700px){.panel{flex-wrap:wrap;gap:20px}}
```
