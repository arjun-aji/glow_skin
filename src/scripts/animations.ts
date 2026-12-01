import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { applyPerfTier } from './perf';

gsap.registerPlugin(ScrollTrigger);
gsap.config({ force3D: true });
gsap.ticker.lagSmoothing(500, 33);

ScrollTrigger.config({ ignoreMobileResize: true });
ScrollTrigger.normalizeScroll(false);

let activeContext: gsap.Context | null = null;
let cleanupExtras: Array<() => void> = [];

/**
 * Lightweight word splitter for headings only (h1 / h2).
 * Preserves inline tags (<em class="text-gold">) and <br>, and returns
 * a revert callback that restores original markup once animation finishes.
 */
function splitHeadingWords(el: HTMLElement): {
  words: HTMLElement[];
  revert: () => void;
} {
  const originalHtml = el.innerHTML;
  const fullText = el.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  if (fullText && !el.getAttribute('aria-label')) {
    el.setAttribute('aria-label', fullText);
  }

  const words: HTMLElement[] = [];

  const walk = (node: Node, target: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const tokens = (node.textContent ?? '').split(/(\s+)/);
      for (const token of tokens) {
        if (!token) continue;
        if (/^\s+$/.test(token)) {
          target.appendChild(document.createTextNode(' '));
        } else {
          const wrap = document.createElement('span');
          wrap.className = 'split-word-wrap';
          wrap.setAttribute('aria-hidden', 'true');

          const inner = document.createElement('span');
          inner.className = 'split-word';
          inner.textContent = token;

          wrap.appendChild(inner);
          target.appendChild(wrap);
          words.push(inner);
        }
      }
      return;
    }

    if (node.nodeType === Node.ELEMENT_NODE) {
      const elem = node as HTMLElement;
      if (elem.tagName === 'BR') {
        target.appendChild(elem.cloneNode(false));
        return;
      }
      const clone = elem.cloneNode(false) as HTMLElement;
      clone.setAttribute('aria-hidden', 'true');
      for (const child of Array.from(elem.childNodes)) {
        walk(child, clone);
      }
      target.appendChild(clone);
    }
  };

  const frag = document.createDocumentFragment();
  for (const child of Array.from(el.childNodes)) {
    walk(child, frag);
  }

  el.innerHTML = '';
  el.appendChild(frag);
  // Parent heading becomes visible while individual split words hold initial transform/opacity
  el.style.opacity = '1';
  el.style.transform = 'none';

  const revert = () => {
    el.innerHTML = originalHtml;
    el.style.opacity = '';
    el.style.transform = '';
    el.classList.add('is-revealed');
    el.removeAttribute('data-reveal');
  };

  return { words, revert };
}

function showAllImmediately(): void {
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    el.style.opacity = '1';
    el.style.transform = 'none';
    el.classList.add('is-revealed', 'is-interactive');
  });
}

