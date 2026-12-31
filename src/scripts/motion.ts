/*
 * Interaction and scroll motion. Everything here is an enhancement: the
 * page is complete without it, and nothing runs when the visitor has asked
 * for reduced motion. Hover effects run only for fine pointers (mouse, pen).
 */

const motionOk = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const root = document.documentElement;

/* ------------------------------------------------------------------ */
/* Pause control for continuous animations (WCAG 2.2.2)               */
/* ------------------------------------------------------------------ */

const PAUSE_KEY = 'motion-paused';
const pauseButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-motion-toggle]'));

const setPaused = (paused: boolean) => {
  root.classList.toggle('motion-paused', paused);
  pauseButtons.forEach((b) => {
    b.setAttribute('aria-pressed', String(paused));
    const label = b.querySelector('[data-motion-label]');
    if (label) label.textContent = paused ? 'Play motion' : 'Pause motion';
  });
  try {
    localStorage.setItem(PAUSE_KEY, paused ? '1' : '0');
  } catch {
    /* storage unavailable: the choice lasts for this page only */
  }
};

pauseButtons.forEach((b) => {
  /* The control only matters when something is moving. */
  b.hidden = !motionOk;
  b.addEventListener('click', () => setPaused(!root.classList.contains('motion-paused')));
});
setPaused(root.classList.contains('motion-paused'));

/* ------------------------------------------------------------------ */
/* Scroll reveal with staggered children                              */
/* ------------------------------------------------------------------ */

const countUp = (el: HTMLElement) => {
  const target = Number(el.dataset['count']);
  const suffix = el.dataset['suffix'] ?? '';
  if (!Number.isFinite(target)) return;
  const format = new Intl.NumberFormat('en');
  const duration = Math.min(1600, 500 + target * 6);
  const start = performance.now();
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 4);
    el.textContent = format.format(Math.round(target * eased)) + suffix;
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

if (motionOk && 'IntersectionObserver' in window) {
  const show = (el: Element) => {
    el.classList.add('reveal-in');
    el.classList.remove('reveal-pending');
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        show(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0, rootMargin: '0px 0px -8% 0px' },
  );

  const pending = Array.from(document.querySelectorAll<HTMLElement>('.reveal')).filter(
    (el) => el.getBoundingClientRect().top > window.innerHeight * 0.92,
  );
  pending.forEach((el) => {
    el.classList.add('reveal-pending');
    observer.observe(el);
  });

  /* Safety net: at the bottom of the page, reveal anything still hidden. */
  const revealAll = () => {
    if (window.innerHeight + window.scrollY < root.scrollHeight - 2) return;
    pending.forEach((el) => {
      show(el);
      observer.unobserve(el);
    });
    window.removeEventListener('scroll', revealAll);
  };
  window.addEventListener('scroll', revealAll, { passive: true });

  /* Numbers count up the first time they scroll into view. */
  const counters = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        countUp(entry.target as HTMLElement);
        counters.unobserve(entry.target);
      });
    },
    { threshold: 0.6 },
  );
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => counters.observe(el));
}

/* ------------------------------------------------------------------ */
/* Pointer effects (mouse and pen only)                               */
/* ------------------------------------------------------------------ */

if (motionOk && finePointer) {
  /* Cursor spotlight on cards and on the hero grid. */
  document.addEventListener(
    'pointermove',
    (e) => {
      const target = e.target instanceof Element ? e.target : null;
      const spot = target?.closest<HTMLElement>('.spotlight, [data-hero]');
      if (!spot) return;
      const r = spot.getBoundingClientRect();
      spot.style.setProperty('--mx', `${e.clientX - r.left}px`);
      spot.style.setProperty('--my', `${e.clientY - r.top}px`);
    },
    { passive: true },
  );

  /* 3D tilt with a soft glare on screenshots. */
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
    let frame = 0;
    el.addEventListener('pointermove', (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        el.style.setProperty('--ry', `${(x - 0.5) * 7}deg`);
        el.style.setProperty('--rx', `${(0.5 - y) * 5}deg`);
        el.style.setProperty('--gx', `${x * 100}%`);
        el.style.setProperty('--gy', `${y * 100}%`);
        el.dataset['tilting'] = 'true';
      });
    });
    el.addEventListener('pointerleave', () => {
      cancelAnimationFrame(frame);
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
      delete el.dataset['tilting'];
    });
  });

  /* Magnetic primary buttons: they lean slightly toward the cursor. */
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      el.style.setProperty('--tx', `${dx * 5}px`);
      el.style.setProperty('--ty', `${dy * 4}px`);
    });
    el.addEventListener('pointerleave', () => {
      el.style.setProperty('--tx', '0px');
      el.style.setProperty('--ty', '0px');
    });
  });
}
