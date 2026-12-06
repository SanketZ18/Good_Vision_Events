import { animate, inView } from "motion";
import { useLayoutEffect, useRef } from "react";

const REVEAL_SELECTOR = [
  "[data-scroll-reveal]",
  "section:not([data-motion-static])",
  "[data-page-intro]",
  "section:not([data-motion-static]) h1",
  "section:not([data-motion-static]) h2",
  "section:not([data-motion-static]) h3",
  "section:not([data-motion-static]) h4",
  "section:not([data-motion-static]) p",
  "section:not([data-motion-static]) img:not([aria-hidden=\"true\"])",
  "section:not([data-motion-static]) article:not([data-motion-static])",
  "section:not([data-motion-static]) figure:not([data-motion-static])",
].join(",");

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const REVEAL_DISTANCE = 28;
const REVEAL_DURATION = 0.68;
const INITIAL_REVEAL_FALLBACK_DELAY = 5000;
const ANIMATION_FAILSAFE_DELAY = 1600;

function shouldSkip(element: HTMLElement) {
  return Boolean(
    element.closest(".hidden") ||
    element.getAttribute("aria-hidden") === "true" ||
    element.dataset.motionStatic !== undefined,
  );
}

function getStaggerDelay(element: HTMLElement) {
  const group = element.closest<HTMLElement>("[data-scroll-stagger]");
  if (!group) return 0;

  const items = Array.from(group.querySelectorAll<HTMLElement>("[data-stagger-item]"));
  const staggerItem = element.closest<HTMLElement>("[data-stagger-item]") || element;
  const index = items.indexOf(staggerItem);
  return index < 0 ? 0 : Math.min(index * 0.075, 0.36);
}

export function useScrollMotion(routeKey: string) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!scope || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const initialized = new WeakSet<HTMLElement>();
    const timers = new Set<number>();
    const cleanups: VoidFunction[] = [];
    const originalStyles = new Map<HTMLElement, { opacity: string; transform: string }>();

    const reveal = (element: HTMLElement) => {
      if (initialized.has(element) || shouldSkip(element)) return;
      initialized.add(element);
      originalStyles.set(element, {
        opacity: element.style.opacity,
        transform: element.style.transform,
      });

      element.style.opacity = "0";
      element.style.transform = `translate3d(0, ${REVEAL_DISTANCE}px, 0)`;

      const showImmediately = () => {
        element.style.opacity = "1";
        element.style.transform = "translate3d(0, 0, 0)";
      };

      try {
        const stopInView = inView(
          element,
          () => {
            const delay = getStaggerDelay(element);
            const controls = animate(
              element,
              { opacity: 1, y: 0 },
              {
                delay,
                duration: REVEAL_DURATION,
                ease: EASE_OUT,
              },
            );
            cleanups.push(() => controls.stop());

            const animationFallbackTimer = window.setTimeout(() => {
              showImmediately();
              timers.delete(animationFallbackTimer);
            }, ANIMATION_FAILSAFE_DELAY + delay * 1000);
            timers.add(animationFallbackTimer);
          },
          { amount: 0.14, margin: "0px 0px -80px 0px" },
        );
        cleanups.push(stopInView);

        const initialFallbackTimer = window.setTimeout(showImmediately, INITIAL_REVEAL_FALLBACK_DELAY);
        timers.add(initialFallbackTimer);
      } catch {
        showImmediately();
      }
    };

    const initializeAnimations = () => {
      scope.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach(reveal);

    };

    initializeAnimations();

    let frame: number | null = null;
    const observer = new MutationObserver(() => {
      if (frame !== null) return;
      frame = window.requestAnimationFrame(() => {
        frame = null;
        initializeAnimations();
      });
    });
    observer.observe(scope, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      if (frame !== null) window.cancelAnimationFrame(frame);
      timers.forEach((timer) => window.clearTimeout(timer));
      cleanups.forEach((cleanup) => cleanup());
      originalStyles.forEach((styles, element) => {
        element.style.opacity = styles.opacity;
        element.style.transform = styles.transform;
      });
    };
  }, [routeKey]);

  return scopeRef;
}
