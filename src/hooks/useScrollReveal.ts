import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type AnimationVariant = 'fadeUp' | 'fadeLeft' | 'fadeRight' | 'scaleIn' | 'staggerFade';

interface UseScrollRevealOptions {
  variant?: AnimationVariant;
  delay?: number;
  duration?: number;
  stagger?: number;
  threshold?: number;
}

export function useScrollReveal<T extends HTMLElement>(options: UseScrollRevealOptions = {}) {
  const ref = useRef<T>(null!);
  const {
    variant = 'fadeUp',
    delay = 0,
    duration = 0.8,
    stagger = 0.15,
    threshold = 0.15,
  } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const fromVars: Record<AnimationVariant, gsap.TweenVars> = {
        fadeUp: { y: 60, opacity: 0 },
        fadeLeft: { x: -60, opacity: 0 },
        fadeRight: { x: 60, opacity: 0 },
        scaleIn: { scale: 0.85, opacity: 0 },
        staggerFade: { y: 40, opacity: 0 },
      };

      const children = el.querySelectorAll('[data-animate]');

      if (children.length > 0) {
        gsap.fromTo(
          children,
          fromVars[variant],
          {
            y: 0,
            x: 0,
            scale: 1,
            opacity: 1,
            duration,
            delay,
            stagger,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: `top bottom-=${threshold * 100}%`,
              toggleActions: 'play none none none',
            },
          }
        );
      } else {
        gsap.fromTo(
          el,
          fromVars[variant],
          {
            y: 0,
            x: 0,
            scale: 1,
            opacity: 1,
            duration,
            delay,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: `top bottom-=${threshold * 100}%`,
              toggleActions: 'play none none none',
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, [variant, delay, duration, stagger, threshold]);

  return ref;
}
