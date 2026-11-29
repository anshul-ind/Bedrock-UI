// The catalogue: every design with its description and, for the free ones, its
// code. The designs.here MCP reads this, so an AI agent can find a design and put
// it into a project. Pro designs are listed without code; members get that from the API.
import type { APIRoute } from 'astro';
import { designs } from '../data/designs';
import { filesFor, stepsFor } from '../data/handoff';

export const GET: APIRoute = ({ site }) => {
  const origin = (site?.href ?? 'https://designs.here/').replace(/\/$/, '');
  const list = designs.map((design) => {
    const files = filesFor(design);
    const plain = (group: typeof files.react) => group.map(({ name, code }) => ({ name, code }));
    return {
      slug: design.slug,
      name: design.name,
      group: design.group,
      kind: design.kind === 'block' ? 'block' : 'piece',
      pro: Boolean(design.pro),
      description: design.description,
      url: `${origin}/designs/${design.slug}/`,
      steps: stepsFor(design, origin),
      ...(design.pro ? {} : { formats: { react: plain(files.react), html: plain(files.html) } }),
    };
  });
  return new Response(JSON.stringify({ designs: list }), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
