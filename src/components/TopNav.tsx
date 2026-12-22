import { useEffect, useRef, useState } from 'react';
import { NAV_ITEMS, SITE, type SectionId } from '../data/content';
import { MenuIcon, CloseIcon, IconArrowUpRight } from './icons';

export function TopNav({ active }: { active: SectionId }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const outside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) close();
    };
    const desktop = matchMedia('(min-width: 62rem)');
    desktop.addEventListener('change', close);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      desktop.removeEventListener('change', close);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [open]);

  return (
    <header
      className="topnav"
      ref={header}
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onClick={(event) => {
        if ((event.target as Element).closest('a')) setOpen(false);
      }}
    >
      <div className="container bar">
        <a href="#home" aria-label="Maisam Abbas home">
          <img src="./favicon.svg" width="48" height="48" alt="" />
        </a>
        <button
          ref={toggle}
          className="toggle"
          aria-expanded={open}
          aria-controls="sections"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
        <nav id="sections" aria-label="Sections" className={open ? 'open' : ''}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? 'location' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a className="contact" href={`mailto:${SITE.email}`}>
          Get in touch <IconArrowUpRight size={16} />
        </a>
      </div>
    </header>
  );
}
