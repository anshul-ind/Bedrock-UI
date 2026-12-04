export type DocBlock =
  | { type: 'p'; text: string }
  | { type: 'ol'; items: string[] }
  | { type: 'code'; code: string; label: string };

export type DocSection = { id: string; title: string; blocks: DocBlock[] };

export const docs = {
  eyebrow: 'Docs',
  title: 'How it works',
  lead: 'A Sutrix component on this site is a still, sometimes a short video, and a prompt you hand to an agent. This page describes what the repo actually does.',
  sections: [
    {
      id: 'agent',
      title: '1 · Hand it to your AI agent',
      blocks: [
        {
          type: 'p',
          text: 'Each library entry in src/content/components.manifest.ts has a slug, a title, a category, a poster, and a video only when that file is the same component. The story names Claude Code, Cursor, Codex, and v0 as the agents the prompt is written for.',
        },
        {
          type: 'ol',
          items: [
            'Pick the component in the library grid.',
            'Copy the rebuild prompt. On the homepage that flip is scroll-driven, not a clipboard call.',
            'Paste the prompt into the agent and let it write the files.',
          ],
        },
      ],
    },
    {
      id: 'paste',
      title: '2 · Paste the code',
      blocks: [
        {
          type: 'p',
          text: 'The Glowcap prompt in src/content/story.ts is an example of what the agent receives: a heading and a list of files with line counts. Those paths are the prompt. They are not source files in this repository.',
        },
        {
          type: 'code',
          label: 'Prompt row',
          code: '## File: src/components/glowcap/Glowcap.tsx\n18 lines',
        },
      ],
    },
    {
      id: 'run',
      title: '3 · Run the project',
      blocks: [
        {
          type: 'p',
          text: 'This site is an Astro app. From the repo root, npm install and npm run dev start the page. The agent terminal in the story shows the same two commands as the last lines before “ready on localhost:5173”. That address is the story’s example, not a second dev server in this repo.',
        },
      ],
    },
    {
      id: 'framework',
      title: 'Framework notes',
      blocks: [
        {
          type: 'p',
          text: 'Pages are Astro. The scroll story and the gallery are React islands using framer-motion. There is no Tailwind setup. Shared colour and type tokens live in src/styles/site.css.',
        },
      ],
    },
    {
      id: 'theming',
      title: 'Styling and theming',
      blocks: [
        {
          type: 'p',
          text: 'The page background is --bg (#07080b). Text uses --ink and --mute. Borders use --line and --line-strong. The green --neon token is for success, such as the Copied state. Headline emphasis uses --grad-accent through the .text-gradient class. Instrument Serif is loaded for the hero italic and is not used on the gallery.',
        },
      ],
    },
    {
      id: 'props',
      title: 'Props and the playground',
      blocks: [
        {
          type: 'p',
          // CONFIRM: there is no playground in this repo.
          text: 'There is no prop playground and no zip download on this site. A component’s public description is the manifest entry: title, category, poster, and optional video.',
        },
      ],
    },
    {
      id: 'motion',
      title: 'Reduced motion and accessibility',
      blocks: [
        {
          type: 'p',
          text: 'The story and the gallery listen for prefers-reduced-motion. When it is set, the pinned scrub is not shown. The story lists the three steps with their final cards, and the gallery keeps a static scatter. Focus rings use a 2px --neon outline.',
        },
      ],
    },
    {
      id: 'versions',
      title: 'Versions and updates',
      blocks: [
        {
          type: 'p',
          // CONFIRM: no version pin is shipped with a component package.
          text: 'The sample prompt says versions are pinned so the agent is not guessing. This repository does not yet publish a package version or a changelog for each component.',
        },
      ],
    },
  ] satisfies DocSection[],
};
