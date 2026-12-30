import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Progressive enhancement: all content remains visible without JavaScript
 * and respects prefers-reduced-motion.
 */
export function initEditorialMotion(): void {
  if (typeof window === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)', () => {
    document.documentElement.classList.add('js-motion');

    // Above-the-fold hero elements: calm, unhurried entrance on load
    const heroGroups: Array<{ selector: string; rise: number; stagger: number }> = [
      {
        selector: '.k-hero .k-meta-bar, .k-hero__title, .k-hero__subtitle, .k-hero__actions',
        rise: 16,
        stagger: 0.16,
      },
      {
        selector: '.kw-hero .kw-meta-bar, .kw-hero__title, .kw-hero__meta > *',
        rise: 16,
        stagger: 0.16,
      },
      {
        selector: '.kd-hero .kd-meta-bar, .kd-hero__title, .kd-hero__meta > *',
        rise: 16,
        stagger: 0.16,
      },
    ];

    // Below-the-fold elements: gently scrubbed directly to scroll position
    const scrollSelectors = [
      // Home
      '.k-hero__figure',
      '.k-difference__header > *',
      '.k-compare__card',
      '.k-difference__cta',
      '.k-practice__title',
      '.k-pillar',
      '.k-closing .vl-container > *',

      // Workflow
      '.kw-hero__figure',
      '.kw-fits__figure',
      '.kw-method__intro > *',
      '.kw-step',
      '.kw-dark-band__header > *',
      '.kw-compare__card',
      '.kw-fits__header > *',
      '.kw-fits__item',
      '.kw-inside__title',
      '.kw-inside__item',
      '.kw-started__header > *',
      '.kw-install-panel',
      '.kw-closing .vl-container > *',

      // Documentation (Index, First Session, Workflows)
      '.kd-block > h2',
      '.kd-panel',
      '.kd-prompt',
      '.kd-prompt-box',
      '.kd-row',
      '.kd-link-list li',
      '.kd-exchange__card',
      '.kd-steps-dl > div',
      '.kd-takeaway',

      // Shared Footer
      '.editorial-footer__top',
      '.editorial-footer__wordmark',
    ].join(', ');

    const context = gsap.context(() => {
      // 1. Calm hero load entrance
      for (const { selector, rise, stagger } of heroGroups) {
        const elements = gsap.utils.toArray<HTMLElement>(selector);
        if (!elements.length) continue;

        gsap.fromTo(
          elements,
          { autoAlpha: 0, y: rise },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.5,
            stagger,
            ease: 'power2.out',
            clearProps: 'transform,opacity,visibility',
          },
        );
      }

      // 2. Scroll-linked horizontal hairline draws (--rule-scale: 0 -> 1)
      for (const marker of gsap.utils.toArray<HTMLElement>('.k-section-marker, .kw-section-marker')) {
        gsap.fromTo(
          marker,
          { '--rule-scale': 0 },
          {
            '--rule-scale': 1,
            ease: 'none',
            scrollTrigger: {
              trigger: marker,
              start: 'top 98%',
              end: 'top 78%',
              scrub: 0.9,
            },
          },
        );
      }

      // 3. First Session diagram: scrubbed step-by-step reveal as you read
      for (const diagram of gsap.utils.toArray<HTMLElement>('.kd-diagram')) {
        const tracks = diagram.querySelectorAll<HTMLElement>('.kd-diagram__track');
        const viewport = diagram.querySelector<HTMLElement>('.kd-diagram__viewport');
        const overflow = diagram.querySelector<HTMLElement>('.kd-diagram__overflow');
        if (!tracks.length) continue;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: diagram,
            start: 'top 94%',
            end: 'top 62%',
            scrub: 0.9,
          },
        });

        tl.fromTo(
          tracks,
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 1, stagger: 0.25, ease: 'none' },
        );

        if (viewport) {
          tl.fromTo(
            viewport,
            { autoAlpha: 0, scaleY: 0, transformOrigin: 'top center' },
            { autoAlpha: 1, scaleY: 1, duration: 1, ease: 'none' },
          );
        }

        if (overflow) {
          tl.fromTo(
            overflow,
            { autoAlpha: 0, y: 6 },
            { autoAlpha: 1, y: 0, duration: 0.8, ease: 'none' },
          );
        }
      }

      // 4. Below-the-fold sections flow gently with scroll and reach full opacity early
      for (const element of gsap.utils.toArray<HTMLElement>(scrollSelectors)) {
        const isFooter = Boolean(element.closest('.editorial-footer'));
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 20 },
          {
            autoAlpha: 1,
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: element,
              start: 'top 98%',
              end: isFooter ? 'bottom bottom' : 'top 78%',
              scrub: 0.9,
            },
          },
        );
      }
    });

    return () => context.revert();
  });

  window.addEventListener('pagehide', () => media.revert(), { once: true });
}

/** Reveal the quiet "↑ Top" corner link only after scrolling past the masthead. */
function initBackToTop(): void {
  if (typeof window === 'undefined') return;
  const link = document.querySelector<HTMLAnchorElement>('.back-to-top');
  if (!link) return;

  let ticking = false;
  const update = () => {
    const show = window.scrollY > 480;
    link.classList.toggle('is-visible', show);
    link.setAttribute('aria-hidden', String(!show));
    link.tabIndex = show ? 0 : -1;
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    },
    { passive: true },
  );
  update();
}

initEditorialMotion();
initBackToTop();
