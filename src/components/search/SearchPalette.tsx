import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import styles from './SearchPalette.module.css';

export type SearchEntry = {
  slug: string;
  title: string;
  category: string;
  href: string;
  image?: string;
  keywords: string[];
};

export default function SearchPalette({ entries }: { entries: SearchEntry[] }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [preview, setPreview] = useState<string | null>(null);
  const [box, setBox] = useState({ top: 72, left: 16 });
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const keyboard = useRef(false);
  const listId = useId();

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const list = !needle
      ? entries
      : entries.filter((item) => item.keywords.some((word) => word.includes(needle)) || item.title.toLowerCase().includes(needle));
    return list.slice(0, 12);
  }, [entries, query]);

  function place() {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const width = Math.min(640, window.innerWidth - 32);
    const left = Math.min(Math.max(16, rect.right - width), window.innerWidth - width - 16);
    setBox({ top: rect.bottom + 8, left });
  }

  function close(fromKeyboard: boolean) {
    setOpen(false);
    if (fromKeyboard) triggerRef.current?.focus();
    else triggerRef.current?.blur();
  }

  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      keyboard.current = true;
      const target = event.target as HTMLElement | null;
      const typing = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
      if (!open && !typing && (event.key === '/' || ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k'))) {
        event.preventDefault();
        setOpen(true);
      } else if (open && event.key === 'Escape') {
        event.preventDefault();
        close(true);
      }
    };
    const onPointer = () => { keyboard.current = false; };
    const onNav = () => { if (open) close(false); };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onPointer);
    document.addEventListener('nav-scrolled', onNav);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('nav-scrolled', onNav);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    place();
    setActive(0);
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (panelRef.current?.contains(target) || triggerRef.current?.contains(target)) return;
      close(false);
    };
    document.addEventListener('pointerdown', onPointer);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    const row = document.getElementById(`${listId}-${results[active]?.slug ?? ''}`);
    row?.scrollIntoView({ block: 'nearest' });
  }, [active, listId, results]);

  function choose(item: { href: string }) {
    window.location.href = item.href;
  }

  function onInputKey(event: KeyboardEvent) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const next = Math.min(results.length - 1, active + 1);
      setActive(next);
      setPreview(results[next]?.slug ?? null);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const next = Math.max(0, active - 1);
      setActive(next);
      setPreview(results[next]?.slug ?? null);
    } else if (event.key === 'Enter' && results[active]) {
      event.preventDefault();
      choose(results[active]);
    }
  }

  const panel = open ? (
    <div
      ref={panelRef}
      className={styles.dialog}
      role="dialog"
      aria-modal="true"
      aria-label="Search the library"
      style={{ top: box.top, left: box.left }}
    >
      <input
        ref={inputRef}
        role="combobox"
        aria-expanded="true"
        aria-controls={listId}
        aria-activedescendant={results[active] ? `${listId}-${results[active].slug}` : undefined}
        placeholder="Search components and backgrounds"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={onInputKey}
      />
      <ul id={listId} role="listbox">
        {results.length === 0 && <li className={styles.empty}>No results for '{query}'</li>}
        {results.map((item, index) => (
          <li key={item.slug}>
            <button
              id={`${listId}-${item.slug}`}
              type="button"
              role="option"
              aria-selected={index === active}
              onMouseEnter={() => { setActive(index); setPreview(item.slug); }}
              onMouseLeave={() => setPreview((current) => (current === item.slug ? null : current))}
              onClick={() => choose(item)}
            >
              <span className={styles.name}>{item.title}</span>
              <small>{item.category}</small>
              {preview === item.slug && item.image ? <img src={item.image} alt="" width={96} height={60} /> : null}
              <span className={styles.arrow} aria-hidden="true">↗</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  ) : null;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={styles.trigger}
        aria-label="Search the library"
        title="Search the library (/)"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <SearchIcon />
      </button>
      {panel && createPortal(panel, document.body)}
    </>
  );
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10.5 10.5 14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
