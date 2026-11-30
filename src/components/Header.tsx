'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useTheme, setTheme } from './theme';

const links = [
  { href: '/#servicios', label: 'Servicios' },
  { href: '/#productos', label: 'Productos' },
  { href: '/#nosotros', label: 'Nosotros' },
  { href: '/#contacto', label: 'Contacto' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const pathname = usePathname();
  const [active, setActive] = useState('');
  const progressRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (pathname !== '/') return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const header = document.querySelector('.yd-header');
      const threshold = (header?.getBoundingClientRect().bottom ?? 0) + 32;
      const sections = links.map(({href}) => document.getElementById(href.slice(2)));
      let current = '';
      sections.forEach((section, index) => {
        if (section && section.getBoundingClientRect().top <= threshold) current = links[index].href;
      });
      const root = document.documentElement;
      if (sections[3] && window.scrollY > 0 && window.scrollY + window.innerHeight >= root.scrollHeight - 4) current = links[3].href;
      setActive(current);
      const distance = Math.max(0, root.scrollHeight - window.innerHeight);
      const progress = distance ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    const resize = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null;
    const main = document.getElementById('contenido');
    if (main) resize?.observe(main);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('hashchange', schedule);
    schedule();
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', schedule);
      resize?.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pathname]);
  return (
    <header className="yd-header">
      {pathname === "/" && <a className="yd-skip-link" href="#contenido">Saltar al contenido principal</a>}
      <nav className="yd-nav" aria-label="Navegación principal" onKeyDown={(event) => { if (event.key === 'Escape' && open) { setOpen(false); menuRef.current?.focus(); } }}>
        <Link href="/" className="yd-logo" onClick={() => setOpen(false)} aria-label="YuyoDev, inicio">
          <Image src="/yuyodev-logo.png" alt="" width={76} height={76} priority />
        </Link>
        <div className="yd-nav-controls">
          <button type="button" className="yd-theme-toggle" aria-label="Modo oscuro" aria-pressed={theme === 'dark'} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
            <svg className="yd-moon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M20.5 15A9 9 0 0 1 9 3.5 9 9 0 1 0 20.5 15Z" strokeLinejoin="round"/></svg>
            <svg className="yd-sun" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>
          </button>
        <button ref={menuRef} type="button" className="yd-menu-toggle" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open} aria-controls="yd-nav-links" onClick={() => setOpen(value => !value)}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
              {open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
            </svg>
          </button>
        </div>
        <div id="yd-nav-links" className={`yd-nav-links${open ? ' is-open' : ''}`}>
          {links.map(({href, label}) => <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={pathname === '/' && active === href ? 'location' : undefined}>{label}</Link>)}
        </div>
      </nav>
      <div className="yd-scroll-track" aria-hidden="true"><div ref={progressRef} className="yd-scroll-progress" /></div>
    </header>
  );
}
