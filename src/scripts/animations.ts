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
 * Initializes all GSAP + ScrollTrigger animations.
 * Uses a single gsap.context() for clean teardown on navigation and
 * exits immediately if the user prefers reduced motion.
 */
export function initAnimations(): void {
  cleanupAnimations();

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    document.querySelectorAll<HTMLElement>('[data-animate-card]').forEach((card) => {
      card.classList.add('is-revealed', 'is-interactive');
    });
    return;
  }

  activeContext = gsap.context(() => {
    // 1. Hero Entrance (runs immediately on page load)
    const heroScope = document.querySelector<HTMLElement>('[data-hero-section]');
    if (heroScope) {
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      const heroEyebrow = heroScope.querySelector<HTMLElement>('[data-animate="eyebrow"]');
      if (heroEyebrow) {
        const lines = heroEyebrow.querySelectorAll<HTMLElement>('.eyebrow-line');
        heroTl.from(lines, { scaleX: 0, opacity: 0, duration: 0.65 }, 0.05);
        heroTl.from(heroEyebrow, { y: 16, opacity: 0, duration: 0.65 }, 0.05);
      }

      const heroHeading = heroScope.querySelector<HTMLElement>('h1[data-animate="text"]');
      if (heroHeading) {
        const words = splitHeadingWords(heroHeading);
        heroTl.from(
          words,
          { y: 40, opacity: 0, duration: 0.9, stagger: 0.08, clearProps: 'transform' },
          0.12
        );
      }

      const heroParagraph = heroScope.querySelector<HTMLElement>('p[data-animate="text"]');
      if (heroParagraph) {
        heroTl.from(heroParagraph, { y: 24, opacity: 0, duration: 0.8 }, 0.38);
      }

      const heroActions = heroScope.querySelectorAll<HTMLElement>('[data-hero-fade]');
      if (heroActions.length) {
        heroTl.from(
          heroActions,
          { y: 20, opacity: 0, duration: 0.7, stagger: 0.1, clearProps: 'transform' },
          0.5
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
            duration: 0.95,
            stagger: 0.16,
            clearProps: 'transform,opacity',
            onComplete: () => {
              heroVisuals.forEach((el) => el.classList.add('is-revealed'));
            },
          },
          0.22
        );
      }

      // Gentle ambient floating loop (+/- 6px) after entrance
      const floaters = heroScope.querySelectorAll<HTMLElement>('[data-hero-float]');
      floaters.forEach((floater, idx) => {
        gsap.to(floater, {
          y: idx % 2 === 0 ? -6 : 6,
          duration: 3.4 + idx * 0.45,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          delay: 1.15 + idx * 0.2,
        });
      });
    }

    // 2. Scroll-triggered Eyebrows & Section Headings / Paragraphs (data-animate="text")
    const scrollHeaders = document.querySelectorAll<HTMLElement>('[data-animate-header]');
    scrollHeaders.forEach((header) => {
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
          tl.from(lines, { scaleX: 0, opacity: 0, duration: 0.65 }, 0);
        }
        tl.from(eyebrow, { y: 16, opacity: 0, duration: 0.65 }, 0);
      }

      const headings = header.querySelectorAll<HTMLElement>(
        'h1[data-animate="text"], h2[data-animate="text"], h3[data-animate="text"]'
      );
      headings.forEach((heading) => {
        const words = splitHeadingWords(heading);
        tl.from(
          words,
          { y: 40, opacity: 0, duration: 0.9, stagger: 0.08, clearProps: 'transform' },
          0.1
        );
      });

      const paragraphs = header.querySelectorAll<HTMLElement>('p[data-animate="text"]');
      if (paragraphs.length) {
        tl.from(
          paragraphs,
          { y: 24, opacity: 0, duration: 0.8, stagger: 0.1, clearProps: 'transform' },
          0.32
        );
      }
    });

    // Standalone [data-animate="text"] elements not inside [data-animate-header] or Hero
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
          clearProps: 'transform',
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
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      }
    });

    // 3. Scroll-triggered Card & Row Groups (neumorphic shadow raises on reveal)
    document.querySelectorAll<HTMLElement>('[data-animate-group]').forEach((group) => {
      const cards = group.querySelectorAll<HTMLElement>('[data-animate-card]');
      if (!cards.length) return;

      cards.forEach((card) => card.classList.add('neu-pending'));

      gsap.from(cards, {
        y: 50,
        opacity: 0,
        scale: 0.97,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: group,
          start: 'top 84%',
          once: true,
          onEnter: () => {
            cards.forEach((card, i) => {
              window.setTimeout(() => {
                card.classList.remove('neu-pending');
                card.classList.add('is-revealed');
              }, i * 120);
            });
          },
        },
        onComplete: () => {
          cards.forEach((card) => {
            card.classList.remove('neu-pending');
            card.classList.add('is-revealed', 'is-interactive');
          });
        },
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
            scrub: 0.6,
          },
        }
      );
    });
  });
}

export function cleanupAnimations(): void {
  if (activeContext) {
    activeContext.revert();
    activeContext = null;
  }
  ScrollTrigger.getAll().forEach((st) => st.kill());
}

// Auto-initialize and clean up cleanly across standard loads and Astro navigation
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
