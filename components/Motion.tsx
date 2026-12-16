"use client";
import { useEffect } from "react";
import "lenis/dist/lenis.css";
export function Motion() {
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let stop: (() => void)[] = [];
    function mount() {
      stop.forEach((fn) => fn());
      stop = [];
      if (media.matches) return;
      let gone = false;
      stop.push(() => {
        gone = true;
      });
      import("animejs").then(({ animate, stagger }) => {
        if (gone) return;
        const a = animate(
          ".navbar .logo,.pill,.headline h1 span,.headline p,.headline .actions",
          {
            y: [13, 0],
            opacity: [0.2, 1],
            duration: 520,
            delay: stagger(42),
            ease: "outCubic",
          },
        );
        stop.push(() => a.revert());
      });
      if (!matchMedia("(min-width: 960px) and (pointer:fine)").matches) return;
      import("lenis").then(({ default: Lenis }) => {
        if (gone) return;
        const smooth = new Lenis({
          autoRaf: true,
          lerp: 0.16,
          prevent: (el) => el.matches(".thread,dialog"),
        });
        stop.push(() => smooth.destroy());
      });
      Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
        ([{ gsap }, { ScrollTrigger }]) => {
          if (gone) return;
          gsap.registerPlugin(ScrollTrigger);
          const ctx = gsap.context(() => {
            gsap.to(".waves", {
              y: 140,
              ease: "none",
              scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            });
            gsap.fromTo(
              ".showcase",
              { rotateX: 5, transformPerspective: 1500 },
              {
                rotateX: 0,
                scrollTrigger: {
                  trigger: ".showcase",
                  start: "top 80%",
                  end: "top 20%",
                  scrub: true,
                },
              },
            );
            gsap.from(".problem span", {
              y: 60,
              opacity: 0,
              stagger: 0.3,
              scrollTrigger: {
                trigger: ".problem",
                start: "top 90%",
                end: "center 60%",
                scrub: true,
              },
            });
          });
          stop.push(() => ctx.revert());
        },
      );
    }
    mount();
    media.addEventListener("change", mount);
    return () => {
      media.removeEventListener("change", mount);
      stop.forEach((fn) => fn());
    };
  }, []);
  return null;
}