export function initAnimations(): void {
  cleanupAnimations();

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    showAllImmediately();
    return;
  }

  const tier = applyPerfTier();
  const isLow = tier === 'low';

  const cfg = {
    distance: isLow ? 20 : 44,
    cardDuration: isLow ? 0.55 : 0.8,
    textDuration: isLow ? 0.55 : 0.85,
    stagger: isLow ? 0.05 : 0.1,
    wordStagger: isLow ? 0.05 : 0.08,
    ease: isLow ? 'power2.out' : 'power3.out',
    cardScale: isLow ? 1 : 0.97,
    enableParallax: !isLow,
    enableFloat: !isLow,
  };

  activeContext = gsap.context(() => {
    // 1. Hero Entrance (waits for preloader lift if active)
    const heroScope = document.querySelector<HTMLElement>('[data-hero-section]');
    if (heroScope) {
      const heroPendingPreloader =
        !window.__glowPreloaderDone && !!document.querySelector('[data-preloader]');

      const heroTl = gsap.timeline({
        paused: heroPendingPreloader,
        defaults: { ease: cfg.ease },
      });

      if (heroPendingPreloader) {
        const playHero = () => heroTl.play(0);
        window.addEventListener('glow:preloader-done', playHero, { once: true });
        cleanupExtras.push(() => window.removeEventListener('glow:preloader-done', playHero));
      }

      const heroLines = heroScope.querySelectorAll<HTMLElement>('[data-reveal="line"]');
      if (heroLines.length) {
        heroTl.to(
          heroLines,
          {
            scaleX: 1,
            opacity: 1,
            duration: isLow ? 0.45 : 0.6,
            onStart: () => {
              heroLines.forEach((el) => {
                el.style.willChange = 'transform, opacity';
                el.classList.add('is-revealed');
              });
            },
            onComplete: () => {
              heroLines.forEach((el) => {
                el.style.willChange = 'auto';
                el.removeAttribute('data-reveal');
              });
            },
            clearProps: 'transform,opacity',
          },
          0.02
        );
      }

      const heroHeading = heroScope.querySelector<HTMLElement>('h1[data-reveal="text"]');
      if (heroHeading) {
        const { words, revert } = splitHeadingWords(heroHeading);
        gsap.set(words, { y: cfg.distance, opacity: 0 });
        heroTl.to(
          words,
          {
            y: 0,
            opacity: 1,
            duration: cfg.textDuration,
            stagger: cfg.wordStagger,
            onStart: () => {
              words.forEach((w) => {
                w.style.willChange = 'transform, opacity';
              });
            },
            onComplete: () => {
              revert();
            },
          },
          0.06
        );
      }

      const heroFades = heroScope.querySelectorAll<HTMLElement>('[data-reveal="fade"]');
      if (heroFades.length) {
        heroTl.to(
          heroFades,
          {
            y: 0,
            opacity: 1,
            duration: isLow ? 0.5 : 0.7,
            stagger: cfg.stagger,
            onStart: () => {
              heroFades.forEach((el) => {
                el.style.willChange = 'transform, opacity';
                el.classList.add('is-revealed');
              });
            },
            onComplete: () => {
              heroFades.forEach((el) => {
                el.style.willChange = 'auto';
                el.removeAttribute('data-reveal');
              });
            },
            clearProps: 'transform,opacity',
          },
          0.22
        );
      }

      const heroVisuals = heroScope.querySelectorAll<HTMLElement>('[data-reveal="hero-visual"]');
      if (heroVisuals.length) {
        heroTl.to(
          heroVisuals,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: cfg.cardDuration,
            stagger: cfg.stagger,
            onStart: () => {
              heroVisuals.forEach((el) => {
                el.style.willChange = 'transform, opacity';
                el.classList.add('is-revealed');
              });
            },
            onComplete: () => {
              heroVisuals.forEach((el) => {
                el.style.willChange = 'auto';
                el.removeAttribute('data-reveal');
              });
            },
            clearProps: 'transform,opacity',
          },
          0.14
        );
      }

      // Ambient hero float ONLY on HIGH tier; paused off-screen & when tab hidden
      if (cfg.enableFloat) {
        heroTl.eventCallback('onComplete', () => {
          activeContext?.add(() => {
            const floaters = heroScope.querySelectorAll<HTMLElement>('[data-hero-float]');
            const floatTweens: gsap.core.Tween[] = [];

            floaters.forEach((floater, idx) => {
              const tween = gsap.to(floater, {
                y: idx % 2 === 0 ? -6 : 6,
                duration: 3.6 + idx * 0.45,
                ease: 'sine.inOut',
                yoyo: true,
                repeat: -1,
              });
              floatTweens.push(tween);
            });

            let inView = true;
            const syncFloat = () => {
              const active = inView && !document.hidden;
              floatTweens.forEach((t) => (active ? t.resume() : t.pause()));
            };

            const io = new IntersectionObserver(
              (entries) => {
                inView = entries[0]?.isIntersecting ?? true;
                syncFloat();
              },
              { threshold: 0.05 }
            );
            io.observe(heroScope);

            document.addEventListener('visibilitychange', syncFloat);

            cleanupExtras.push(() => {
              io.disconnect();
              document.removeEventListener('visibilitychange', syncFloat);
            });
          });
        });
      }
    }

    // 2. Scroll-triggered Section Headers (start: "top 88%", toggleActions, once: true)
    document.querySelectorAll<HTMLElement>('[data-animate-header]').forEach((header) => {
      if (header.closest('[data-hero-section]')) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: header,
          start: 'top 88%',
          toggleActions: 'play none none none',
          once: true,
        },
        defaults: { ease: cfg.ease },
      });

      const lines = header.querySelectorAll<HTMLElement>('[data-reveal="line"]');
      if (lines.length) {
        tl.to(
          lines,
          {
            scaleX: 1,
            opacity: 1,
            duration: isLow ? 0.45 : 0.6,
            onStart: () => {
              lines.forEach((el) => {
                el.style.willChange = 'transform, opacity';
                el.classList.add('is-revealed');
              });
            },
            onComplete: () => {
              lines.forEach((el) => {
                el.style.willChange = 'auto';
                el.removeAttribute('data-reveal');
              });
            },
            clearProps: 'transform,opacity',
          },
          0
        );
      }

      const fades = header.querySelectorAll<HTMLElement>('[data-reveal="fade"]');
      if (fades.length) {
        tl.to(
          fades,
          {
            y: 0,
            opacity: 1,
            duration: isLow ? 0.5 : 0.7,
            stagger: cfg.stagger,
            onStart: () => {
              fades.forEach((el) => {
                el.style.willChange = 'transform, opacity';
                el.classList.add('is-revealed');
              });
            },
            onComplete: () => {
              fades.forEach((el) => {
                el.style.willChange = 'auto';
                el.removeAttribute('data-reveal');
              });
            },
            clearProps: 'transform,opacity',
          },
          0.14
        );
      }

      const headings = header.querySelectorAll<HTMLElement>('h2[data-reveal="text"], h3[data-reveal="text"]');
      headings.forEach((heading) => {
        const { words, revert } = splitHeadingWords(heading);
        gsap.set(words, { y: cfg.distance, opacity: 0 });
        tl.to(
          words,
          {
            y: 0,
            opacity: 1,
            duration: cfg.textDuration,
            stagger: cfg.wordStagger,
            onStart: () => {
              words.forEach((w) => {
                w.style.willChange = 'transform, opacity';
              });
            },
            onComplete: () => {
              revert();
            },
          },
          0.06
        );
      });
    });

    // 3. Batched Card & Tile Reveals via ScrollTrigger.batch (capped at 6 per batch)
    const revealCards = gsap.utils.toArray<HTMLElement>('[data-reveal="card"]');
    if (revealCards.length) {
      if (isLow) {
        gsap.set(revealCards, { y: cfg.distance, scale: 1, opacity: 0 });
      }

      ScrollTrigger.batch(revealCards, {
        start: 'top 88%',
        batchMax: 6,
        once: true,
        onEnter: (batch) => {
          const targets = batch as HTMLElement[];
          gsap.to(targets, {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: cfg.cardDuration,
            stagger: cfg.stagger,
            ease: cfg.ease,
            onStart: () => {
              targets.forEach((card) => {
                card.style.willChange = 'transform, opacity';
                card.classList.add('is-revealed');
              });
            },
            onComplete: () => {
              targets.forEach((card) => {
                card.style.willChange = 'auto';
                card.removeAttribute('data-reveal');
                card.classList.add('is-interactive');
              });
            },
            clearProps: 'transform,opacity',
          });
        },
      });
    }

    // 4. Light Parallax on Overflow-Hidden Image Frames (HIGH tier only)
    if (cfg.enableParallax) {
      document.querySelectorAll<HTMLElement>('[data-animate-image]').forEach((frame) => {
        const img = frame.querySelector('img');
        if (!img) return;
        gsap.fromTo(
          img,
          { yPercent: -4, scale: 1.06 },
          {
            yPercent: 0,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: frame,
              start: 'top bottom',
              end: 'center center',
              scrub: 0.5,
            },
          }
        );
      });
    }

    // 5. Debounced resize refresh & post-image/font load refresh
    let resizeTimer: number | undefined;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 200);
    };
    window.addEventListener('resize', onResize, { passive: true });

    const onLoadRefresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoadRefresh, { once: true });

    cleanupExtras.push(() => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('load', onLoadRefresh);
    });
  });

  document.fonts?.ready.then(() => {
    if (activeContext) {
      ScrollTrigger.refresh();
    }
  });
}

export function cleanupAnimations(): void {
  cleanupExtras.forEach((fn) => fn());
  cleanupExtras = [];

  if (activeContext) {
    activeContext.revert();
    activeContext = null;
  }
  ScrollTrigger.getAll().forEach((st) => st.kill());
}

// Defer initialization until after first paint so LCP & FCP are never delayed
if (typeof document !== 'undefined') {
  const scheduleInit = () => {
    window.requestAnimationFrame(() => {
      initAnimations();
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', scheduleInit, { once: true });
  } else {
    scheduleInit();
  }

  document.addEventListener('astro:page-load', scheduleInit);
  document.addEventListener('astro:before-swap', cleanupAnimations);
  window.addEventListener('pagehide', cleanupAnimations);
}
