# shader.md: Cursor Designer Prompt (Dark Shader Hero)

The hero background is the ribbon shader in `ShaderBackground.astro`: one slow blurred S-curve of coral, cream, violet, and blue on near-black, plus film grain. Desktop centre is `cx = 0.30` and `gain = 1`. Mobile centre is `0.50` and gain `0.60`. Reduced motion holds `t = 4`. There is no dotted field. The headline, subtext, CTA, and video frame stay.

Copy everything under "THE PROMPT" into Cursor. Keep this file in the repo root so Cursor can reference it with `@shader.md`.

---

## THE PROMPT

You are a senior front-end engineer and UI designer with 15 years of experience shipping polished, high-performance marketing sites and design systems. You obsess over small details: spacing, type pairing, glow, motion restraint, accessibility. Build exactly what is specified below. Do not redesign, simplify, or substitute. When something is ambiguous, follow the reference values in this file instead of guessing.

### 0. Before you write any code

1. Inspect the repo. Report the framework (Next.js, Vite React, plain HTML, etc.), styling approach (Tailwind, CSS modules, plain CSS), and package manager. Match them. Do not add a new framework.
2. Find the downloaded shader files already in the repo (search for `.glsl`, `.frag`, `.vert`, `.wgsl`, `.js`/`.ts` files containing `gl_FragColor`, `ShaderMaterial`, `fragmentShader`, or shader-related folders and assets). Read them fully.
3. Summarise in 5 to 8 lines: what each shader does, its uniforms (time, resolution, mouse, colours), how it is meant to be mounted (raw WebGL, Three.js, OGL, React Three Fiber, canvas video), and any dependencies.
4. **Use the repo's downloaded shaders as the real background.** The reference GLSL at the bottom of this file is only a fallback and a behavioural spec. If the repo contains an aurora shader (grey "Noir Borealis" look: vertical curtains, glowing ridge, dark ground) and a blue orb/glow shader (a glow rising from the bottom edge), wire those in. If the repo shaders use a different library than raw WebGL, keep that library.
5. Only then write code. Show a short file plan first.

### 1. Product and goal

A dark UI library landing page. This task is **only the hero section**, built in four parts, top to bottom:

1. Floating glass navigation bar
2. Shader background (aurora on top, blue orb glow underneath the video frame)
3. Centered headline with a bold sans first line and an italic serif neon second line, plus subtext and one CTA
4. A rounded browser-style frame holding the demo video

Page theme: **dark only**. No light mode for this task.

### 2. Design tokens (use exactly)

Define as CSS variables on `:root` (or the Tailwind theme equivalent):

| Token | Value | Use |
|---|---|---|
| `--bg` | `#07080b` | page and shader base |
| `--ink` | `#f4f5f7` | primary text |
| `--mute` | `#9aa0ab` | secondary text, links |
| `--line` | `rgba(255,255,255,.1)` | 1px borders |
| `--neon` | `#7dffb2` | accent (italic line, CTA glow, focus ring) |
| `--blue` | `#3b6dff` | orb glow, frame shadow |

Set `color-scheme: dark`. Body background is `--bg`.

### 3. Typography (do not substitute fonts)

- **Sans:** Inter Tight (weights 400, 500, 700, 800)
- **Serif italic:** Instrument Serif (regular and italic)
- Load from Google Fonts (or `next/font` if the repo is Next.js) with `display=swap` and real fallbacks: `system-ui, sans-serif` and `Georgia, serif`.
- Antialiased text: `-webkit-font-smoothing: antialiased`.

| Element | Spec |
|---|---|
| Body | Inter Tight 400, 16px, line-height 1.5 |
| `h1` line 1 | Inter Tight **800**, `clamp(42px, 8vw, 96px)`, line-height `.98`, letter-spacing `-0.04em` |
| `h1` line 2 (`<em>`, block) | Instrument Serif **italic 400**, `1.08em`, line-height 1, letter-spacing `-0.02em`, colour `--neon`, `text-shadow: 0 0 36px rgba(125,255,178,.45)` |
| Subtext | `--mute`, `clamp(16px, 2vw, 19px)`, max-width 520px, centered, margin `24px auto 30px` |
| Nav links, Sign in | 15px, `--mute`, hover `--ink` (transition .2s) |
| Buttons | Inter Tight 600, 15px |

The bold-sans-over-italic-serif contrast is the signature of this page. Keep it.

### 4. Copy (use exactly)

- Logo text: `yourlib` (placeholder brand, keep it easy to change in one place)
- Nav links: Components, Backgrounds, Pricing, FAQ
- Right side: `Sign in` (text link) and `Get access →` (button)
- H1 line 1: `Interfaces with a pulse,`
- H1 line 2 (italic neon): `ready to paste.`
- Subtext: `A dark UI library of small, finished components and shader backgrounds. Copy one, drop it in, ship.`
- CTA: `Browse the library →`
- Frame URL label: `yourlib.dev`

