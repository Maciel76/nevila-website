"use client";
import { useEffect, useRef, useState } from "react";
import {
  Bot,
  Check,
  ChevronDown,
  BookOpen,
  MousePointer2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Send,
} from "lucide-react";
import "./agent-demo.css";

const chapters = ["Identidade", "Conhecimento", "Teste"];
const length = 6500;
const end = length * chapters.length;

export function AgentDemo({ steps }: { steps: string[] }) {
  const stage = useRef<HTMLDivElement>(null);
  const [visible, show] = useState(false);
  const [running, play] = useState(false);
  const [time, seek] = useState(0);
  const [reduced, reduce] = useState(false);
  const chapter = Math.min(2, Math.floor(time / length));
  const local = time - chapter * length;
  const finished = time >= end;

  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const preference = () => {
      reduce(mq.matches);
      play(!mq.matches);
      seek(mq.matches ? length - 1 : 0);
    };
    preference();
    mq.addEventListener("change", preference);
    const observer = new IntersectionObserver(
      ([entry]) => show(entry.intersectionRatio >= 0.4),
      { threshold: [0, 0.4] },
    );
    observer.observe(stage.current!);
    return () => {
      observer.disconnect();
      mq.removeEventListener("change", preference);
    };
  }, []);

  useEffect(() => {
    if (!visible || !running || finished) return;
    const timer = setInterval(() => {
      if (!document.hidden) seek((t) => Math.min(end, t + 50));
    }, 50);
    return () => clearInterval(timer);
  }, [visible, running, finished]);

  function select(i: number) {
    seek(i * length + (!running ? (i === 2 ? length : length - 1) : 0));
  }
  function toggle() {
    if (finished) {
      seek(0);
      play(true);
    } else play(!running);
  }
  function typing(text: string, start: number, duration: number) {
    const chars = Array.from(text);
    const count = Math.floor(
      Math.min(1, Math.max(0, (local - start) / duration)) * chars.length,
    );
    return (
      <>
        {chars.slice(0, count).join("")}
        {local >= start && count < chars.length && <i className="pen" />}
      </>
    );
  }
  const click = local > 4800 && local < 5300;
  const active = chapter === 2 ? local > 2400 : click;
  return (
    <section className="feature wrap agent-section" id="criar-agente">
      <div>
        <h2>Como funciona</h2>
        <ol>
          {steps.map((step, i) => (
            <li key={step} aria-current={i === chapter ? "step" : undefined}>
              <button onClick={() => select(i)}>{step}</button>
            </li>
          ))}
        </ol>
      </div>
      <div
        className="builder"
        ref={stage}
        role="group"
        aria-label="Demonstração de criação de agente"
      >
        <div className="editor">
          <div className="editor-title">
            <div>
              <Bot size={22} />
            </div>
            <strong>{chapter === 2 ? "Testar agente" : "Criar agente"}</strong>
            <small>{chapter === 2 ? "Lia" : chapters[chapter]}</small>
          </div>
          <div className="agent-content" key={chapter}>
            {chapter === 0 ? (
              <>
                <div className="identity">
                  <div>
                    Nome<div className="value">{typing("Lia", 250, 500)}</div>
                  </div>
                  <div>
                    Tom de voz
                    <div className="value">
                      {local > 3590 ? "Próximo" : "Selecione"}
                      <ChevronDown size={14} />
                    </div>
                  </div>
                </div>
                <div>
                  Objetivo
                  <div className="value">
                    {typing("Agendar visitas ao estúdio.", 900, 1900)}
                  </div>
                </div>
                <div className="agent-action">
                  {local > 4900 ? (
                    <>
                      <Check /> Definido
                    </>
                  ) : (
                    "Continuar"
                  )}
                </div>
              </>
            ) : chapter === 1 ? (
              <>
                <div>
                  Base de conhecimento
                  <div className="value knowledge">
                    <BookOpen />
                    {typing(
                      "Visitas de segunda a sábado, das 9h às 18h. A primeira visita é gratuita.",
                      150,
                      2900,
                    )}
                  </div>
                </div>
                <div className="rule">
                  <i>{local > 3740 && <Check />}</i> Encaminhar reclamações à
                  equipe
                </div>
                <div className="agent-action">
                  {local > 4900 ? (
                    <>
                      <Check /> Agente salvo
                    </>
                  ) : (
                    "Salvar agente"
                  )}
                </div>
              </>
            ) : (
              <>
                <div>
                  Mensagem do cliente
                  <div className="value">
                    {typing("Posso visitar no sábado?", 150, 1600)}
                  </div>
                </div>
                {!active ? (
                  <div className="agent-action">
                    <Send />
                    Testar
                  </div>
                ) : (
                  <div className="agent-answer">
                    <strong>
                      <Sparkles /> Lia
                    </strong>
                    {local < 2950
                      ? "Digitando…"
                      : typing(
                          "Pode sim! 😊 Abrimos das 9h às 18h. Qual horário fica melhor para você?",
                          2950,
                          2100,
                        )}
                  </div>
                )}
              </>
            )}
          </div>
          {!reduced && (
            <MousePointer2
              className="sim-pointer"
              size={27}
              style={{
                left:
                  chapter === 2
                    ? "82%"
                    : local < 3000
                      ? "30%"
                      : local < 4100
                        ? chapter === 0
                          ? "78%"
                          : "9%"
                        : "84%",
                top:
                  chapter === 2
                    ? "85%"
                    : local < 3000
                      ? "58%"
                      : local < 4100
                        ? chapter === 0
                          ? "39%"
                          : "67%"
                        : "93%",
                opacity: active || local < 1200 || local > 5300 ? 0 : 1,
                transform: click ? "scale(.72)" : "none",
              }}
            />
          )}
        </div>
        <div className="agent-controls">
          <button
            aria-label={
              finished
                ? "Rever animação"
                : running
                  ? "Pausar animação"
                  : "Reproduzir animação"
            }
            onClick={toggle}
          >
            {finished ? <RotateCcw /> : running ? <Pause /> : <Play />}
          </button>
          {chapters.map((c, i) => (
            <button
              key={c}
              aria-label={"Mostrar " + c}
              onClick={() => select(i)}
            >
              <i
                style={{
                  width:
                    Math.min(100, Math.max(0, (time / length - i) * 100)) + "%",
                }}
              />
            </button>
          ))}
          <small>{chapter + 1} / 3</small>
        </div>
      </div>
    </section>
  );
}
