'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '@/lib/gsap';

declare global {
    interface Window {
        __lenis?: Lenis;
    }
}

// Scrolls to a selector or element, using Lenis when it is running so the motion stays continuous.
export function scrollToTarget(target: string | HTMLElement) {
    const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
    if (!el) return false;
    const lenis = window.__lenis;
    if (lenis) {
        lenis.scrollTo(el, { duration: 1.1 });
    } else {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    }
    return true;
}

// Inertial wheel scrolling (desktop only). Touch keeps native momentum; reduced motion keeps native scroll.
export default function SmoothScroll() {
    useEffect(() => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
        const fine = window.matchMedia('(pointer: fine)');
        if (reduce.matches || !fine.matches) return;

        const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1, syncTouch: false });
        window.__lenis = lenis;
        lenis.on('scroll', ScrollTrigger.update);
        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        const hashTarget = window.location.hash && document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
        let hashTimer: number | undefined;
        const alignToHash = () => {
            window.clearTimeout(hashTimer);
            window.removeEventListener('scrollend', alignToHash);
            if (hashTarget) lenis.scrollTo(hashTarget, { immediate: true, force: true });
        };
        if (hashTarget) {
            window.addEventListener('scrollend', alignToHash);
            hashTimer = window.setTimeout(alignToHash, 1500);
        }

        // Fonts shift line heights; re-measure pinned sections once they settle.
        document.fonts?.ready.then(() => ScrollTrigger.refresh());

        return () => {
            window.clearTimeout(hashTimer);
            window.removeEventListener('scrollend', alignToHash);
            gsap.ticker.remove(tick);
            lenis.destroy();
            delete window.__lenis;
        };
    }, []);

    return null;
}
