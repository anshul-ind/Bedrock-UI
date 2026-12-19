# tri-link-logo
Reference: aonis.webp (layout inspiration; original names and art)

Build a responsive section component. Centred logo lockup: invented mark and name.
Background: #ebecd9. Text: #2f6b1f. Accent: #2f6b1f. Font: Inter or system sans-serif (serif where set). Mobile breakpoint: 700px. Respect reduced motion.
Use exactly this code:

```html
<main class="s"><div class="r lg"><svg viewBox="-50 -50 100 100" fill="currentColor"><g transform="rotate(0)" fill="#e2297b"><circle cx="-20" cy="-26" r="11"/><circle cx="20" cy="-26" r="11"/><path d="M-20-30h40v8h-40z"/></g><g transform="rotate(120)" fill="#6f9d16"><circle cx="-20" cy="-26" r="11"/><circle cx="20" cy="-26" r="11"/><path d="M-20-30h40v8h-40z"/></g><g transform="rotate(240)" fill="#127a8a"><circle cx="-20" cy="-26" r="11"/><circle cx="20" cy="-26" r="11"/><path d="M-20-30h40v8h-40z"/></g></svg><h2></h2></div></main>
```
```css
*{box-sizing:border-box;margin:0;padding:0}.s{position:relative;overflow:hidden;min-height:100vh;background:var(--b);color:var(--f);font:1.1vw/1.5 Inter,system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2vw;text-align:center;padding:4vw}
h1,h2{font-size:4.6vw;line-height:1.05;letter-spacing:-.035em;font-weight:600}button,.btn{border:0;border-radius:.6vw;padding:.9vw 1.6vw;font:inherit;background:var(--a);color:var(--b);cursor:pointer}
nav{position:absolute;top:2vw;left:3vw;right:3vw;display:flex;justify-content:space-between;align-items:center}.r{display:flex;gap:1vw;justify-content:center;align-items:center}.abs{position:absolute}
@keyframes up{from{opacity:0;translate:0 3vw}}@keyframes fl{50%{translate:0 -1vw}}@keyframes sl{50%{translate:4vw 0}}@keyframes sp{to{rotate:360deg}}@keyframes mq{to{translate:-50% 0}}@keyframes pop{from{opacity:0;scale:.6}}
h1,h2,p{animation:up 1s both}
@media(max-width:700px){.s{font-size:15px;padding:24px}h1,h2{font-size:36px}nav span{display:none}.r{flex-wrap:wrap}.abs{opacity:.35}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
.s{--b:#ebecd9;--f:#2f6b1f;--a:#2f6b1f;background-color:var(--b)}
.lg svg{width:7vw;height:7vw}.lg svg{width:22vw;height:22vw}
```
