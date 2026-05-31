import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useGsapEffects() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.service-card').forEach((card, i) => {
        card.addEventListener('mouseenter', () => {
          gsap.to(card, { y: -10, scale: 1.02, duration: 0.3, ease: 'power2.out' });
        });
        card.addEventListener('mouseleave', () => {
          gsap.to(card, { y: 0, scale: 1, duration: 0.3, ease: 'power2.out' });
        });
      });

      gsap.utils.toArray<HTMLElement>('.feature-item').forEach((item) => {
        item.addEventListener('mouseenter', () => {
          gsap.to(item.querySelector('h3'), { color: '#fcc032', duration: 0.2 });
        });
        item.addEventListener('mouseleave', () => {
          gsap.to(item.querySelector('h3'), { color: '#ffffff', duration: 0.2 });
        });
      });

      gsap.utils.toArray<HTMLElement>('.faq-item').forEach((item) => {
        item.addEventListener('mouseenter', () => {
          gsap.to(item, { borderColor: 'rgb(68, 81, 155)', duration: 0.2 });
        });
        item.addEventListener('mouseleave', () => {
          gsap.to(item, { borderColor: 'rgb(221, 221, 221)', duration: 0.2 });
        });
      });

      gsap.utils.toArray<HTMLElement>('.cta-btn').forEach((btn) => {
        gsap.to(btn, {
          scale: 1.05,
          duration: 0.8,
          repeat: -1,
          yoyo: true,
          ease: 'power1.inOut',
        });
      });

      gsap.utils.toArray<HTMLElement>('.benefit-item').forEach((item, i) => {
        ScrollTrigger.create({
          trigger: item,
          start: 'top 85%',
          onEnter: () => {
            gsap.from(item.querySelector('.inline'), {
              scale: 0,
              rotation: -180,
              duration: 0.6,
              delay: i * 0.15,
              ease: 'back.out(1.7)',
            });
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.gallery-item').forEach((item, i) => {
        gsap.from(item, {
          scale: 0.8,
          opacity: 0,
          duration: 0.6,
          delay: i * 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);
}
