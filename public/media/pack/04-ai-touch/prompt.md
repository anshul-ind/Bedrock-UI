# 04. Futuristic AI landing page
Reference file: download__1_.jpg (inspiration only; names and art are original)

## Build prompt
Create a futuristic ai landing page component. Layout: Centred hero; two dot-matrix hand shapes reach toward a glowing star.
Colours: background #050506, text #F2F2F2, accent #A78BFA. Font: Inter, with a system sans-serif fallback.
Motion: Hands approach 4s; star rotates 8s. Entrance: 30px fade-up, 0.9s. Respect reduced motion.
Headline: clamp(34px, 6vw, 86px), line height 1.02, tracking -0.035em, unless the CSS below overrides it.
Responsive: fluid viewport sizing; at 600px and below hide nav links. Height 100vh, minimum 520px.
Use this markup and CSS exactly:

```html
<div class="s"><nav><b>lumora</b><span>Work&emsp;Studio&emsp;Contact</span></nav><h1>Where instinct meets<br>the machine</h1><p>Human judgment and precise software, working as one.</p><button>See it in action</button><svg class="art" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice"><defs><pattern id="d" width="3" height="3" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.2" fill="#fff"/></pattern></defs><path class="hl" d="M0 60L35 66L65 74L50 78L58 86L30 82L0 90Z" fill="url(#d)" opacity=".7"/><path class="hr" d="M160 66L125 66L95 70L112 76L103 82L135 84L160 90Z" fill="url(#d)" opacity=".6"/><g class="star" stroke="#A78BFA" stroke-width="4"><path d="M80 65v22M69 76h22M72 68l16 16M88 68L72 84"/></g></svg></div>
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
.s{--bg:#050506;--fg:#F2F2F2;--ac:#A78BFA;--f:'Inter'}
.s{--ac:#fff}.hl{animation:reach 4s ease-in-out infinite}.hr{animation:reach 4s ease-in-out infinite reverse}@keyframes reach{50%{translate:5px 0}}.star{transform-origin:80px 76px;animation:spin 8s linear infinite;filter:drop-shadow(0 0 5px #A78BFA)}@keyframes spin{to{rotate:360deg}}
```
