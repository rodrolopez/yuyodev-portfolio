'use client';

import { useEffect } from 'react';

const targets = [
  ['.yd-footer-wordmark', 'footer'],
  ['.yd-footer-phrase, .yd-footer-links', 'text'],
  ['.yd-section-label span:last-child', 'line'],
  ['.yd-services-lead h2, .yd-services-lead p', 'text'],
  ['.yd-service summary', 'row'],
  ['.yd-marito-intro h2, .yd-marito-phrase, .yd-marito-description p, .yd-marito-description > a, .yd-marito-preview summary, .yd-marito-character', 'text'],
  ['.yd-about-layout h2, .yd-about-layout p', 'text'],
  ['.yd-architecture-photo, .yd-resilience-photo, .yd-gardening-photo', 'photo'],
  ['.yd-contact-intro h2, .yd-contact-intro > p, .yd-contact-details, .yd-contact-panel h3', 'text'],
] as const;

export default function LandingMotion() {
  useEffect(() => {
    const root = document.querySelector('.yd-home');
    if (!root || !('IntersectionObserver' in window)) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let cleanup = () => {};
    function setup() {
      cleanup();
      if (preference.matches || !root) return;
      const items: HTMLElement[] = [];
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.ydMotion = 'entered';
          observer.unobserve(entry.target);
        }
      }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
      for (const [selector, kind] of targets) {
        root.querySelectorAll<HTMLElement>(selector).forEach((el, index) => {
          items.push(el);
          // Never hide content already visible on hydration or anchor navigation.
          if (el.getBoundingClientRect().top < window.innerHeight) return;
          el.dataset.ydKind = kind;
          el.dataset.ydMotion = 'pending';
          el.style.setProperty('--yd-motion-delay', `${kind === 'row' ? index % 3 * 95 : 0}ms`);
          observer.observe(el);
        });
      }
      const photos = Array.from(root.querySelectorAll<HTMLElement>('.yd-editorial-photo'));
      let frame = 0;
      function update() {
        frame = 0;
        for (const photo of photos) {
          const rect = photo.getBoundingClientRect();
          if (rect.bottom < 0 || rect.top > window.innerHeight) continue;
          const progress = Math.max(-1, Math.min(1, (rect.top + rect.height / 2 - window.innerHeight / 2) / (window.innerHeight / 2 + rect.height / 2)));
          const direction = photo.classList.contains('yd-gardening-photo') ? -1 : 1;
          photo.style.setProperty('--yd-drift', `${progress * Math.min(36, rect.height * .05) * direction}px`);
        }
      }
      function schedule() { if (!frame) frame = requestAnimationFrame(update); }
      function revealOnFocus(event: FocusEvent) {
        if (!(event.target instanceof Element)) return;
        const el = event.target.closest<HTMLElement>('[data-yd-motion="pending"]');
        if (el) { el.dataset.ydMotion = 'entered'; observer.unobserve(el); }
      }
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule);
      root.addEventListener('focusin', revealOnFocus as EventListener);
      schedule();
      cleanup = () => {
        observer.disconnect(); cancelAnimationFrame(frame);
        window.removeEventListener('scroll', schedule);
        window.removeEventListener('resize', schedule);
        root.removeEventListener('focusin', revealOnFocus as EventListener);
        for (const item of items) { delete item.dataset.ydMotion; delete item.dataset.ydKind; item.style.removeProperty('--yd-motion-delay'); }
        for (const photo of photos) photo.style.removeProperty('--yd-drift');
      };
    }
    setup();
    preference.addEventListener('change', setup);
    return () => { preference.removeEventListener('change', setup); cleanup(); };
  }, []);
  return null;
}
