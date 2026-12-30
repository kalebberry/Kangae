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

      // 5. Home Hero terminal cycling through 3 scenarios with clean loop (Fig. 01)
      const terminal = document.querySelector<HTMLElement>('[data-kangae-terminal]');
      if (terminal) {
        const body = terminal.querySelector<HTMLElement>('.k-terminal__body');
        const titleEl = terminal.querySelector<HTMLElement>('.k-terminal__title');
        const replay = terminal.querySelector<HTMLButtonElement>('#k-term-replay');

        const scenarios: Array<{ title: string; lines: Array<[role: 'you' | 'kangae', text: string]> }> = [
          {
            title: '~/my-project — build · debug',
            lines: [
              ['you', 'Read .kangae/KANGAE.md and help me debug my login redirect.'],
              ['kangae', 'Before we edit anything — what URL do you expect after sign-in, and what actually happens?'],
              ['you', 'It flashes /dashboard, then bounces back to /login.'],
              ['kangae', 'What does your auth hook return on the very first render?'],
              ['you', 'Oh — user is null while loading is still true.'],
              ['kangae', 'There it is. Wait for loading to finish before redirecting — now you know why.'],
            ],
          },
          {
            title: '~/my-project — study · closures',
            lines: [
              ['you', 'Why does my for-loop with setTimeout log 3, 3, 3?'],
              ['kangae', 'What kind of variable declared i — function-scoped var or block-scoped let?'],
              ['you', 'It uses var. So they all share the same i?'],
              ['kangae', 'Exactly. When the timers run after the loop finishes, what value does i hold?'],
              ['you', 'It ended at 3 — so switching to let gives each step its own binding.'],
              ['kangae', 'Spot on. You just built the mental model for closures.'],
            ],
          },
          {
            title: '~/my-project — review · a11y',
            lines: [
              ['you', 'Review this dialog PR for accessibility. Separate bugs from preferences.'],
              ['kangae', 'Let’s check keyboard behavior first. Can you tell if Escape closes the dialog?'],
              ['you', 'No keydown listener in the diff.'],
              ['kangae', 'Good catch. Should focus also return to the trigger button on close?'],
              ['you', 'Yes — I’ll verify both with Tab and Escape before commenting.'],
              ['kangae', 'Verified concerns over guesses. That’s a stronger review.'],
            ],
          },
        ];

        const renderScenario = (idx: number) => {
          if (!body) return { steps: [] as HTMLElement[], cursor: null as HTMLElement | null };
          const scenario = scenarios[idx % scenarios.length];
          if (titleEl) titleEl.textContent = scenario.title;
          body.replaceChildren();

          const steps = scenario.lines.map(([role, text]) => {
            const row = document.createElement('div');
            row.className = `k-term-line ${role === 'kangae' ? 'k-term-line--ai' : 'k-term-line--user'}`;
            const roleSpan = document.createElement('span');
            roleSpan.className = 'k-term-role';
            roleSpan.textContent = role;
            const p = document.createElement('p');
            if (role === 'you') {
              const typer = document.createElement('span');
              typer.dataset.termType = text;
              typer.textContent = '';
              p.append(typer);
            } else {
              p.textContent = text;
            }
            row.append(roleSpan, p);
            body.append(row);
            return row;
          });

          const cursorRow = document.createElement('div');
          cursorRow.className = 'k-term-line k-term-line--cursor';
          cursorRow.setAttribute('aria-hidden', 'true');
          const promptRole = document.createElement('span');
          promptRole.className = 'k-term-role';
          promptRole.textContent = '>';
          const caret = document.createElement('span');
          caret.className = 'k-term-caret';
          cursorRow.append(promptRole, caret);
          body.append(cursorRow);

          return { steps, cursor: cursorRow };
        };

        let activeIndex = 0;
        let termTl: gsap.core.Timeline | null = null;

        const playScenario = (idx: number) => {
          termTl?.kill();
          activeIndex = idx % scenarios.length;
          const { steps, cursor } = renderScenario(activeIndex);

          const tl = gsap.timeline({ delay: 0.35 });
          if (body) gsap.set(body, { autoAlpha: 1 });
          gsap.set(steps, { autoAlpha: 0, y: 6 });
          if (cursor) gsap.set(cursor, { autoAlpha: 0 });

          steps.forEach((step, i) => {
            const typer = step.querySelector<HTMLElement>('[data-term-type]');
            const fullText = typer?.dataset.termType ?? '';

            if (typer && fullText) {
              const state = { chars: 0 };
              tl.to(step, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power2.out' }, i === 0 ? 0.15 : '+=0.65');
              tl.to(state, {
                chars: fullText.length,
                duration: Math.max(1.35, fullText.length * 0.045),
                ease: 'none',
                onUpdate: () => {
                  typer.textContent = fullText.slice(0, Math.round(state.chars));
                },
              });
            } else {
              tl.to(step, { autoAlpha: 1, y: 0, duration: 0.85, ease: 'power2.out' }, '+=0.85');
            }
          });

          if (cursor) {
            tl.to(cursor, { autoAlpha: 1, duration: 0.45, ease: 'power2.out' }, '+=0.35');
          }

          if (body) {
            tl.to(body, { autoAlpha: 0, duration: 1.0, ease: 'power2.inOut' }, '+=4.6');
          }

          tl.add(() => playScenario(activeIndex + 1));
          termTl = tl;
        };

        playScenario(0);
        replay?.addEventListener('click', () => playScenario(activeIndex + 1));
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
