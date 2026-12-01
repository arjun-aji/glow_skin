import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let activeContext: gsap.Context | null = null;

/**
 * Splits a heading element's text nodes into word spans while preserving
 * nested inline elements (e.g., <em class="text-gold">) and <br> line breaks.
 */
function splitHeadingWords(el: HTMLElement): HTMLElement[] {
  if (el.dataset.splitDone === 'true') {
    return Array.from(el.querySelectorAll<HTMLElement>('.split-word'));
  }

  const fullText = el.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  if (fullText && !el.getAttribute('aria-label')) {
    el.setAttribute('aria-label', fullText);
  }

  const words: HTMLElement[] = [];

  const processNode = (node: Node, targetParent: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent ?? '';
      const tokens = text.split(/(\s+)/);
      for (const token of tokens) {
        if (!token) continue;
        if (/^\s+$/.test(token)) {
          targetParent.appendChild(document.createTextNode(' '));
        } else {
          const wrap = document.createElement('span');
          wrap.className = 'split-word-wrap';
          wrap.setAttribute('aria-hidden', 'true');

          const inner = document.createElement('span');
          inner.className = 'split-word';
          inner.textContent = token;

          wrap.appendChild(inner);
          targetParent.appendChild(wrap);
          words.push(inner);
        }
      }
      return;
    }

    if (node.nodeType === Node.ELEMENT_NODE) {
      const elem = node as HTMLElement;
      if (elem.tagName === 'BR') {
        targetParent.appendChild(elem.cloneNode(false));
        return;
      }
      const clone = elem.cloneNode(false) as HTMLElement;
      clone.setAttribute('aria-hidden', 'true');
      for (const child of Array.from(elem.childNodes)) {
        processNode(child, clone);
      }
      targetParent.appendChild(clone);
    }
  };

  const fragment = document.createDocumentFragment();
  for (const child of Array.from(el.childNodes)) {
    processNode(child, fragment);
  }

  el.innerHTML = '';
  el.appendChild(fragment);
  el.dataset.splitDone = 'true';
  return words;
}

/**
 * Initializes all GSAP + ScrollTrigger animations inside a single gsap.context().
 * Exits immediately when prefers-reduced-motion is enabled.
 */
