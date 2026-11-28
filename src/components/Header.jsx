import { useEffect, useState } from 'react';

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

export default function Header({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const closeOnWideScreen = () => {
      if (window.innerWidth > 820) setMenuOpen(false);
    };

    document.addEventListener('keydown', closeOnEscape);
    window.addEventListener('resize', closeOnWideScreen);

    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      window.removeEventListener('resize', closeOnWideScreen);
    };
  }, []);

  return (
    <header className="sticky top-0 z-[100] w-full border-b border-line bg-white/95 backdrop-blur-[14px]">
      <div className="container mx-auto flex min-h-[72px] w-[min(1120px,calc(100%-48px))] items-center justify-between gap-6 max-sm2:w-[min(1120px,calc(100%-32px))]">
        <a className="inline-flex shrink-0 items-center gap-[11px] text-[19px] font-extrabold tracking-[-0.03em] text-ink max-sm2:text-[17px]" href="#home" aria-label="Mushtaq Ahammed — home">
          <span className="grid h-9 w-9 place-items-center rounded-[9px] bg-ink font-mono text-[13px] font-semibold tracking-[-0.04em] text-accent-light" aria-hidden="true">MA</span>
          <span className="brand-text">mushtaq<span className="text-accent">.</span>dev</span>
        </a>

        <button
          className="hidden h-[42px] w-[42px] flex-col items-center justify-between rounded-[10px] border border-line bg-surface p-[10px] max-nav:flex"
          type="button"
          aria-controls="primary-nav"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={`block h-[2px] w-full rounded-[2px] bg-ink-soft transition-[transform,opacity] duration-200 ${menuOpen ? 'translate-y-[7px] rotate-45' : ''}`}></span>
          <span className={`block h-[2px] w-full rounded-[2px] bg-ink-soft transition-opacity duration-200 ${menuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block h-[2px] w-full rounded-[2px] bg-ink-soft transition-[transform,opacity] duration-200 ${menuOpen ? '-translate-y-[7px] -rotate-45' : ''}`}></span>
        </button>

        <nav
          id="primary-nav"
          aria-label="Primary navigation"
          className={`flex items-center transition-[opacity,transform,visibility] duration-200 max-nav:absolute max-nav:left-4 max-nav:right-4 max-nav:top-[calc(100%-1px)] max-nav:flex-col max-nav:items-stretch max-nav:gap-0 max-nav:rounded-xl max-nav:border max-nav:border-line max-nav:bg-surface max-nav:p-3 max-nav:shadow-[0_18px_36px_rgba(15,23,42,0.12)] ${menuOpen ? 'max-nav:visible max-nav:translate-y-0 max-nav:opacity-100' : 'max-nav:invisible max-nav:-translate-y-2 max-nav:opacity-0'}`}
        >
          <ul className="flex items-center gap-7 max-nav:flex-col max-nav:items-stretch max-nav:gap-0">
            {links.map((link) => (
              <li key={link.href} className="max-nav:border-t max-nav:border-line first:max-nav:border-t-0">
                <a
                  className={`relative py-1.5 text-sm font-semibold text-ink-soft transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-accent after:transition-[width] after:duration-200 hover:text-accent hover:after:w-full max-nav:block max-nav:py-[11px] max-nav:after:hidden ${activeSection === link.href.slice(1) ? 'text-accent after:w-full' : ''}`}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