### 5. Layout and components

**Hero wrapper:** `position: relative; overflow: hidden; padding: 0 20px 120px`. The shader canvas is `position: absolute; inset: 0; width: 100%; height: 100%; z-index: 0` and covers the whole hero including the video frame. All content sits above it at `z-index: 2`. Add a readability overlay at `z-index: 1`: `radial-gradient(120% 60% at 50% 18%, rgba(7,8,11,.55), transparent 70%)`, `pointer-events: none`.

**Navigation (floating pill):**
- `display: flex; align-items: center; justify-content: space-between; gap: 16px`
- `max-width: 880px; margin: 20px auto 0; padding: 8px 8px 8px 14px; border-radius: 999px`
- Background `rgba(14,16,22,.55)`, border `1px solid var(--line)`, `backdrop-filter: blur(14px)` (include the `-webkit-` prefix)
- Left: 26x26 logo mark (`border-radius: 8px`, `linear-gradient(135deg, #fff, #8fa8ff)`) plus the wordmark in weight 700, letter-spacing `-.01em`
- Center: links with 26px gap
- Right: Sign in plus the "Get access →" button, 18px gap
- Below 720px: hide the center links and Sign in

**Primary button (used in nav and hero):**
- `padding: 10px 18px; border-radius: 999px; background: #fff; color: #07080b; border: 1px solid rgba(255,255,255,.18)`
- Neon glow: `box-shadow: 0 0 0 4px rgba(125,255,178,.12), 0 0 28px rgba(125,255,178,.35)`
- Hover: `0 0 0 6px rgba(125,255,178,.18), 0 0 44px rgba(125,255,178,.55)`, transition .25s

**Headline block:** centered, max-width 860px, top margin `clamp(72px, 12vh, 140px)`.

**Demo video frame:**
- Outer: max-width 960px, centered, top margin `clamp(56px, 9vh, 96px)`, padding 10px, `border-radius: 22px`, background `rgba(255,255,255,.04)`, border `1px solid var(--line)`, `backdrop-filter: blur(6px)`
- Blue underglow: `box-shadow: 0 40px 120px -20px rgba(59,109,255,.45)`
- Top bar: three 10px circles (`rgba(255,255,255,.18)`), then the small URL label (12px, `--mute`)
- Screen: `aspect-ratio: 16/9; border-radius: 14px; overflow: hidden`, background `#0b0d13` with a bottom blue radial wash
- Centered white circular play button, 84px, with a dark triangle icon, hover `scale(1.07)`
- Behavior: a `VIDEO_SRC` constant (empty by default). Click Play sets the video src, hides the button, shows native controls, and plays. If `VIDEO_SRC` is empty, show a small hint under the button saying to set it. Use `playsinline` and `preload="none"`.

### 6. Shader background spec

