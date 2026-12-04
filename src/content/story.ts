import { site } from '../config/site';
import { libraryCount } from '../data/library.manifest';

export const story = {
  ...site.story,
  gridPill: `${libraryCount} components · new ones most weeks`,
};

export const glowcapPrompt = {
  title: 'Glowcap',
  eyebrow: 'Rebuild prompt',
  heading: '# Glowcap — Component Rebuild Prompt',
  rows: [
    { path: 'src/components/glowcap/shader.ts', lines: 553 },
    { path: 'src/components/glowcap/engine.ts', lines: 544 },
    { path: 'src/components/glowcap/glowcap.css', lines: 44 },
    { path: 'src/components/glowcap/Glowcap.tsx', lines: 18 },
    { path: 'src/lib/gl.ts', lines: 50 },
    { path: 'src/lib/motion.ts', lines: 37 },
  ],
  footerLeft: '17 files · 1,524 lines, every one written out',
  footerRight: 'pinned versions',
};

export const agentLines = [
  { kind: 'command' as const, text: 'paste prompt' },
  { kind: 'dim' as const, text: 'reading prompt' },
  { kind: 'write' as const, path: 'src/components/glowcap/shader.ts' },
  { kind: 'write' as const, path: 'src/components/glowcap/engine.ts' },
  { kind: 'write' as const, path: 'src/components/glowcap/glowcap.css' },
  { kind: 'write' as const, path: 'src/components/glowcap/Glowcap.tsx' },
  { kind: 'dim' as const, text: 'npm install && npm run dev' },
  { kind: 'ready' as const, text: 'ready on localhost:5173' },
];
