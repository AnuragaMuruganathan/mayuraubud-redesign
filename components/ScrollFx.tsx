"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Scroll-triggered reveals. Every tween runs once, only on transform/opacity/clip-path,
 * and stays inside its own section (headings move inside their clipped line boxes).
 */
export default function ScrollFx() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        frames: "(min-width: 1024px) and (min-height: 600px)",
      },
      (ctx) => {
      const { motion, frames } = ctx.conditions as { motion: boolean; frames: boolean };
      if (!motion) return;
      // Desktop sections are exactly one screen: reveal everything in a section as soon as the
      // section lands (a menu jump stops there, so element-level starts near the bottom edge
      // could never fire). On phones, sections are taller, so reveal per element.
      const once = (el: Element, start = "top 85%") =>
        frames
          ? { trigger: el.closest("section") ?? el, start: "top 70%", once: true }
          : { trigger: el, start: start === "top 85%" ? "top 92%" : "top 98%", once: true };

      gsap.utils.toArray<HTMLElement>("[data-split]").forEach((h) => {
        const lines = h.querySelectorAll(".ln > span");
        const inHero = !!h.closest(".hero");
        gsap.from(lines, {
          yPercent: 110,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.1,
          delay: inHero ? 0.2 : 0,
          scrollTrigger: inHero ? undefined : once(h),
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-fade]").forEach((el) => {
        const inHero = !!el.closest(".hero");
        gsap.from(el, {
          opacity: 0,
          y: 16,
          duration: 0.8,
          ease: "power3.out",
          delay: inHero ? 0.55 : 0.15,
          scrollTrigger: inHero ? undefined : once(el, "top 92%"),
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-img]").forEach((el) => {
        const img = el.querySelector("img");
        const tl = gsap.timeline({ scrollTrigger: once(el, "top 90%") });
        tl.from(el, { clipPath: "inset(0 0 100% 0)", duration: 1.1, ease: "expo.out" });
        if (img) tl.from(img, { scale: 1.15, duration: 1.4, ease: "expo.out", clearProps: "scale,transform" }, 0);
        tl.set(el, { clearProps: "clipPath" });
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((wrap) => {
        gsap.from(wrap.children, {
          opacity: 0,
          y: 20,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: once(wrap, "top 90%"),
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger-item]").forEach((el, i) => {
        gsap.from(el, { opacity: 0, y: 20, duration: 0.7, delay: (i % 2) * 0.1, ease: "power3.out", scrollTrigger: once(el, "top 95%") });
      });
      }
    );

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, []);
  return null;
}
