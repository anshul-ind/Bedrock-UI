# 11. SVG background
Reference file: NewOffset___Framer_Agency_for_Design__Build_and_SEO.jpg (inspiration only; names and art are original)

## Build prompt
Create a svg background component. Layout: Full-bleed blue dot screen with two cloud layers.
Colours: background #FFFFFF, text #2F6BD8, accent #2F6BD8. Font: Inter, with a system sans-serif fallback.
Motion: Parallax drift 14s and 9s. Entrance: 30px fade-up, 0.9s. Respect reduced motion.
Headline: clamp(34px, 6vw, 86px), line height 1.02, tracking -0.035em, unless the CSS below overrides it.
Responsive: fluid viewport sizing; at 600px and below hide nav links. Height 100vh, minimum 520px.
Use this markup and CSS exactly:

```html
<div class="s"><svg class="art" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice"><defs><pattern id="h" width="1.6" height="1.6" patternUnits="userSpaceOnUse"><circle cx=".8" cy=".8" r=".55" fill="#2F6BD8"/></pattern></defs><rect width="160" height="90" fill="url(#h)"/><g class="c" style="animation-duration:14s" fill="#fff"><circle cx="-2" cy="49" r="9" opacity="1"/><circle cx="13" cy="45" r="13" opacity="1"/><circle cx="30" cy="51" r="6" opacity="1"/><circle cx="41" cy="52" r="11" opacity="1"/><circle cx="57" cy="43" r="7" opacity="1"/><circle cx="66" cy="54" r="9" opacity="1"/><circle cx="80" cy="44" r="12" opacity="1"/><circle cx="96" cy="47" r="7" opacity="1"/><circle cx="105" cy="49" r="12" opacity="1"/><circle cx="113" cy="53" r="8" opacity="1"/><circle cx="127" cy="44" r="6" opacity="1"/><circle cx="140" cy="51" r="13" opacity="1"/><circle cx="161" cy="44" r="13" opacity="1"/><circle cx="174" cy="47" r="8" opacity="1"/></g><g class="c" style="animation-duration:9s" fill="#fff"><circle cx="3" cy="77" r="8" opacity="0.65"/><circle cx="8" cy="69" r="7" opacity="0.65"/><circle cx="29" cy="80" r="8" opacity="0.65"/><circle cx="40" cy="72" r="9" opacity="0.65"/><circle cx="47" cy="73" r="9" opacity="0.65"/><circle cx="64" cy="77" r="9" opacity="0.65"/><circle cx="82" cy="74" r="10" opacity="0.65"/><circle cx="94" cy="75" r="8" opacity="0.65"/><circle cx="99" cy="80" r="11" opacity="0.65"/><circle cx="119" cy="79" r="12" opacity="0.65"/><circle cx="133" cy="71" r="8" opacity="0.65"/><circle cx="146" cy="77" r="6" opacity="0.65"/><circle cx="158" cy="81" r="8" opacity="0.65"/><circle cx="173" cy="69" r="8" opacity="0.65"/></g></svg></div>
```
```css
@import url('https://fonts.googleapis.com/css2?family=Inter&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
.s{position:relative;overflow:hidden;width:100%;height:100vh;min-height:520px;background:var(--bg);color:var(--fg);font-family:var(--f),system-ui,sans-serif;text-align:center}
.art{position:absolute;inset:0;width:100%;height:100%}
nav{position:absolute;inset:0 0 auto;display:flex;justify-content:space-between;padding:3vh 4vw;font-size:14px;z-index:3}
h1{position:relative;font-size:clamp(34px,6vw,86px);line-height:1.02;letter-spacing:-.035em;padding:15vh 5vw 0;z-index:2}
p{position:relative;max-width:46ch;margin:2vh auto;padding:0 20px;line-height:1.5;z-index:2}
button{position:relative;z-index:2;border:0;border-radius:99px;padding:13px 26px;background:var(--ac);color:var(--bg);font:600 14px var(--f),sans-serif;cursor:pointer}
button:focus-visible{outline:3px solid var(--ac);outline-offset:4px}
@keyframes up{from{opacity:0;transform:translateY(30px)}}
@keyframes bob{50%{translate:0 -14px}}
@keyframes drift{50%{translate:5% 0}}
@keyframes pop{from{opacity:0;scale:0}}
h1,p,button{animation:up .9s both}p{animation-delay:.25s}button{animation-delay:.45s}
@media(max-width:600px){nav span{display:none}h1{padding-top:18vh}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
.s{--bg:#FFFFFF;--fg:#2F6BD8;--ac:#2F6BD8;--f:'Inter'}
.c{animation:drift ease-in-out infinite}
```
