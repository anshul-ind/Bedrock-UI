# Motion library, batch 1

Five original 5.5 s looping components. Each folder has `index.html` (code), `video.mp4` (1440x1080, 30fps), `poster.jpg`, `prompt.md` (copy-code and copy-prompt text).

- `PROMPTS.md`: every coding-agent prompt and video prompt in one file.
- `library.json`: manifest for your catalog (slug, title, category, tags, file paths).

## Use the code
- **HTML / iframe:** `<iframe src="/motion/card-fan/index.html" loading="lazy" style="border:0;aspect-ratio:4/3;width:100%"></iframe>`
- **React / Next.js:** use `MotionFrame.tsx` (below).
- **Video preview:** `<video src="video.mp4" poster="poster.jpg" autoplay muted loop playsinline>`
- Add `?capture` to the URL to freeze self-animation; then `window.__render(t)` draws frame t (0 to 5.5).

## Re-render a video (Node, no Python)
```
cd pipeline && npm i
node render.mjs ../components/card-fan   # needs Chrome and ffmpeg on PATH
```

## Add a component
Make a folder in `components/`, follow the `render(t)` contract in any `prompt.md`, add an entry to `tools/build-docs.mjs`, run `node tools/build-docs.mjs`.

## Copy code / copy prompt buttons
Read `library.json`; on each item's page fetch `files.code` and `files.prompt` and put them on the clipboard with `navigator.clipboard.writeText(text)`. The prompt.md has two fenced blocks (agent prompt, video prompt); split on the "```text" fences for separate buttons.

## MotionFrame.tsx
```tsx
export function MotionFrame({ slug, base = '/motion' }: { slug: string; base?: string }) {
  return (
    <iframe
      src={`${base}/${slug}/index.html`}
      title={slug}
      loading="lazy"
      style={{ border: 0, width: '100%', aspectRatio: '4 / 3', background: 'transparent' }}
    />
  );
}
```
