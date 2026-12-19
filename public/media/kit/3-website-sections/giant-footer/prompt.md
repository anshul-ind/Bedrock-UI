# giant-footer
Reference: footer-desktop.webp (layout inspiration; original names and art)

Build a responsive section component. Edge-to-edge wordmark over link columns.
Background: #3150ff. Text: #eeeee2. Accent: #eeeee2. Font: Inter or system sans-serif (serif where set). Mobile breakpoint: 700px. Respect reduced motion.
Use exactly this code:

```html
<main class="s"><div class="w">relay</div><div class="r f"><span>© 2026 Relay</span><span>Company<br>About</span><span>Product<br>Docs</span><span>Resources<br>Blog</span></div></main>
```
```css
*{box-sizing:border-box;margin:0;padding:0}.s{position:relative;overflow:hidden;min-height:100vh;background:var(--b);color:var(--f);font:1.1vw/1.5 Inter,system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2vw;text-align:center;padding:4vw}
h1,h2{font-size:4.6vw;line-height:1.05;letter-spacing:-.035em;font-weight:600}button,.btn{border:0;border-radius:.6vw;padding:.9vw 1.6vw;font:inherit;background:var(--a);color:var(--b);cursor:pointer}
nav{position:absolute;top:2vw;left:3vw;right:3vw;display:flex;justify-content:space-between;align-items:center}.r{display:flex;gap:1vw;justify-content:center;align-items:center}.abs{position:absolute}
@keyframes up{from{opacity:0;translate:0 3vw}}@keyframes fl{50%{translate:0 -1vw}}@keyframes sl{50%{translate:4vw 0}}@keyframes sp{to{rotate:360deg}}@keyframes mq{to{translate:-50% 0}}@keyframes pop{from{opacity:0;scale:.6}}
h1,h2,p{animation:up 1s both}
@media(max-width:700px){.s{font-size:15px;padding:24px}h1,h2{font-size:36px}nav span{display:none}.r{flex-wrap:wrap}.abs{opacity:.35}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
.s{--b:#3150ff;--f:#eeeee2;--a:#eeeee2;background-color:var(--b)}
.w{font-size:35vw;line-height:.9;letter-spacing:-.07em}.f{width:100%;justify-content:space-between;text-align:left}
```
