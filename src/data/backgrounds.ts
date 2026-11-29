// Licence: the designs in this file are under the designs.here licence
// (https://designs.here/licence/), not the MIT License that covers the site's code.
// See .github/LICENSING.md.
//
// The animated backgrounds. Each is a full-width section with room for a headline
// on top. Most draw on a canvas and a few are CSS alone; those take the page's light
// or dark theme. The richer ones (fire, cloth, grainy light) are painted by a WebGL
// shader and are dark scenes of their own.
//
// They share one shape, so they are built from a short recipe here instead of
// being written out in full: the layout CSS, the script that runs the canvas and
// the React component are the same for all of them, and only the drawing differs.
// What people copy is still complete, standalone code for the one they chose.
import type { Design } from './designs';

interface Recipe {
  slug: string;
  name: string;
  /** The CSS class prefix, such as "dh-ripple". */
  prefix: string;
  /** The React component's name. */
  component: string;
  description: string;
  headline: string;
  line: string;
  /** How the drawing fades into the page, as a CSS mask. */
  mask: string;
  /** For a background that is dark whatever the page's theme: its base colour. The words on it are white. */
  dark?: string;
  /** The drawing's colour when the page sets none (the brand blue unless given). */
  colour?: string;
}

const layoutCss = ({ prefix, mask, dark, colour = '#2563ff' }: Recipe, art: string) => `.${prefix} {
  position: relative;
  display: grid;
  place-items: center;
  overflow: hidden;
  min-height: 720px;
  background: ${dark ?? 'var(--dh-bg, #fff)'};
  color: ${dark ? '#fff' : 'var(--dh-fg, #171717)'};
  font-size: 14px;
  line-height: 1.5;
}
.${prefix}-art {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  /* The drawing takes this colour. */
  color: var(--dh-accent, ${colour});
  pointer-events: none;${mask ? `\n  -webkit-mask-image: ${mask};\n  mask-image: ${mask};` : ''}
}${art}
.${prefix}-content {
  position: relative;
  isolation: isolate;
  padding: 32px;
  text-align: center;
}${
  dark
    ? ''
    : `
