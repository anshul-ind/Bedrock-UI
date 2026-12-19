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
