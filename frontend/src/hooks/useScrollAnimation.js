import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useScrollAnimation = (animationType = 'fade-up', options = {}) => {
  const elementRef = useRef(null);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    let tween;

    const defaultConfig = {
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
      duration: 1,
      ease: 'power3.out',
    };

    const config = { ...defaultConfig, ...options };

    switch (animationType) {
      case 'fade-up':
        tween = gsap.fromTo(
          el,
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, ...config }
        );
        break;
      case 'fade-in':
        tween = gsap.fromTo(
          el,
          { opacity: 0 },
          { opacity: 1, ...config }
        );
        break;
      case 'scale-up':
        tween = gsap.fromTo(
          el,
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, ...config }
        );
        break;
      case 'stagger-children':
        // For staggered children, el is the container
        tween = gsap.fromTo(
          el.children,
          { opacity: 0, y: 30 },
          { 
            opacity: 1, 
            y: 0, 
            stagger: 0.15,
            ...config 
          }
        );
        break;
      default:
        tween = gsap.fromTo(
          el,
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, ...config }
        );
    }

    return () => {
      if (tween) {
        if (tween.scrollTrigger) {
          tween.scrollTrigger.kill();
        }
        tween.kill();
      }
    };
  }, [animationType, options]);

  return elementRef;
};
