# faq
Reference: faq-desktop.webp (layout inspiration; original names and art)

Build a responsive section component. Two columns: heading left, expandable answers right.
Background: #000. Text: #fff. Accent: #fff. Font: Inter or system sans-serif (serif where set). Mobile breakpoint: 700px. Respect reduced motion.
Use exactly this code:

```html
<main class="s"><div class="g"><h2>Good questions,<br>answered.</h2><div><details open><summary>What is free?</summary><p>Designing is free. HD export needs a paid plan.</p></details><details open><summary>Can I use my work commercially?</summary><p>Yes, in your own and client projects.</p></details><details open><summary>Where do my files go?</summary><p>They stay in your browser until you save.</p></details><details open><summary>Which formats can I export?</summary><p>PNG, MP4 and WebM.</p></details><details open><summary>Do I need to install anything?</summary><p>No. It runs in the browser.</p></details><details open><summary>Can I cancel?</summary><p>Any time, from your account.</p></details></div></div></main>
```
```css
*{box-sizing:border-box;margin:0;padding:0}.s{position:relative;overflow:hidden;min-height:100vh;background:var(--b);color:var(--f);font:1.1vw/1.5 Inter,system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2vw;text-align:center;padding:4vw}
h1,h2{font-size:4.6vw;line-height:1.05;letter-spacing:-.035em;font-weight:600}button,.btn{border:0;border-radius:.6vw;padding:.9vw 1.6vw;font:inherit;background:var(--a);color:var(--b);cursor:pointer}
nav{position:absolute;top:2vw;left:3vw;right:3vw;display:flex;justify-content:space-between;align-items:center}.r{display:flex;gap:1vw;justify-content:center;align-items:center}.abs{position:absolute}
@keyframes up{from{opacity:0;translate:0 3vw}}@keyframes fl{50%{translate:0 -1vw}}@keyframes sl{50%{translate:4vw 0}}@keyframes sp{to{rotate:360deg}}@keyframes mq{to{translate:-50% 0}}@keyframes pop{from{opacity:0;scale:.6}}
h1,h2,p{animation:up 1s both}
@media(max-width:700px){.s{font-size:15px;padding:24px}h1,h2{font-size:36px}nav span{display:none}.r{flex-wrap:wrap}.abs{opacity:.35}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
.s{--b:#000;--f:#fff;--a:#fff;background-color:var(--b)}
.g{display:grid;grid-template-columns:1fr 2fr;gap:5vw;text-align:left;width:88%}h2{font-size:3vw}details{border-bottom:1px solid #222;padding:1.3vw 0}p{color:#999}@media(max-width:700px){.g{grid-template-columns:1fr}}
```
