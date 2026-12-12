/**
 * Site-wide motion. Loaded on every page from BaseLayout.
 *
 * Everything here is skipped when the visitor asks for reduced motion
 * (prefers-reduced-motion: reduce). The `motion` class on <html> is set by an
 * inline script in BaseLayout before first paint, so content is never hidden
 * when scripts do not run.
 *
 *   Page transitions are pure CSS (cross-document View Transitions, see global.css).
 *
 *   1. Appear on scroll: text blocks, buttons and images fade and rise (images
 *      fade and settle from a slight zoom) as they enter the viewport.
 *   2. Hero parallax: on sections marked [data-parallax] the image stays put,
 *      the content scrolls at a slower speed and a dark overlay fades in.
 *   3. Footer curtain: the page slides up to uncover the footer, which sits
 *      fixed behind it. Only used when the footer fits in the viewport.
 *   4. maskIn(): the mask slide used by the product gallery and the
 *      Map / Photo switch.
 */

export const reducedMotion = (): boolean =>
  !document.documentElement.classList.contains('motion') ||
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const EASE_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)';
export const EASE_MASK = 'cubic-bezier(0.77, 0, 0.175, 1)';

/** Reveal an element with a mask that slides up from the bottom. */
export function maskIn(el: HTMLElement, duration = 800): Animation | null {
  if (reducedMotion()) return null;
  const img = el.querySelector('img');
  img?.animate([{ transform: 'scale(1.12)' }, { transform: 'scale(1)' }], { duration: duration + 300, easing: EASE_OUT });
  return el.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration, easing: EASE_MASK });
}

/* ---------- 1. Appear on scroll ---------- */

const TEXT = 'h1, h2, h3, h4, p, .label, form, ul, ol, dl, table, iframe';
const BLOCKS = 'a, button';

function setUpReveal() {
  // The footer is left out: the curtain reveal is its entrance.
  const scopes = Array.from(document.querySelectorAll<HTMLElement>('[data-page]'));
  const tagged: HTMLElement[] = [];

  // Elements this close to the end of the page could never cross the trigger line, so they are left as they are
  const lastLine = document.documentElement.scrollHeight - window.innerHeight * 0.1;
  const skip = (el: HTMLElement) =>
    el.closest('[data-parallax-media], [data-slide], [data-no-reveal]') !== null ||
    tagged.some((t) => t.contains(el)) ||
    el.getBoundingClientRect().top + window.scrollY > lastLine;

  scopes.forEach((scope) => {
    scope.querySelectorAll<HTMLElement>(`${TEXT}, ${BLOCKS}, img`).forEach((el) => {
      if (skip(el)) return;
      if (el.matches(BLOCKS)) {
        // Only links and buttons that sit on their own, not inline links in a sentence
        if (getComputedStyle(el).display === 'inline') return;
        if (el.closest(TEXT)) return;
      }
      if (el.matches('img')) {
        el.dataset.reveal = 'img';
      } else {
        el.dataset.reveal = '';
      }
      tagged.push(el);
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      const entering = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left);
      entering.forEach((entry, i) => {
        const el = entry.target as HTMLElement;
        el.style.setProperty('--reveal-delay', `${Math.min(i, 6) * 80}ms`);
        el.classList.add('is-in');
        observer.unobserve(el);
      });
    },
    { rootMargin: '0px 0px -8% 0px' }
  );

  // On the first page of a visit, wait until the splash loader starts to leave
  const start = () => tagged.forEach((el) => observer.observe(el));
  const root = document.documentElement;
  if (root.classList.contains('loader-on') && !root.classList.contains('loader-out')) {
    document.addEventListener('loader:out', start, { once: true });
  } else {
    start();
  }
}

/* ---------- 2. Hero parallax ---------- */

function setUpParallax() {
  const heroes = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]')).map((hero) => ({
    hero,
    media: hero.querySelector<HTMLElement>('[data-parallax-media]'),
    content: hero.querySelector<HTMLElement>('[data-parallax-content]'),
    dim: hero.querySelector<HTMLElement>('[data-parallax-dim]')
  }));
  if (!heroes.length) return;

  let ticking = false;
  const update = () => {
    ticking = false;
    heroes.forEach(({ hero, media, content, dim }) => {
      const rect = hero.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const scrolled = Math.max(0, -rect.top);
      const progress = Math.min(1, scrolled / rect.height);
      // Image pinned in place (moves down as fast as the page moves up)
      if (media) media.style.transform = `translate3d(0, ${scrolled}px, 0)`;
      // Content moves up at about half the scroll speed and fades slightly
      if (content) {
        content.style.transform = `translate3d(0, ${scrolled * 0.5}px, 0)`;
        content.style.opacity = String(1 - progress * 0.6);
      }
      if (dim) dim.style.opacity = String(progress * 0.85);
    });
  };

  const request = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  update();
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
}

/* ---------- 3. Footer curtain ---------- */

function setUpCurtain() {
  const footer = document.querySelector<HTMLElement>('.footer');
  if (!footer) return;
  const root = document.documentElement;
  const check = () => root.classList.toggle('has-curtain', footer.offsetHeight < window.innerHeight * 0.9);
  check();
  window.addEventListener('resize', check);
}

if (!reducedMotion()) {
  setUpCurtain();
  setUpReveal();
  setUpParallax();
}
