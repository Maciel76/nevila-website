"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
export function Report() {
  const [week, set] = useState(0),
    ref = useRef<HTMLDivElement>(null);
  const days = week
    ? [22, 37, 39, 53, 49, 67, 32]
    : [38, 53, 42, 68, 57, 80, 42];
  const total = days.reduce((a, b) => a + b);
  useEffect(() => {
    const el = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let done = false,
      stop = () => {};
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      obs.disconnect();
      import("gsap").then(({ gsap }) => {
        if (done) return;
        const ctx = gsap.context(() => {
          gsap.fromTo(
            "i",
            { scaleY: 0 },
            { scaleY: 1, stagger: 0.07, ease: "power2.out" },
          );
          gsap.fromTo(
            "b",
            { innerText: 0 },
            { innerText: total, snap: { innerText: 1 }, duration: 0.9 },
          );
        }, el);
        stop = () => ctx.revert();
      });
    });
    obs.observe(el);
    return () => {
      done = true;
      obs.disconnect();
      stop();
    };
  }, [total]);
  return (
    <section className="report wrap">
      <div className="graph" key={week} ref={ref}>
        <div>
          Mensagens recebidas
          <select
            aria-label="Período do relatório"
            value={week}
            onChange={(e) => set(+e.target.value)}
          >
            <option value="0">Esta semana</option>
            <option value="1">Semana anterior</option>
          </select>
        </div>
        <b>{total}</b>
        <div className="chart">
          {days.map((value, i) => (
            <span key={i}>
              {value}
              <i style={{ height: value * 1.8 }} />
              {["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"][i]}
            </span>
          ))}
        </div>
        <small>Dados de demonstração</small>
      </div>
      <div className="copy">
        <h2>Quando sua equipe é mais procurada?</h2>
        <p>
          Compare o volume de mensagens por dia. Use os horários de pico para
          organizar os turnos e decidir quais perguntas vale automatizar.
        </p>
        <a className="more" href="/relatorios/">
          Conhecer os relatórios <ArrowRight size={16} />
        </a>
      </div>
    </section>
  );
}
