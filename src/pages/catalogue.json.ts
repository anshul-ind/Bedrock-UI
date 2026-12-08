// The catalogue: every design with its description.
// Prompts are free for everyone (/prompts/<slug>.md); verbatim source code is Pro (/api/code/<slug>).
import type { APIRoute } from 'astro';
import { designs } from '../data/designs';
import { stepsFor } from '../data/handoff';

export const GET: APIRoute = ({ site }) => {
  const origin = (site?.href ?? 'https://designs.here/').replace(/\/$/, '');
  const list = designs.map((design) => ({
    slug: design.slug,
    name: design.name,
    group: design.group,
    kind: design.kind === 'block' ? 'block' : 'piece',
    pro: true,
    promptUrl: `${origin}/prompts/${design.slug}.md`,
    description: design.description,
    url: `${origin}/designs/${design.slug}/`,
    steps: stepsFor(design, origin),
  }));
  return new Response(JSON.stringify({ designs: list }), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
