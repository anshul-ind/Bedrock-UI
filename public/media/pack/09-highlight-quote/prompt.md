# 09. Typography / motion
Reference file: Media_posts_by_Cedrik_Stephen___CedrikStephen____Twitter.jpg (inspiration only; names and art are original)

## Build prompt
Create a typography / motion component. Layout: Single centred quote on a 22px dot grid.
Colours: background #F4F4F4, text #141414, accent #4F8DF7. Font: DM Sans, with a system sans-serif fallback.
Motion: Three highlighters sweep at 0.6s, 1.5s, 2.4s. Entrance: 30px fade-up, 0.9s. Respect reduced motion.
Headline: clamp(34px, 6vw, 86px), line height 1.02, tracking -0.035em, unless the CSS below overrides it.
Responsive: fluid viewport sizing; at 600px and below hide nav links. Height 100vh, minimum 520px.
Use this markup and CSS exactly:

```html
<div class="s"><h2>You <mark style="--c:#FFD84D;--d:.6s">choose</mark> your response, not the weather;<br>calm comes from <mark style="--c:#FF9F45;--d:1.5s">meeting</mark> each day <mark style="--c:#4F8DF7;--d:2.4s">openly.</mark></h2></div>
```
```css
@import url('https://fonts.googleapis.com/css2?family=DM+Sans&display=swap');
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
.s{--bg:#F4F4F4;--fg:#141414;--ac:#4F8DF7;--f:'DM Sans'}
.s{display:grid;place-items:center;background-image:radial-gradient(#ccc 2px,#0000 3px);background-size:22px 22px}h2{font-size:clamp(26px,4.4vw,64px);font-weight:500;line-height:1.3;padding:5vw;animation:up 1s both}mark{color:inherit;background:linear-gradient(var(--c),var(--c)) no-repeat 0/0 100%;animation:hl .6s var(--d) forwards}@keyframes hl{to{background-size:100% 100%}}@media(prefers-reduced-motion:reduce){mark{background:var(--c)}}
```
