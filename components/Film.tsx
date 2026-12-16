import { AbsoluteFill, useCurrentFrame, interpolate, spring } from "remotion";
import { Player } from "@remotion/player";
import {
  MousePointer2,
  CheckCircle2,
  Sparkles,
  CalendarDays,
  ArrowRight,
} from "lucide-react";
const shots = [
  [
    "Uma nova mensagem",
    "Mariana Costa",
    "Oi! Tem horário amanhã à tarde?",
    "Abrir conversa",
  ],
  [
    "O agente responde",
    "Agente de IA",
    "Temos às 15h e às 17h. Qual horário fica melhor para você?",
    "Escolher 15h",
  ],
  [
    "A cliente escolhe",
    "Agendamento",
    "Amanhã às 15h • Corte de cabelo",
    "Confirmar horário",
  ],
  [
    "Tudo combinado!",
    "Reserva confirmada",
    "Mariana recebe a confirmação e um lembrete antes da visita.",
    "Concluído",
  ],
];
function Scene() {
  const f = useCurrentFrame(),
    i = Math.floor(f / 120),
    t = f % 120;
  const [heading, title, body, label] = shots[i],
    Icon = [Sparkles, Sparkles, CalendarDays, CheckCircle2][i];
  const slide = spring({ frame: t, fps: 30, config: { damping: 19 } });
  const progress = interpolate(t, [52, 94], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse at bottom,#9ff7cb,#eefdf5 74%)",
        alignItems: "center",
        paddingTop: 48,
        fontSize: 28,
      }}
    >
      <img src="/nevila.svg" width="172" alt="Nevila Chat" />
      <h2 style={{ fontSize: 64, margin: "48px auto" }}>{heading}</h2>
      <div
        style={{
          background: "white",
          borderRadius: 30,
          padding: 42,
          width: 750,
          boxShadow: "0 30px 90px #0f7a421f",
          transform: "translateY(" + (1 - slide) * 100 + "px)",
          opacity: slide,
        }}
      >
        <b style={{ display: "flex", gap: 20, alignItems: "center" }}>
          {!i ? (
            <img src="/44.jpg" width="54" style={{ borderRadius: 40 }} alt="" />
          ) : (
            <Icon size={48} color="#0bbd64" />
          )}
          {title}
        </b>
        <div
          style={{
            minHeight: 110,
            marginTop: 18,
            lineHeight: 1.4,
            textAlign: "left",
            fontSize: 30,
            color: "#596779",
          }}
        >
          {body.slice(0, Math.max(0, (t - 6) * 2))}
        </div>
        <div
          style={{
            background: t > 100 ? "#0f7a42" : "#0bbd64",
            color: "white",
            borderRadius: 16,
            padding: 18,
            display: "flex",
            gap: 16,
            justifyContent: "center",
            alignItems: "center",
            transform: t > 98 && t < 106 ? "scale(.96)" : "none",
          }}
        >
          {label}
          <ArrowRight />
        </div>
      </div>
      {i < 3 && (
        <MousePointer2
          size={62}
          fill="#182230"
          color="white"
          style={{
            position: "absolute",
            top: 360 + progress * 180,
            left: 1060 - 410 * progress,
          }}
        />
      )}
    </AbsoluteFill>
  );
}
export default function Film() {
  return (
    <Player
      component={Scene}
      durationInFrames={480}
      compositionWidth={1200}
      compositionHeight={675}
      fps={30}
      controls
      autoPlay={!matchMedia("(prefers-reduced-motion: reduce)").matches}
      style={{ width: "100%" }}
    />
  );
}
