import { useEffect, useRef, useState } from 'react';
import type { LandingEntry } from './types';

export default function SpotlightMenu({ items }: { items: LandingEntry[] }) {
  const [open, setOpen] = useState(false);
  const [box, setBox] = useState({ top: 64, right: 24 });
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOpen = () => setOpen((value) => !value);
    window.addEventListener('landing-spotlight', onOpen);
    return () => window.removeEventListener('landing-spotlight', onOpen);
  }, []);

  useEffect(() => {
    document.querySelector('[data-spotlight-trigger]')?.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (!open) return;
    const trigger = document.querySelector('[data-spotlight-trigger]');
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    setBox({ top: rect.bottom + 8, right: Math.max(16, window.innerWidth - rect.right) });
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onPointer = (event: MouseEvent) => {
      const target = event.target as Node;
      if (panelRef.current?.contains(target)) return;
      if ((target as Element).closest?.('[data-spotlight-trigger]')) return;
      setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onPointer);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onPointer);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="spotlight" ref={panelRef} role="dialog" aria-label="Featured and new" style={{ top: box.top, right: box.right }}>
      <p>Featured and new</p>
      <ul>
        {items.map((item) => (
          <li key={item.slug}>
            <a href={item.href}>
              {item.image ? <img src={item.image} alt="" width={48} height={32} /> : <span className="palette-blank" />}
              <span>
                <strong>{item.title}</strong>
                <small>{item.category}</small>
              </span>
            </a>
          </li>
        ))}
        {items.length === 0 ? <li className="palette-empty">Nothing new yet</li> : null}
      </ul>
    </div>
  );
}