export function initAnimations(): void {
  cleanupAnimations();

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll<HTMLElement>('[data-animate-card]').forEach((card) => {
      card.classList.add('is-revealed', 'is-interactive');
    });
    return;
  }

  activeContext = gsap.context(() => {
    // 1. Hero Entrance (waits for preloader lift if present so user sees the reveal)
    const heroScope = document.querySelector<HTMLElement>('[data-hero-section]');
    if (heroScope) {
      const heroTl = gsap.timeline({
        paused: !window.__glowPreloaderDone && !!document.querySelector('[data-preloader]'),
        defaults: { ease: 'power3.out' },
      });

      if (heroTl.paused()) {
        const playHero = () => heroTl.play(0);
        window.addEventListener('glow:preloader-done', playHero, { once: true });
      }

      const heroEyebrow = heroScope.querySelector<HTMLElement>('[data-animate="eyebrow"]');
      if (heroEyebrow) {
        const lines = heroEyebrow.querySelectorAll<HTMLElement>('.eyebrow-line');
        heroTl.from(lines, { scaleX: 0, opacity: 0, duration: 0.65, clearProps: 'transform,opacity' }, 0.04);
        heroTl.from(heroEyebrow, { y: 16, opacity: 0, duration: 0.65, clearProps: 'transform,opacity' }, 0.04);
      }

      const heroHeading = heroScope.querySelector<HTMLElement>('h1[data-animate="text"]');
      if (heroHeading) {
        const words = splitHeadingWords(heroHeading);
        heroTl.from(
          words,
          { y: 40, opacity: 0, duration: 0.9, stagger: 0.08, clearProps: 'transform,opacity,willChange' },
          0.1
        );
      }

      const heroParagraph = heroScope.querySelector<HTMLElement>('p[data-animate="text"]');
      if (heroParagraph) {
        heroTl.from(heroParagraph, { y: 24, opacity: 0, duration: 0.8, clearProps: 'transform,opacity' }, 0.34);
      }

      const heroActions = heroScope.querySelectorAll<HTMLElement>('[data-hero-fade]');
      if (heroActions.length) {
        heroTl.from(
          heroActions,
          { y: 20, opacity: 0, duration: 0.7, stagger: 0.1, clearProps: 'transform,opacity' },
          0.46
        );
      }

      const heroVisuals = heroScope.querySelectorAll<HTMLElement>('[data-hero-visual]');
      if (heroVisuals.length) {
        heroTl.from(
          heroVisuals,
          {
            y: 44,
            opacity: 0,
            scale: 0.97,
            duration: 0.9,
            stagger: 0.14,
            clearProps: 'transform,opacity',
          },
          0.2
        );
      }

      // Start ambient floating loop (+/- 6px) only after entrance completes so tweens never conflict
      heroTl.eventCallback('onComplete', () => {
        activeContext?.add(() => {
          const floaters = heroScope.querySelectorAll<HTMLElement>('[data-hero-float]');
          floaters.forEach((floater, idx) => {
            gsap.to(floater, {
              y: idx % 2 === 0 ? -6 : 6,
              duration: 3.6 + idx * 0.45,
              ease: 'sine.inOut',
              yoyo: true,
              repeat: -1,
            });
          });
        });
      });
    }

    // 2. Scroll-triggered Eyebrows & Section Headings / Paragraphs
    document.querySelectorAll<HTMLElement>('[data-animate-header]').forEach((header) => {
      if (header.closest('[data-hero-section]')) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: header,
          start: 'top 86%',
          once: true,
        },
        defaults: { ease: 'power3.out' },
      });

      const eyebrow = header.querySelector<HTMLElement>('[data-animate="eyebrow"]');
      if (eyebrow) {
        const lines = eyebrow.querySelectorAll<HTMLElement>('.eyebrow-line');
        if (lines.length) {
          tl.from(lines, { scaleX: 0, opacity: 0, duration: 0.65, clearProps: 'transform,opacity' }, 0);
        }
        tl.from(eyebrow, { y: 16, opacity: 0, duration: 0.65, clearProps: 'transform,opacity' }, 0);
      }

      const headings = header.querySelectorAll<HTMLElement>(
        'h1[data-animate="text"], h2[data-animate="text"], h3[data-animate="text"]'
      );
      headings.forEach((heading) => {
        const words = splitHeadingWords(heading);
        tl.from(
          words,
          { y: 40, opacity: 0, duration: 0.9, stagger: 0.08, clearProps: 'transform,opacity,willChange' },
          0.08
        );
      });

      const paragraphs = header.querySelectorAll<HTMLElement>('p[data-animate="text"]');
      if (paragraphs.length) {
        tl.from(
          paragraphs,
          { y: 24, opacity: 0, duration: 0.8, stagger: 0.1, clearProps: 'transform,opacity' },
          0.3
        );
      }
    });

    // Standalone [data-animate="text"] elements outside [data-animate-header] or Hero
    document.querySelectorAll<HTMLElement>('[data-animate="text"]').forEach((el) => {
      if (el.closest('[data-hero-section]') || el.closest('[data-animate-header]')) return;

      const isHeading = /^H[1-6]$/.test(el.tagName);
      if (isHeading) {
        const words = splitHeadingWords(el);
        gsap.from(words, {
          y: 40,
          opacity: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity,willChange',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      } else {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      }
    });

    // 3. Scroll-triggered Card & Row Groups (shadow rises cleanly on GSAP timeline)
    document.querySelectorAll<HTMLElement>('[data-animate-group]').forEach((group) => {
      const cards = group.querySelectorAll<HTMLElement>('[data-animate-card]');
      if (!cards.length) return;

      cards.forEach((card) => card.classList.add('neu-pending'));

      const groupTl = gsap.timeline({
        scrollTrigger: {
          trigger: group,
          start: 'top 85%',
          once: true,
        },
      });

      cards.forEach((card, index) => {
        groupTl.from(
          card,
          {
            y: 50,
            opacity: 0,
            scale: 0.97,
            duration: 0.8,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            onStart: () => {
              card.classList.remove('neu-pending');
              card.classList.add('is-revealed');
            },
            onComplete: () => {
              card.classList.add('is-interactive');
            },
          },
          index * 0.12
        );
      });
    });

    // 4. Gentle Image Scale (1.08 -> 1) inside frames on scroll
    document.querySelectorAll<HTMLElement>('[data-animate-image]').forEach((imgWrap) => {
      const img = imgWrap.querySelector('img') ?? imgWrap;
      gsap.fromTo(
        img,
        { scale: 1.08 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: imgWrap,
            start: 'top bottom',
            end: 'center center',
            scrub: 0.5,
          },
        }
      );
    });
  });

  // Recalculate trigger offsets after custom webfonts finish rendering
  document.fonts?.ready.then(() => {
    if (activeContext) {
      ScrollTrigger.refresh();
    }
  });
}

export function cleanupAnimations(): void {
  if (activeContext) {
    activeContext.revert();
    activeContext = null;
  }
  ScrollTrigger.getAll().forEach((st) => st.kill());
}

if (typeof document !== 'undefined') {
  const boot = () => initAnimations();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
  document.addEventListener('astro:page-load', boot);
  document.addEventListener('astro:before-swap', cleanupAnimations);
  window.addEventListener('pagehide', cleanupAnimations);
}
