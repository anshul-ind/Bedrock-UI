# 15. Image gallery
Reference file: Loop__Infinite_Motion_Flow___Aesthetic_Gallery.jpg (inspiration only; names and art are original)

## Build prompt
Create a image gallery component. Layout: Centred serif headline; staggered tiles along the bottom.
Colours: background #141112, text #F5F3EF, accent #F5F3EF. Font: Playfair Display, with a system sans-serif fallback.
Motion: Seamless 22s loop; pauses on hover. Entrance: 30px fade-up, 0.9s. Respect reduced motion.
Headline: clamp(34px, 6vw, 86px), line height 1.02, tracking -0.035em, unless the CSS below overrides it.
Responsive: fluid viewport sizing; at 600px and below hide nav links. Height 100vh, minimum 520px.
Use this markup and CSS exactly:

```html
<div class="s"><h1>Keeping every<br><em>passing moment</em></h1><p>A looping record of small scenes.</p><button>View gallery</button><div class="tr"><i style="height:14vh;--h:0"></i><i style="height:20vh;--h:44"></i><i style="height:28vh;--h:88"></i><i style="height:34vh;--h:132"></i><i style="height:38vh;--h:176"></i><i style="height:30vh;--h:220"></i><i style="height:24vh;--h:264"></i><i style="height:18vh;--h:308"></i><i style="height:14vh;--h:0"></i><i style="height:20vh;--h:44"></i><i style="height:28vh;--h:88"></i><i style="height:34vh;--h:132"></i><i style="height:38vh;--h:176"></i><i style="height:30vh;--h:220"></i><i style="height:24vh;--h:264"></i><i style="height:18vh;--h:308"></i></div></div>
```
```css
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display&display=swap');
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
.s{--bg:#141112;--fg:#F5F3EF;--ac:#F5F3EF;--f:'Playfair Display'}
.tr{position:absolute;bottom:0;left:0;display:flex;align-items:flex-end;width:max-content;animation:m 22s linear infinite}.tr i{width:14vw;min-width:90px;background:radial-gradient(circle at 60% 40%,hsl(var(--h) 40% 65%),hsl(var(--h) 25% 15%) 70%)}@keyframes m{to{translate:-50% 0}}.tr:hover{animation-play-state:paused}
```
