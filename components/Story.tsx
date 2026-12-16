"use client";
import { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  Check,
  CalendarDays,
  MessagesSquare,
  Workflow,
  Sparkles,
  Signal,
  BatteryFull,
  Wifi,
} from "lucide-react";
const steps = [
  [
    "Uma só caixa de entrada",
    "A mensagem da Mariana chega com o histórico e as etiquetas dela. Quem assumir a conversa sabe de onde continuar.",
    "atendimento",
  ],
  [
    "Um agente que conhece o negócio",
    "A IA consulta as informações que você cadastrou, responde às dúvidas e encaminha o pedido de agendamento.",
    "agentes",
  ],
  [
    "Um fluxo para confirmar",
    "Mariana escolhe o horário na página de reserva. O fluxo confirma a escolha e programa um lembrete para antes da visita.",
    "fluxos",
  ],
];
function Seal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let dispose = () => {},
      alive = true;
    import("lottie-web").then(({ default: lottie }) => {
      if (!ref.current || !alive) return;
      const player = lottie.loadAnimation({
        container: ref.current,
        renderer: "svg",
        loop: false,
        autoplay: true,
        animationData: {
          v: "5.9.0",
          fr: 30,
          ip: 0,
          op: 40,
          w: 80,
          h: 80,
          layers: [
            {
              ty: 4,
              ip: 0,
              op: 40,
              st: 0,
              ks: {
                o: { k: 100 },
                r: { k: 0 },
                p: { k: [40, 40] },
                a: { k: [0, 0] },
                s: { k: [100, 100] },
              },
              shapes: [
                { ty: "el", p: { k: [0, 0] }, s: { k: [68, 68] } },
                {
                  ty: "st",
                  c: { k: [0.05, 0.74, 0.37, 1] },
                  o: { k: 100 },
                  w: { k: 4 },
                  lc: 2,
                  lj: 1,
                },
                {
                  ty: "tm",
                  s: { k: 0 },
                  e: {
                    a: 1,
                    k: [
                      {
                        t: 0,
                        s: [0],
                        o: { x: [0.33], y: [0] },
                        i: { x: [0.67], y: [1] },
                      },
                      { t: 24, s: [100] },
                    ],
                  },
                  o: { k: 0 },
                  m: 1,
                },
              ],
            },
          ],
        },
      });
      dispose = () => player.destroy();
    });
    return () => {
      alive = false;
      dispose();
    };
  }, []);
  return (
    <div className="seal">
      <div ref={ref} />
      <Check />
    </div>
  );
}
export function Story() {
  const [step, change] = useState(0);
  const [hour, setHour] = useState("15h");
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const parent = root.current!;
    const mq = matchMedia(
      "(min-width: 960px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)",
    );
    let previous = -1;
    const move = () => {
      if (!mq.matches) return;
      const ratio =
        -parent.getBoundingClientRect().top /
        (parent.offsetHeight - innerHeight);
      const scene = Math.max(0, Math.min(2, Math.floor(ratio * 3)));
      if (ratio >= -0.1 && ratio <= 1.1 && scene !== previous) {
        previous = scene;
        change(scene);
      }
    };
    move();
    window.addEventListener("scroll", move, { passive: true });
    return () => window.removeEventListener("scroll", move);
  }, []);
  return (
    <>
      <div className="problem wrap">
        <span>Quanto custa?</span>
        <span>Ainda tem vaga?</span>
        <span>Meu pedido saiu?</span>
        <h2>
          Seu cliente já escreveu.
          <br />
          Quem vai responder?
        </h2>
        <p>
          Quando as mensagens se acumulam, é fácil perder o fio da conversa.
          Veja como a Nevila acompanha um pedido até a confirmação.
        </p>
      </div>
      <section ref={root} className="story">
        <div className="scene wrap">
          <div>
            <h2>Da primeira mensagem ao horário marcado.</h2>
            {steps.map(([title, desc, path], i) => {
              const Icon = [MessagesSquare, Sparkles, Workflow][i];
              return (
                <div
                  className={"step " + (i === step ? "active" : "")}
                  key={path}
                >
                  <button aria-expanded={i === step} onClick={() => change(i)}>
                    <Icon size={22} />
                    {title}
                  </button>
                  {step === i && (
                    <div>
                      <p>{desc}</p>
                      <a href={"/" + path + "/"}>
                        Explorar recurso <ArrowRight size={16} />
                      </a>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className="device">
            <div className="phone">
              <div className="status">
                14:32
                <i />
                <Signal />
                <Wifi />
                <BatteryFull />
              </div>
              <div className="person">
                <img src="/44.jpg" alt="" />
                Mariana Costa
              </div>
              <div className="messages" key={step}>
                <div className="bubble">Oi! Tem horário amanhã à tarde?</div>
                {step === 0 ? (
                  <div className="notice">Nova conversa · Agendamento</div>
                ) : (
                  <div className="bubble mine">
                    Temos às 15h e às 17h. Qual horário fica melhor para você?
                  </div>
                )}
                {step === 1 && (
                  <div className="times">
                    {["15h", "17h"].map((t) => (
                      <button
                        key={t}
                        onClick={() => {
                          change(2);
                          setHour(t);
                        }}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                )}
                {step === 2 && (
                  <div className="ticket">
                    <Seal />
                    <b>Reserva confirmada</b>
                    <small>Amanhã, às {hour}</small>
                    <p>
                      <CalendarDays size={16} />
                      Lembrete programado
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