/* A soft clearing behind the words, so they stay easy to read. */
.${prefix}-content::before {
  content: "";
  position: absolute;
  inset: -24px -96px;
  z-index: -1;
  background: radial-gradient(closest-side, var(--dh-bg, #fff) 45%, transparent);
}`
}
.${prefix} h1 {
  margin: 0;
  font-size: 44px;
  font-weight: 500;
  line-height: 1.08;
  letter-spacing: -0.04em;
}
.${prefix} p {
  max-width: 360px;
  margin: 14px auto 0;
  color: ${dark ? 'rgb(255 255 255 / 0.72)' : 'var(--dh-muted, #6b6b6b)'};
  font-size: 15px;
}
@media (max-width: 640px) {
  .${prefix} h1 { font-size: 32px; }
}`;

const indent = (code: string, spaces: number) =>
  code
    .split('\n')
    .map((line) => (line ? ' '.repeat(spaces) + line : line))
    .join('\n');

/** A background drawn on a canvas. `paint` is the body of paint(ctx, w, h, t, colour). */
function canvas(recipe: Recipe, paint: string): Design {
  const { slug, name, prefix, component, description, headline, line } = recipe;
  return {
    slug,
    name,
    group: 'Backgrounds',
    kind: 'block',
    description,
    hasAccent: true,
    html: `<section class="${prefix}">
  <canvas class="${prefix}-art" aria-hidden="true"></canvas>
  <div class="${prefix}-content">
    <h1>${headline}</h1>
    <p>${line}</p>
  </div>
</section>`,
    css: layoutCss(recipe, ''),
    js: `{
  const paint = (ctx, w, h, t, colour) => {
${indent(paint, 4)}
  };

  document.querySelectorAll(".${prefix}-art").forEach((canvas) => {
    if (canvas.dataset.ready) return;
    canvas.dataset.ready = "true";
    const ctx = canvas.getContext("2d");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let frame = 0;
    let seen = true;

    const draw = (now) => {
      frame = 0;
      ctx.clearRect(0, 0, w, h);
      ctx.globalAlpha = 1;
      paint(ctx, w, h, now / 1000, getComputedStyle(canvas).color);
      if (seen && !still) frame = requestAnimationFrame(draw);
    };
    const start = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      start();
    }).observe(canvas);
    new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting;
      if (seen) start();
    }).observe(canvas);
  });
}`,
    react: `import { useEffect, useRef } from "react";
import "./${slug}.css";

function paint(ctx, w, h, t, colour) {
${indent(paint, 2)}
}

export function ${component}({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let frame = 0;
    let seen = true;

    const draw = (now) => {
      frame = 0;
      ctx.clearRect(0, 0, w, h);
      ctx.globalAlpha = 1;
      paint(ctx, w, h, now / 1000, getComputedStyle(canvas).color);
      if (seen && !still) frame = requestAnimationFrame(draw);
    };
    const start = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const sized = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      start();
    });
    const watched = new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting;
      if (seen) start();
    });
    sized.observe(canvas);
    watched.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      sized.disconnect();
      watched.disconnect();
    };
  }, []);

  return (
    <section className="${prefix}">
      <canvas ref={ref} className="${prefix}-art" aria-hidden="true" />
      <div className="${prefix}-content">{children}</div>
    </section>
  );
}`,
  };
}

// What every shader below starts with: its inputs, and noise to build on.
const GLSL_START = `precision highp float;
uniform vec2 u_size;
uniform float u_time;
uniform vec3 u_colour;
#define PX (1.0 / u_size.y)

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) {
  float value = 0.0;
  float weight = 0.5;
  for (int i = 0; i < 5; i++) {
    value += weight * noise(p);
    p = p * 2.02 + vec2(17.1, 9.2);
    weight *= 0.5;
  }
  return value;
}
float grain() {
  return hash(gl_FragCoord.xy * 0.731 + floor(u_time * 12.0) * 1.37) - 0.5;
}`;

const GLSL_END = `void main() {
  vec2 uv = gl_FragCoord.xy / u_size;
  gl_FragColor = vec4(scene(uv, u_size.x / u_size.y, u_time, u_colour), 1.0);
}`;

// For a shader that draws in one colour over the page: scene() says how much ink, 0 to 1.
const GLSL_END_INK = `void main() {
  vec2 uv = gl_FragCoord.xy / u_size;
  float ink = clamp(scene(uv, u_size.x / u_size.y, u_time), 0.0, 1.0);
  gl_FragColor = vec4(u_colour * ink, ink);
}`;

/**
 * A background painted by a WebGL shader. uv runs from 0 to 1 with 0,0 at the bottom left.
 * - A dark scene (recipe.dark set) defines vec3 scene(vec2 uv, float aspect, float t, vec3 colour)
 *   and paints every pixel: soft light, flowing colour, grain.
 * - Otherwise it defines float scene(vec2 uv, float aspect, float t), the amount of ink
 *   at each pixel, drawn in the page's colour over the page, sharp on any screen.
 */
function shader(recipe: Recipe, scene: string, extraCss = ''): Design {
  const { slug, name, prefix, component, description, headline, line } = recipe;
  const fragment = `${GLSL_START}\n\n${scene}\n\n${recipe.dark ? GLSL_END : GLSL_END_INK}`;
  // Soft scenes are drawn at one pixel per CSS pixel; line work is drawn at the screen's own sharpness.
  const ratio = recipe.dark ? '1' : 'Math.min(window.devicePixelRatio || 1, 2)';
  // The same steps in both versions: `c` is the canvas, `end` is what to run when it goes away.
  const body = (pad: number) =>
    indent(
      `const gl = canvas.getContext("webgl", { antialias: false });
if (!gl) return;
const compile = (type, source) => {
  const part = gl.createShader(type);
  gl.shaderSource(part, source);
  gl.compileShader(part);
  return part;
};
const program = gl.createProgram();
gl.attachShader(program, compile(gl.VERTEX_SHADER, "attribute vec2 corner; void main() { gl_Position = vec4(corner, 0.0, 1.0); }"));
gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
gl.linkProgram(program);
gl.useProgram(program);
gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
const corner = gl.getAttribLocation(program, "corner");
gl.enableVertexAttribArray(corner);
gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
const size = gl.getUniformLocation(program, "u_size");
const time = gl.getUniformLocation(program, "u_time");
const tone = gl.getUniformLocation(program, "u_colour");

const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
let frame = 0;
let seen = true;

const draw = (now) => {
  frame = 0;
  const css = getComputedStyle(canvas).color;
  const parts = css.match(/[\\d.]+/g).slice(0, 3).map(Number);
  gl.uniform3fv(tone, css.startsWith("color(") ? parts : parts.map((part) => part / 255));
  gl.uniform2f(size, canvas.width, canvas.height);
  gl.uniform1f(time, still ? 8 : now / 1000);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  if (seen && !still) frame = requestAnimationFrame(draw);
};
const start = () => {
  if (!frame) frame = requestAnimationFrame(draw);
};

const sized = new ResizeObserver(() => {
  canvas.width = canvas.clientWidth * ${ratio};
  canvas.height = canvas.clientHeight * ${ratio};
  gl.viewport(0, 0, canvas.width, canvas.height);
  start();
});
const watched = new IntersectionObserver(([entry]) => {
  seen = entry.isIntersecting;
  if (seen) start();
});
sized.observe(canvas);
watched.observe(canvas);`,
      pad,
    );
  return {
    slug,
    name,
    group: 'Backgrounds',
    kind: 'block',
    description,
    hasAccent: true,
    html: `<section class="${prefix}">
  <canvas class="${prefix}-art" aria-hidden="true"></canvas>
  <div class="${prefix}-content">
    <h1>${headline}</h1>
    <p>${line}</p>
  </div>
</section>`,
    // Extra rules come last, so they win over the shared layout above them.
    css: layoutCss(recipe, '') + (extraCss ? '\n' + extraCss : ''),
    js: `{
  const FRAGMENT = \`${fragment}\`;

  document.querySelectorAll(".${prefix}-art").forEach((canvas) => {
    if (canvas.dataset.ready) return;
    canvas.dataset.ready = "true";
${body(4)}
  });
}`,
    react: `import { useEffect, useRef } from "react";
import "./${slug}.css";

const FRAGMENT = \`${fragment}\`;

export function ${component}({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
${body(4)}

    return () => {
      cancelAnimationFrame(frame);
      sized.disconnect();
      watched.disconnect();
    };
  }, []);

  return (
    <section className="${prefix}">
      <canvas ref={ref} className="${prefix}-art" aria-hidden="true" />
      <div className="${prefix}-content">{children}</div>
    </section>
  );
}`,
  };
}

/** A background made with CSS alone. `marks` is the HTML inside the art layer, `art` its CSS. */
function styled(recipe: Recipe, marks: string, art: string): Design {
  const { slug, name, prefix, component, description, headline, line } = recipe;
  const inner = marks ? `\n${indent(marks, 4)}\n  ` : '';
  const innerReact = marks ? `\n${indent(marks, 8)}\n      ` : '';
  return {
    slug,
    name,
    group: 'Backgrounds',
    kind: 'block',
    description,
    hasAccent: true,
    html: `<section class="${prefix}">
  <div class="${prefix}-art" aria-hidden="true">${inner}</div>
  <div class="${prefix}-content">
    <h1>${headline}</h1>
    <p>${line}</p>
  </div>
</section>`,
    css: layoutCss(recipe, '\n' + art),
    react: `import "./${slug}.css";

export function ${component}({ children }) {
  return (
    <section className="${prefix}">
      <div className="${prefix}-art" aria-hidden="true">${innerReact}</div>
      <div className="${prefix}-content">{children}</div>
    </section>
  );
}`,
  };
}

const fadeOut = 'radial-gradient(ellipse 75% 85% at 50% 45%, #000 35%, transparent 100%)';
const fadeEdges = 'radial-gradient(ellipse 80% 90% at 50% 50%, #000 45%, transparent 100%)';
const fadeDown = 'linear-gradient(to bottom, #000 30%, transparent 96%)';
const fadeSides = 'linear-gradient(to right, transparent, #000 16%, #000 84%, transparent)';
const fadeUp = 'linear-gradient(to top, #000 25%, transparent 92%)';

// A steady pseudo-random number from an index, so nothing has to be remembered between frames.
const RND = 'const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };';

export const backgrounds: Design[] = [
  shader(
    {
      slug: 'silk',
      name: 'Silk',
      prefix: 'dh-silk',
      component: 'Silk',
      description: 'Folds of dark cloth, each with light caught along its edge, crisp on one side and dissolving into pale haze on the other. Painted by a shader.',
      headline: 'Smooth as it looks.',
      line: 'Folds of dark cloth, lit along each edge and dissolving into light.',
      mask: '',
      dark: '#210719',
      colour: '#3f7fe8',
    },
    `vec3 scene(vec2 uv, float aspect, float t, vec3 colour) {
  float x = uv.x;
  float y = 1.0 - uv.y;
  float roll = noise(vec2(x * 1.4 + t * 0.05, y * 2.0 - t * 0.04));
  float fold = y * 4.6 - 1.25 * x * x * (0.9 + 0.2 * sin(t * 0.25)) + 0.4 * roll + 0.06 * sin(x * 5.0 + t * 0.5 + y * 4.0) + 0.7;
  float along = fract(fold);

  float blur = smoothstep(0.1, 1.0, x);
  float lip = exp(-along * mix(6.5, 1.3, blur));
  float rise = smoothstep(1.0 - mix(0.012, 0.75, blur), 1.0, along);
  float light = clamp(lip + rise * mix(0.25, 1.0, blur), 0.0, 1.0);

  vec3 shade = vec3(0.13, 0.025, 0.1);
  vec3 c = mix(shade, colour, smoothstep(0.0, 0.8, light));
  c = mix(c, mix(colour, vec3(1.0), 0.55), smoothstep(0.75, 1.0, light) * 0.5);
  vec3 haze = mix(colour, vec3(0.92, 0.95, 1.0), 0.82);
  c = mix(c, haze, smoothstep(0.3, 1.05, x) * (0.2 + 0.8 * light));
  c = mix(c, mix(colour, haze, x), smoothstep(0.24, 0.0, y) * 0.85);
  return c + grain() * 0.035;
}`,
    `/* The words sit on the dark side. */
.dh-silk-content {
  justify-self: start;
  margin-left: 6%;
  text-align: left;
}
.dh-silk p {
  margin-left: 0;
}`,
  ),
  shader(
    {
      slug: 'grain-glow',
      name: 'Grain glow',
      prefix: 'dh-glow',
      component: 'GrainGlow',
      description: 'Soft clouds of colour folding slowly through the dark, under heavy film grain. Painted by a shader.',
      headline: 'Late, and glowing.',
      line: 'Clouds of colour folding through the dark, under a layer of film grain.',
      mask: '',
      dark: '#0d0c16',
      colour: '#5b54f5',
    },
    `vec3 scene(vec2 uv, float aspect, float t, vec3 colour) {
  vec2 p = vec2(uv.x * aspect, uv.y);
  vec2 bend = vec2(noise(p * 0.7 + vec2(t * 0.05, 0.0)), noise(p * 0.7 + vec2(4.7, t * 0.04)));
  float cloud = noise(p * 0.95 + bend * 1.9 + vec2(-t * 0.03, t * 0.02)) * 0.75 + noise(p * 1.7 - bend + 3.0) * 0.25;
  cloud = smoothstep(0.36, 0.72, cloud);

  vec3 night = vec3(0.045, 0.045, 0.085);
  vec3 pale = mix(colour, vec3(1.0, 0.8, 0.95), 0.74);
  vec3 c = mix(night, colour, smoothstep(0.0, 0.5, cloud));
  c = mix(c, pale, smoothstep(0.45, 1.0, cloud));
  return c + grain() * (0.1 + 0.22 * cloud);
}`,
  ),
  shader(
    {
      slug: 'embers',
      name: 'Embers',
      prefix: 'dh-embers',
      component: 'Embers',
      description: 'A dark panel with real fire along its bottom edge and sparks rising off it. Painted by a shader.',
      headline: 'You are on fire.',
      line: 'Fire along the bottom edge and sparks rising off it, for a streak or a win.',
      mask: '',
      dark: '#131110',
      colour: '#ff451a',
    },
    `vec3 scene(vec2 uv, float aspect, float t, vec3 colour) {
  vec2 p = vec2(uv.x * aspect, uv.y);
  vec3 hot = mix(colour, vec3(1.0, 0.8, 0.28), 0.78);

  float low = fbm(vec2(p.x * 2.4, p.y * 1.9 - t * 0.85));
  float high = fbm(vec2(p.x * 5.2 + 4.0, p.y * 3.4 - t * 1.6));
  float heat = (low * 0.65 + high * 0.35) * 1.95 - uv.y * 3.3 + 0.12;

  vec3 c = vec3(0.075, 0.066, 0.062);
  c += colour * 0.42 * exp(-uv.y * 3.0);
  c = mix(c, colour * 0.55, smoothstep(-0.25, 0.35, heat) * 0.55);
  c = mix(c, colour, smoothstep(0.1, 0.75, heat));
  c = mix(c, hot, smoothstep(0.6, 1.35, heat));

  for (int layer = 0; layer < 2; layer++) {
    float depth = float(layer);
    vec2 g = vec2(p.x * (8.0 + depth * 6.0), uv.y * (4.5 + depth * 3.0) - t * (0.45 + depth * 0.3));
    g.x += sin(g.y * 1.3 + depth * 2.0 + t * 0.6) * 0.28;
    vec2 cell = floor(g);
    float chance = hash(cell + depth * 31.0);
    vec2 at = vec2(0.2 + 0.6 * hash(cell + 3.1), 0.2 + 0.6 * hash(cell + 7.7));
    vec2 away = (fract(g) - at) * vec2(1.0, 0.42);
    float spark = step(0.7, chance) * smoothstep(0.034, 0.0, length(away));
    spark *= (1.0 - uv.y) * (0.45 + 0.55 * sin(t * 3.0 + chance * 40.0));
    c += hot * spark * 1.3;
  }
  return c + grain() * 0.03;
}`,
    `.dh-embers-content {
  margin-bottom: 9%;
}`,
  ),
  shader(
    {
      slug: 'dappled-light',
      name: 'Dappled light',
      prefix: 'dh-dapple',
      component: 'DappledLight',
      description: 'Patches of soft light that drift, swell and dim like sun coming through leaves, with film grain. Painted by a shader.',
      headline: 'Under the trees.',
      line: 'Patches of light that swell and dim, like sun coming through leaves.',
      mask: '',
      dark: '#0a2224',
      colour: '#3ecf9a',
    },
    `vec3 scene(vec2 uv, float aspect, float t, vec3 colour) {
  vec2 p = mat2(0.82, -0.57, 0.57, 0.82) * vec2(uv.x * aspect, uv.y);
  vec2 sway = vec2(sin(t * 0.33), cos(t * 0.26)) * 0.14;
  float leaves = noise(p * vec2(4.4, 2.7) + sway + vec2(0.0, t * 0.03));
  float gaps = noise(p * vec2(1.7, 1.2) - sway * 1.6 + 9.1);
  float light = smoothstep(0.44, 0.92, leaves) * (0.3 + 0.7 * smoothstep(0.3, 0.7, gaps + 0.14 * sin(t * 0.4)));
  light = clamp(light, 0.0, 1.0);

  vec3 shade = mix(vec3(0.03, 0.09, 0.12), colour * 0.22, 0.5);
  vec3 pale = mix(colour, vec3(0.82, 1.0, 0.72), 0.4);
  vec3 c = mix(shade, colour * 0.6, smoothstep(0.0, 0.5, light));
  c = mix(c, pale, smoothstep(0.42, 1.0, light));
  return c + grain() * (0.16 + 0.16 * light);
}`,
  ),
  shader(
    {
      slug: 'aurora',
      name: 'Aurora',
      prefix: 'dh-aurora',
      component: 'Aurora',
      description: 'Curtains of northern light rippling across a night sky, green at the foot and violet as they rise.',
      headline: 'Worth staying up for.',
      line: 'Curtains of light rippling across a night sky.',
      mask: '',
      dark: '#05070f',
      colour: '#2fe39a',
    },
    `vec3 scene(vec2 uv, float aspect, float t, vec3 colour) {
  vec2 p = vec2(uv.x * aspect, uv.y);
  vec3 c = mix(vec3(0.03, 0.05, 0.11), vec3(0.015, 0.02, 0.05), uv.y);
  vec2 sky = p * 34.0;
  vec2 cell = floor(sky);
  vec2 at = 0.2 + 0.6 * vec2(hash(cell + 1.3), hash(cell + 2.7));
  float star = step(0.62, hash(cell)) * smoothstep(0.09, 0.0, length(fract(sky) - at));
  c += vec3(0.8, 0.86, 1.0) * star * (0.35 + 0.65 * sin(t * 1.5 + hash(cell + 4.0) * 40.0)) * 0.8;

  vec3 high = mix(colour, vec3(0.56, 0.3, 1.0), 0.62);
  for (int i = 0; i < 3; i++) {
    float k = float(i);
    float x = p.x * (0.8 + k * 0.3) + k * 3.7;
    float foot = 0.26 + 0.24 * noise(vec2(x * 1.2 + t * 0.05 * (1.0 + k * 0.4), k * 5.0)) + k * 0.07;
    float rays = noise(vec2(x * 8.0 + t * 0.14, k * 9.0 + t * 0.05)) * 0.6 + noise(vec2(x * 21.0 - t * 0.2, k)) * 0.4;
    float up = uv.y - foot;
    float glow = smoothstep(-0.015, 0.035, up) * exp(-up * (2.6 + 3.2 * (1.0 - rays)));
    glow *= 0.35 + 0.9 * rays;
    c += mix(colour, high, clamp(up * 2.4, 0.0, 1.0)) * glow * (0.6 - k * 0.13);
  }
  return c + grain() * 0.045;
}`,
  ),
  shader(
    {
      slug: 'eclipse',
      name: 'Eclipse',
      prefix: 'dh-eclipse',
      component: 'Eclipse',
      description: 'The edge of a dark world with light breaking over its rim, a bright point that drifts slowly along the curve.',
      headline: 'Here comes the light.',
      line: 'Light breaking over the edge of a dark world.',
      mask: '',
      dark: '#05060a',
      colour: '#4f7dff',
    },
    `vec3 scene(vec2 uv, float aspect, float t, vec3 colour) {
  vec2 p = vec2(uv.x * aspect, uv.y);
  vec2 centre = vec2(aspect * 0.5, -1.2);
  vec2 from = p - centre;
  float edge = length(from) - 1.56;
  float around = atan(from.x, from.y);
  float bright = 0.16 + 0.84 * exp(-pow((around - 0.16 * sin(t * 0.3)) * 2.6, 2.0));

  vec3 hot = mix(colour, vec3(1.0), 0.75);
  vec3 c = vec3(0.018, 0.02, 0.035);
  float outside = step(0.0, edge);
  c += colour * exp(-max(edge, 0.0) * 4.2) * outside * 0.6 * bright;
  c += colour * exp(-max(edge, 0.0) * 14.0) * outside * 0.7 * bright;
  c += colour * exp(edge * 16.0) * (1.0 - outside) * 0.3 * bright;
  c += hot * exp(-abs(edge) * 130.0) * 1.25 * bright;
  return c + grain() * (0.035 + 0.05 * bright * exp(-abs(edge) * 3.0));
}`,
    `.dh-eclipse-content {
  margin-bottom: 14%;
}`,
  ),
  shader(
    {
      slug: 'night-sky',
      name: 'Night sky',
      prefix: 'dh-night',
      component: 'NightSky',
      description: 'A deep sky of twinkling stars at three depths, a faint drifting haze, and now and then a shooting star.',
      headline: 'Look up.',
      line: 'Stars at three depths, a drifting haze, and the odd shooting star.',
      mask: '',
      dark: '#04060e',
      colour: '#6f8cff',
    },
    `float streak(vec2 p, vec2 head, vec2 tail) {
  vec2 line = tail - head;
  float along = clamp(dot(p - head, line) / dot(line, line), 0.0, 1.0);
  return smoothstep(0.0035, 0.0, length(p - head - line * along)) * (1.0 - along);
}

vec3 scene(vec2 uv, float aspect, float t, vec3 colour) {
  vec2 p = vec2(uv.x * aspect, uv.y);
  float low = 1.0 - uv.y;
  vec3 c = mix(vec3(0.014, 0.018, 0.045), vec3(0.035, 0.05, 0.12), low * low);
  c += colour * 0.2 * pow(low, 4.0);
  c += colour * 0.09 * smoothstep(0.42, 0.8, fbm(p * 1.5 + vec2(t * 0.012, 0.0)));

  for (int i = 0; i < 3; i++) {
    float depth = float(i);
    vec2 grid = p * (22.0 + depth * 20.0) + depth * 13.0;
    vec2 cell = floor(grid);
    float chance = hash(cell + depth);
    vec2 at = 0.2 + 0.6 * vec2(hash(cell + 1.3), hash(cell + 2.7));
    float size = (0.05 + 0.1 * hash(cell + 5.0)) * (1.0 - depth * 0.2);
    float twinkle = 0.5 + 0.5 * sin(t * (1.0 + 3.0 * hash(cell + 8.0)) + chance * 30.0);
    float star = step(0.7, chance) * smoothstep(size, 0.0, length(fract(grid) - at)) * twinkle;
    c += mix(vec3(0.92, 0.95, 1.0), colour, 0.25) * star * (1.0 - depth * 0.25);
  }

  float turn = floor(t / 6.0);
  float flight = fract(t / 6.0) / 0.16;
  if (flight < 1.0) {
    vec2 start = vec2(aspect * (0.35 + 0.55 * hash(vec2(turn, 1.0))), 0.72 + 0.22 * hash(vec2(turn, 2.0)));
    vec2 way = normalize(vec2(-0.85, -0.38));
    vec2 head = start + way * flight * 0.55;
    c += vec3(1.0) * streak(p, head, head - way * 0.16) * sin(flight * 3.1416);
  }
  return c + grain() * 0.035;
}`,
  ),
  shader(
    {
      slug: 'dither-field',
      name: 'Dither field',
      prefix: 'dh-dither',
      component: 'DitherField',
      description: 'Slow clouds of tone drawn the old way, as patterns of small squares, like a picture on an early screen.',
      headline: 'Made of squares.',
      line: 'Drifting clouds of tone, drawn as patterns of small squares.',
      mask: fadeEdges,
    },
    `float bayer2(vec2 a) {
  a = mod(a, 2.0);
  return 2.0 * a.x + 3.0 * a.y - 4.0 * a.x * a.y;
}
float bayer4(vec2 a) {
  return (4.0 * bayer2(a) + bayer2(floor(a / 2.0)) + 0.5) / 16.0;
}

float scene(vec2 uv, float aspect, float t) {
  float size = max(3.0, floor(u_size.y / 140.0));
  vec2 grid = gl_FragCoord.xy / size;
  vec2 cell = floor(grid);
  vec2 centre = cell * size / u_size.y;
  float tone = noise(centre * 1.4 + vec2(t * 0.06, 0.0)) * 0.6 + noise(centre * 3.0 - vec2(0.0, t * 0.05)) * 0.4;
  tone = smoothstep(0.3, 0.74, tone);
  return step(bayer4(cell), tone) * 0.62;
}`,
  ),
  shader(
    {
      slug: 'halftone-drift',
      name: 'Halftone drift',
      prefix: 'dh-halftone',
      component: 'HalftoneDrift',
      description: 'Print-style halftone dots on a tilted screen, swelling and shrinking as slow clouds of tone pass through them.',
      headline: 'Ink that moves.',
      line: 'Halftone dots, sized by a slow drift of light and shade.',
      mask: fadeEdges,
    },
    `float scene(vec2 uv, float aspect, float t) {
  float count = 46.0;
  vec2 grid = mat2(0.866, -0.5, 0.5, 0.866) * vec2(uv.x * aspect, uv.y) * count;
  vec2 centre = (floor(grid) + 0.5) / count;
  float tone = noise(centre * 1.7 + vec2(t * 0.07, 0.0)) * 0.6 + noise(centre * 3.3 - vec2(0.0, t * 0.05)) * 0.4;
  tone = smoothstep(0.28, 0.8, tone);
  float radius = tone * 0.52;
  float soft = count * PX * 1.2;
  return (1.0 - smoothstep(radius - soft, radius + soft, length(fract(grid) - 0.5))) * step(0.02, tone) * 0.62;
}`,
  ),
  shader(
    {
      slug: 'contours',
      name: 'Contours',
      prefix: 'dh-contours',
      component: 'Contours',
      description: 'The height lines of a map that never settles: hills and hollows slowly rising, sinking and drifting.',
      headline: 'Higher ground.',
      line: 'Map height lines over land that slowly rises, sinks and drifts.',
      mask: fadeEdges,
    },
    `float land(vec2 p, float t) {
  return noise(p * 1.3 + vec2(t * 0.03, -t * 0.02)) * 0.6 + noise(p * 2.7 + 5.0 + vec2(-t * 0.02, t * 0.025)) * 0.3 + noise(p * 5.0 + 9.0) * 0.1;
}

float scene(vec2 uv, float aspect, float t) {
  vec2 p = vec2(uv.x * aspect, uv.y);
  float height = land(p, t) * 16.0;
  float slope = length(vec2(land(p + vec2(PX, 0.0), t), land(p + vec2(0.0, PX), t)) * 16.0 - height);
  float line = 1.0 - smoothstep(0.5, 1.5, abs(fract(height) - 0.5) / max(slope, 0.0001));
  float major = step(mod(floor(height), 4.0), 0.5);
  return line * mix(0.26, 0.62, major);
}`,
  ),
  shader(
    {
      slug: 'wind',
      name: 'Wind',
      prefix: 'dh-wind',
      component: 'Wind',
      description: 'Fine lines bent by an unseen current, with gusts of colour running along them at different speeds.',
      headline: 'Go with it.',
      line: 'Fine bent lines with gusts running along them.',
      mask: fadeEdges,
    },
    `float lanes(vec2 p, float t) {
  vec2 bend = vec2(noise(p * 1.1 + t * 0.04), noise(p * 1.1 + 7.0 - t * 0.03));
  return p.y * 15.0 + (noise((p + bend * 0.4) * 1.3) - 0.5) * 9.0;
}

float scene(vec2 uv, float aspect, float t) {
  vec2 p = vec2(uv.x * aspect, uv.y);
  float lane = lanes(p, t);
  float slope = length(vec2(lanes(p + vec2(PX, 0.0), t), lanes(p + vec2(0.0, PX), t)) - lane);
  float line = 1.0 - smoothstep(0.5, 1.5, abs(fract(lane) - 0.5) / max(slope, 0.0001));
  float which = floor(lane);
  float gust = noise(vec2(p.x * 2.2 - t * (0.25 + 0.5 * hash(vec2(which, 3.0))), which * 7.3));
  return line * (0.1 + 0.7 * smoothstep(0.42, 0.75, gust));
}`,
  ),
  shader(
    {
      slug: 'dot-ripple',
      name: 'Dot ripple',
      prefix: 'dh-ripple',
      component: 'DotRipple',
      description: 'A grid of dots stirred by two slow ripples that cross and interfere, like rain on still water.',
      headline: 'Ripples, quietly.',
      line: 'A dot grid stirred by two ripples that cross and interfere.',
      mask: fadeOut,
    },
    `float scene(vec2 uv, float aspect, float t) {
  float count = 34.0;
  vec2 p = vec2(uv.x * aspect, uv.y);
  vec2 grid = p * count;
  vec2 centre = (floor(grid) + 0.5) / count;
  vec2 first = vec2(aspect * 0.5 + sin(t * 0.21) * 0.35, 0.5 + cos(t * 0.17) * 0.2);
  vec2 second = vec2(aspect * 0.5 - cos(t * 0.13) * 0.5, 0.45 + sin(t * 0.19) * 0.25);
  float wave = sin(length(centre - first) * 24.0 - t * 1.7) + sin(length(centre - second) * 19.0 - t * 1.3 + 1.0);
  wave = wave * 0.25 + 0.5;
  float radius = mix(0.05, 0.24, wave * wave);
  float soft = count * PX * 1.2;
  float mark = 1.0 - smoothstep(radius - soft, radius + soft, length(fract(grid) - 0.5));
  return mark * mix(0.16, 0.8, wave);
}`,
  ),
  shader(
    {
      slug: 'horizon-grid',
      name: 'Horizon grid',
      prefix: 'dh-horizon',
      component: 'HorizonGrid',
      description: 'A floor of grid lines running to a lit horizon and moving steadily toward you, sharp all the way to the distance.',
      headline: 'Further on.',
      line: 'A grid floor running to a lit horizon, always moving toward you.',
      mask: fadeSides,
    },
    `float scene(vec2 uv, float aspect, float t) {
  float horizon = 0.56;
  float glow = exp(-abs(uv.y - horizon) * 110.0) * 0.4 * exp(-pow((uv.x - 0.5) * 2.4, 2.0));
  float below = horizon - uv.y;
  if (below <= 0.0) return glow;
  float far = 0.22 / below;
  vec2 grid = vec2((uv.x - 0.5) * aspect * far * 7.0, far * 4.0 + t * 0.6);
  vec2 off = abs(fract(grid) - 0.5);
  float across = 1.0 - smoothstep(0.0, clamp(far * PX * 11.2, 0.0, 0.5), off.x);
  float along = 1.0 - smoothstep(0.0, clamp(far * far * PX * 29.1, 0.0, 0.5), off.y);
  return max(across, along) * exp(-far * 0.45) * 0.62 + glow;
}`,
    `.dh-horizon-content {
  margin-bottom: 22%;
}`,
  ),
  canvas(
    {
      slug: 'ridgelines',
      name: 'Ridgelines',
      prefix: 'dh-ridges',
      component: 'Ridgelines',
      description: 'Row on row of fine lines rising into peaks in the middle, each hiding the ones behind it, all slowly shifting.',
      headline: 'A signal, from far away.',
      line: 'Rows of fine lines rising into peaks, each hiding the ones behind.',
      mask: fadeSides,
    },
    `const rows = 30;
ctx.strokeStyle = colour;
ctx.lineWidth = 1.2;
ctx.lineJoin = "round";
for (let row = 0; row < rows; row++) {
  const base = h * (0.2 + row * 0.027);
  const trace = () => {
    ctx.beginPath();
    for (let x = 0; x <= w; x += 6) {
      const middle = Math.exp(-Math.pow((x - w / 2) / (w * 0.2), 2));
      const peak = Math.sin(x * 0.021 + row * 1.7 + t * 0.6) + Math.sin(x * 0.047 - row * 0.9 - t * 0.9) + Math.sin(x * 0.011 + row + t * 0.3);
      ctx.lineTo(x, base - (Math.abs(peak) / 3) * middle * h * 0.17 - Math.sin(x * 0.09 + row * 2.1 + t) * 1.5);
    }
  };
  trace();
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.globalCompositeOperation = "destination-out";
  ctx.globalAlpha = 1;
  ctx.fill();
  trace();
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = 0.2 + 0.5 * (row / rows);
  ctx.stroke();
}`,
  ),
  canvas(
    {
      slug: 'constellation',
      name: 'Constellation',
      prefix: 'dh-links',
      component: 'Constellation',
      description: 'Points wandering on slow loops, joined by a fine line whenever two come close.',
      headline: 'Everything connects.',
      line: 'Wandering points that link up whenever two drift close.',
      mask: fadeEdges,
    },
    `${RND}
const reach = 170;
const points = [];
for (let i = 0; i < 64; i++) {
  points.push([
    w * (0.5 + 0.48 * Math.sin(t * (0.05 + rnd(i) * 0.08) + rnd(i + 1) * 6.283)),
    h * (0.5 + 0.46 * Math.cos(t * (0.04 + rnd(i + 2) * 0.08) + rnd(i + 3) * 6.283)),
  ]);
}
ctx.strokeStyle = colour;
ctx.fillStyle = colour;
ctx.lineWidth = 1;
for (let a = 0; a < points.length; a++) {
  for (let b = a + 1; b < points.length; b++) {
    const distance = Math.hypot(points[a][0] - points[b][0], points[a][1] - points[b][1]);
    if (distance > reach) continue;
    ctx.globalAlpha = (1 - distance / reach) * 0.45;
    ctx.beginPath();
    ctx.moveTo(points[a][0], points[a][1]);
    ctx.lineTo(points[b][0], points[b][1]);
    ctx.stroke();
  }
}
ctx.globalAlpha = 0.7;
for (const [x, y] of points) {
  ctx.beginPath();
  ctx.arc(x, y, 1.8, 0, Math.PI * 2);
  ctx.fill();
}`,
  ),
  styled(
    {
      slug: 'grid-beams',
      name: 'Grid beams',
      prefix: 'dh-beams',
      component: 'GridBeams',
      description: 'A hairline grid with short beams of colour running along its lines. CSS only.',
      headline: 'On the grid.',
      line: 'A fine grid with beams of colour running along its lines.',
      mask: fadeOut,
    },
    `<i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>`,
    `.dh-beams-art {
  --dh-beams-cell: 48px;
  --dh-beams-line: color-mix(in srgb, var(--dh-fg, #171717) 9%, transparent);
  background-image:
    linear-gradient(to right, var(--dh-beams-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--dh-beams-line) 1px, transparent 1px);
  background-size: var(--dh-beams-cell) var(--dh-beams-cell);
}
/* Each beam sits on a grid line: --at is which line, counted from the edge. */
.dh-beams-art i {
  position: absolute;
  top: -140px;
  left: calc(var(--dh-beams-cell) * var(--at));
  width: 1px;
  height: 140px;
  background: linear-gradient(to bottom, transparent, currentColor);
  animation: dh-beams-down var(--time, 6s) linear var(--wait, 0s) infinite;
}
.dh-beams-art i:nth-child(even) {
  top: calc(var(--dh-beams-cell) * var(--at));
  left: -140px;
  width: 140px;
  height: 1px;
  background: linear-gradient(to right, transparent, currentColor);
  animation-name: dh-beams-across;
}
.dh-beams-art i:nth-child(1) { --at: 4; --time: 6s; --wait: -1s; }
.dh-beams-art i:nth-child(2) { --at: 3; --time: 9s; --wait: -4s; }
.dh-beams-art i:nth-child(3) { --at: 9; --time: 7s; --wait: -5s; }
.dh-beams-art i:nth-child(4) { --at: 6; --time: 11s; --wait: -2s; }
.dh-beams-art i:nth-child(5) { --at: 14; --time: 5s; --wait: -3s; }
.dh-beams-art i:nth-child(6) { --at: 8; --time: 8s; --wait: -7s; }
.dh-beams-art i:nth-child(7) { --at: 20; --time: 8s; --wait: -6s; }
.dh-beams-art i:nth-child(8) { --at: 1; --time: 10s; --wait: -9s; }
@keyframes dh-beams-down {
  to { transform: translateY(900px); }
}
@keyframes dh-beams-across {
  to { transform: translateX(1800px); }
}
@media (prefers-reduced-motion: reduce) {
  .dh-beams-art i { display: none; }
}`,
  ),
];
