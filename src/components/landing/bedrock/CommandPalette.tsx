import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import type { LandingEntry } from './types';

function matches(entry: LandingEntry, query: string) {
  const hay = `${entry.title} ${entry.category}`.toLowerCase();
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  if (hay.includes(needle)) return true;
  let index = 0;
  for (const char of hay) {
    if (char === needle[index]) index += 1;
    if (index === needle.length) return true;
  }
  return false;
}

export default function CommandPalette({ entries }: { entries: LandingEntry[] }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const listId = useId();

  const results = useMemo(() => entries.filter((entry) => matches(entry, query)).slice(0, 8), [entries, query]);

  useEffect(() => {
    const openFrom = (event: Event) => {
      returnFocus.current = (event as CustomEvent<HTMLElement>).detail ?? document.activeElement as HTMLElement;
      setQuery('');
      setActive(0);
      setOpen(true);
    };
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        returnFocus.current = document.activeElement as HTMLElement;
        setQuery('');
        setActive(0);
        setOpen(true);
      }
    };
    window.addEventListener('landing-search', openFrom);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('landing-search', openFrom);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    inputRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  function close() {
    setOpen(false);
    returnFocus.current?.focus();
  }

  function onKeyDown(event: ReactKeyboardEvent) {
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((value) => (results.length ? (value + 1) % results.length : 0));
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((value) => (results.length ? (value - 1 + results.length) % results.length : 0));
    }
    if (event.key === 'Enter' && results[active]) {
      event.preventDefault();
      window.location.assign(results[active].href);
    }
    if (event.key === 'Tab') {
      const nodes = panelRef.current?.querySelectorAll<HTMLElement>('input, a, button');
      if (!nodes?.length) return;
      const list = [...nodes];
      const first = list[0];
      const last = list[list.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  if (!open) return null;

  return createPortal(
    <div className="palette-backdrop" onMouseDown={close}>
      <div
        className="palette"
        role="dialog"
        aria-modal="true"
        aria-label="Search the library"
        ref={panelRef}
        onMouseDown={(event) => event.stopPropagation()}
        onKeyDown={onKeyDown}
      >
        <label className="palette-input">
          <span className="sr" id={listId}>Search</span>
          <input
            ref={inputRef}
            value={query}
            placeholder="Search components and backgrounds"
            aria-controls={`${listId}-list`}
            aria-activedescendant={results[active] ? `${listId}-${results[active].slug}` : undefined}
            onChange={(event) => setQuery(event.target.value)}
          />
          <kbd>esc</kbd>
        </label>
        <ul id={`${listId}-list`} role="listbox" className="palette-list">
          {results.map((entry, index) => (
            <li key={entry.slug} role="presentation">
              <a
                id={`${listId}-${entry.slug}`}
                role="option"
                aria-selected={index === active}
                href={entry.href}
                className={index === active ? 'is-active' : undefined}
                onMouseEnter={() => setActive(index)}
              >
                {entry.image ? <img src={entry.image} alt="" width={56} height={40} /> : <span className="palette-blank" />}
                <span>
                  <strong>{entry.title}</strong>
                  <small>{entry.category}</small>
                </span>
                {entry.pro ? <em>Pro</em> : null}
              </a>
            </li>
          ))}
          {results.length === 0 ? <li className="palette-empty">No matches</li> : null}
        </ul>
        <footer>
          <span><kbd>↑</kbd><kbd>↓</kbd> move</span>
          <span><kbd>↵</kbd> open</span>
        </footer>
      </div>
    </div>,
    document.body,
  );
}
