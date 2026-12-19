# 13. Community landing page
Reference file: Revamped__Join_Page_2_0.jpg (inspiration only; names and art are original)

## Build prompt
Create a community landing page component. Layout: Three concentric rings of 28 avatars above headline and button.
Colours: background #FDFDFD, text #151515, accent #1A1A1A. Font: DM Sans, with a system sans-serif fallback.
Motion: Avatars pop outward one by one, then breathe. Entrance: 30px fade-up, 0.9s. Respect reduced motion.
Headline: clamp(34px, 6vw, 86px), line height 1.02, tracking -0.035em, unless the CSS below overrides it.
Responsive: fluid viewport sizing; at 600px and below hide nav links. Height 100vh, minimum 520px.
Use this markup and CSS exactly:

```html
<div class="s"><div class="o"><i style="--a:0deg;--r:17;--i:0;--h:0">A</i><i style="--a:30deg;--r:17;--i:1;--h:47">B</i><i style="--a:60deg;--r:17;--i:2;--h:94">C</i><i style="--a:90deg;--r:17;--i:3;--h:141">D</i><i style="--a:120deg;--r:17;--i:4;--h:188">E</i><i style="--a:150deg;--r:17;--i:5;--h:235">F</i><i style="--a:180deg;--r:17;--i:6;--h:282">G</i><i style="--a:210deg;--r:17;--i:7;--h:329">H</i><i style="--a:240deg;--r:17;--i:8;--h:376">I</i><i style="--a:270deg;--r:17;--i:9;--h:423">J</i><i style="--a:300deg;--r:17;--i:10;--h:470">K</i><i style="--a:330deg;--r:17;--i:11;--h:517">L</i><i style="--a:432deg;--r:11;--i:12;--h:564">M</i><i style="--a:468deg;--r:11;--i:13;--h:611">N</i><i style="--a:504deg;--r:11;--i:14;--h:658">O</i><i style="--a:540deg;--r:11;--i:15;--h:705">P</i><i style="--a:576deg;--r:11;--i:16;--h:752">Q</i><i style="--a:612deg;--r:11;--i:17;--h:799">R</i><i style="--a:648deg;--r:11;--i:18;--h:846">S</i><i style="--a:684deg;--r:11;--i:19;--h:893">T</i><i style="--a:720deg;--r:11;--i:20;--h:940">U</i><i style="--a:756deg;--r:11;--i:21;--h:987">V</i><i style="--a:1320deg;--r:5;--i:22;--h:1034">W</i><i style="--a:1380deg;--r:5;--i:23;--h:1081">X</i><i style="--a:1440deg;--r:5;--i:24;--h:1128">Y</i><i style="--a:1500deg;--r:5;--i:25;--h:1175">Z</i><i style="--a:1560deg;--r:5;--i:26;--h:1222">A</i><i style="--a:1620deg;--r:5;--i:27;--h:1269">B</i></div><h1>Join our community of learners</h1><p>Study for free with people who are curious too.</p><button>Join now</button></div>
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
.s{--bg:#FDFDFD;--fg:#151515;--ac:#1A1A1A;--f:'DM Sans'}
.o{position:relative;height:44vh;margin-top:3vh}.o i{position:absolute;left:50%;top:50%;width:6vh;height:6vh;margin:-3vh;display:grid;place-items:center;border-radius:50%;background:hsl(var(--h) 60% 72%);font-style:normal;transform:rotate(var(--a)) translate(calc(var(--r)*1vh)) rotate(calc(-1*var(--a)));animation:pop .5s calc(var(--i)*.05s) both,bob 3s calc(var(--i)*.1s) infinite}h1{padding-top:2vh;font-size:clamp(28px,4vw,54px)}
```