Two layers, one canvas, one fragment shader (or the repo's own shaders composited the same way):

- **Aurora (top 40 to 60% of the hero):** grey and white only (about `vec3(.82,.88,1.)` tinted), vertical curtain streaks from FBM noise stretched on x, a soft glowing ridge line around 62% of the height that gently undulates, fading brighter-to-dim upward, completely dark below the ridge. Keep peak intensity low (about 55%) so text stays readable.
- **Orb (behind the video frame):** radial glow centered at about x 50%, y 16% (from the bottom), deep navy edge `(.02,.06,.25)` to bright blue `(.24,.48,1.)`, with a small near-white core, and a very slow pulse (about 8% amplitude).
- **Grain:** add subtle film grain (about 4.5%) to avoid banding.
- **Mode switch (dev only):** fixed bottom-center pill with Both, Aurora, Orb. Default is Both. Make it removable with one flag.
- **Performance:** cap DPR at 1.5. Pause the animation when the tab is hidden. Resize with the canvas.
- **Accessibility:** if `prefers-reduced-motion: reduce`, render one still frame (time fixed) and do not run the animation loop. Canvas has `aria-hidden="true"`.
- **Fallback:** if WebGL is unavailable, show a static CSS background: the `--bg` color plus a bottom `radial-gradient` of `--blue` at low opacity.

If the repo shaders are Three.js, OGL, or R3F: keep their setup, expose `mode` as a prop (`"aurora" | "orb" | "both"`), and make sure the final look matches the description above. If the repo shaders are separate files, composite them in the same order: aurora first, orb added on top.

### 7. Engineering rules

- Make the background a reusable component: `<ShaderBackground mode="aurora|orb|both" />`. Hero sections should not know shader internals.
- Split into components: `Nav`, `Hero`, `DemoFrame`, `ShaderBackground`.
- Keep tokens in one place (CSS variables or the Tailwind theme).
- Responsive from 360px up. No horizontal scroll. Use relative units where sensible.
- Safe areas: add `env(safe-area-inset-top/bottom)` where content touches the screen edge.
- Visible keyboard focus: `:focus-visible { outline: 2px solid var(--neon); outline-offset: 3px }`.
- Semantic HTML: `<header>`, `<nav aria-label="Main">`, one `<h1>`, buttons are real `<button>` or `<a>`.
- Motion rules: the only non-user-triggered motion is the shader. No entrance animations, no scroll effects, no hover motion beyond the specified transitions.
- Typographic punctuation in visible copy: use the real arrow `→` and a proper apostrophe where needed.
- No new dependencies unless the repo's own shaders require one.
- Do not copy third-party site code or assets. This is an original build inspired by the references.

### 8. Definition of done

- [ ] Shaders from the repo are analysed, summarised, and actually used
- [ ] Nav, headline (bold sans plus italic serif neon), CTA, and video frame match sections 3 to 5
- [ ] Orb glow sits behind and under the video frame; aurora sits behind the headline
- [ ] `prefers-reduced-motion` and no-WebGL fallbacks work
- [ ] Looks right at 360px, 768px, 1280px, and 1920px
- [ ] Lighthouse accessibility is 95 or higher; no console errors
- [ ] I get a short report: files changed, the shader mapping (which repo shader became aurora and which became orb), and any deviations with reasons

---

## REFERENCE: fallback fragment shader

Use only as a behavioural reference or fallback. Prefer the repo's shaders.

```glsl
precision mediump float;
uniform vec2 r;      // canvas resolution in px
uniform float t;     // time in seconds
uniform float m;     // 0 = aurora, 1 = orb, 2 = both

float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){
  vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);
}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p*=2.02;a*=.5;}return s;}

void main(){
  vec2 uv=gl_FragCoord.xy/r; float asp=r.x/r.y;
  vec3 col=vec3(.027,.031,.043);

  if(m!=1.){ // aurora
    float ridge=.62+.07*sin(uv.x*3.+t*.15)+.08*fbm(vec2(uv.x*3.,t*.04));
    float s=fbm(vec2(uv.x*16.,t*.07+uv.y*.6));
    float up=smoothstep(ridge-.03,ridge+.02,uv.y);
    float fade=1.-smoothstep(ridge,1.,uv.y)*.85;
    float glow=exp(-abs(uv.y-ridge)*14.)*.5;
    float a=(s*up*fade*.9+glow*up)*.55;
    col+=vec3(.82,.88,1.)*a;
  }
  if(m!=0.){ // orb
    vec2 d=(uv-vec2(.5,.16))*vec2(asp*.55,1.);
    float g=exp(-length(d)*3.2);
    float pulse=.92+.08*sin(t*.8);
    vec3 o=mix(vec3(.02,.06,.25),vec3(.24,.48,1.),g);
    col+=o*g*1.15*pulse;
    col+=vec3(.75,.88,1.)*pow(g,5.)*.8;
  }
  col+=(h(gl_FragCoord.xy+t)-.5)*.045; // grain
  gl_FragColor=vec4(col,1.);
}
```

## REFERENCE: key CSS skeleton

```css
:root{
  --bg:#07080b; --ink:#f4f5f7; --mute:#9aa0ab;
  --line:rgba(255,255,255,.1); --neon:#7dffb2; --blue:#3b6dff;
}
html{background:var(--bg); color-scheme:dark}
body{margin:0; color:var(--ink); font:400 16px/1.5 "Inter Tight",system-ui,sans-serif; -webkit-font-smoothing:antialiased}
h1{font-weight:800; font-size:clamp(42px,8vw,96px); line-height:.98; letter-spacing:-.04em}
h1 em{display:block; font:italic 400 1.08em/1 "Instrument Serif",Georgia,serif; letter-spacing:-.02em;
      color:var(--neon); text-shadow:0 0 36px rgba(125,255,178,.45)}
.frame{max-width:960px; padding:10px; border-radius:22px; background:rgba(255,255,255,.04);
       border:1px solid var(--line); box-shadow:0 40px 120px -20px rgba(59,109,255,.45); backdrop-filter:blur(6px)}
.screen{aspect-ratio:16/9; border-radius:14px; overflow:hidden}
```

## Notes for later tasks (do not build now)

- The neon accent is a single token. Changing `--neon` (for example to electric blue or lime) should restyle the whole hero.
- Later sections (component gallery, background gallery, pricing, FAQ) should reuse these same tokens and the sans-plus-italic-serif pairing.
