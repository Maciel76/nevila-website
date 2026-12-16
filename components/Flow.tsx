"use client";
import { useEffect, useRef } from "react";
export function Flow() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current!;
    let active = true;
    import("@hyperframes/player").then(() => {
      if (!active) return;
      const p = document.createElement("hyperframes-player");
      p.setAttribute("src", "/fluxo.html");
      p.setAttribute("controls", "");
      p.setAttribute("title", "Fluxo de reserva em três blocos");
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
        p.setAttribute("autoplay", "");
      el.replaceChildren(p);
    });
    return () => {
      active = false;
      el.replaceChildren();
    };
  }, []);
  return <div ref={host} className="flowFilm" />;
}
