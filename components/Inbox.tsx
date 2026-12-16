"use client";
import { useState } from "react";
import {
  LayoutGrid,
  MessageCircle,
  ContactRound,
  Workflow,
  Bot,
  ChartNoAxesCombined,
  Settings2,
  Search,
  Send,
  CheckCheck,
  CalendarCheck2,
  Sparkles,
  ChevronLeft,
  ChevronDown,
  PanelRight,
  Paperclip,
  Smile,
  Tag,
} from "lucide-react";
const people = [
  [
    44,
    "Mariana Costa",
    "Oi! Tem horário amanhã à tarde?",
    "14:32",
    "Agendamento",
    "Temos às 15h e às 17h. Qual horário fica melhor para você?",
    "Às 15h seria ótimo! 😊",
    "Perfeito, Mariana! Seu horário está confirmado.",
    "amanhã, às 15h",
  ],
  [
    32,
    "Rafael Santos",
    "Queria saber mais sobre os planos",
    "14:28",
    "Vendas",
    "Você prefere o plano mensal ou o anual?",
    "Queria começar pelo mensal.",
    "Vou chamar a equipe de vendas para te ajudar.",
    "Atendimento comercial",
  ],
  [
    68,
    "Juliana Alves",
    "Obrigada pelo atendimento!",
    "14:21",
    "Pós-venda",
    "Ficou alguma dúvida sobre o seu pedido?",
    "Tudo certo, obrigada.",
    "Por nada, Juliana! Até a próxima.",
    "Conversa concluída",
  ],
  [
    52,
    "Lucas Martins",
    "O pedido já saiu para entrega?",
    "14:16",
    "Pedidos",
    "Já saiu! Quer acompanhar a entrega?",
    "Quero sim.",
    "Você pode acompanhar na página do pedido.",
    "Pedido em trânsito",
  ],
  [
    47,
    "Fernanda Lima",
    "Posso remarcar minha visita?",
    "13:54",
    "Agendamento",
    "Claro! Sexta às 10h funciona para você?",
    "Sim, pode ser.",
    "Visita remarcada, Fernanda!",
    "sexta, às 10h",
  ],
  [
    11,
    "André Rocha",
    "Onde fica a loja?",
    "13:40",
    "Atendimento",
    "Estamos na Rua das Flores, 81.",
    "Abrem no sábado?",
    "Sim, das 9h às 13h.",
    "Dúvida respondida",
  ],
] as const;
export function Inbox() {
  const [index, select] = useState(0),
    [messages, update] = useState<Record<number, string[]>>({}),
    [filter, find] = useState(""),
    [list, show] = useState(false),
    [text, write] = useState("");
  const [id, name, first, time, tag, reply, answer, last, status] =
    people[index];
  return (
    <div
      className="screen"
      id="demo"
      aria-label="Simulação da caixa de entrada"
    >
      <aside>
        <img src="/mark.svg" alt="Nevila Chat" />
        {[
          LayoutGrid,
          MessageCircle,
          ContactRound,
          Bot,
          Workflow,
          ChartNoAxesCombined,
          Settings2,
        ].map((Icon, i) => (
          <span key={i}>
            <Icon size={21} />
          </span>
        ))}
        <img src="/25.jpg" alt="" />
      </aside>
      <div className={"contacts " + (list ? "shown" : "")}>
        <div className="bar">
          <b>Conversas</b>
          <Settings2 size={18} />
        </div>
        <label>
          <Search size={16} />
          <input
            type="search"
            value={filter}
            placeholder="Buscar conversa"
            onChange={(e) => find(e.target.value)}
          />
        </label>
        {people.map(
          ([pic, n, q, t], i) =>
            n.toLowerCase().includes(filter.toLowerCase()) && (
              <button
                className={i === index ? "selected" : ""}
                key={pic}
                onClick={() => {
                  select(i);
                  show(false);
                  write("");
                }}
              >
                <img src={"/" + pic + ".jpg"} alt="" />
                <span>
                  <strong>{n}</strong>
                  <small>{messages[i]?.at(-1) || q}</small>
                </span>
                <time>{t}</time>
              </button>
            ),
        )}
        {!people.some((p) =>
          p[1].toLowerCase().includes(filter.toLowerCase()),
        ) && <p>Nenhuma conversa encontrada.</p>}
        <button className="back" onClick={() => show(false)}>
          Voltar à conversa
        </button>
      </div>
      <div className="chat">
        <div className="bar">
          <button
            className="back"
            aria-label="Conversas"
            onClick={() => show(true)}
          >
            <ChevronLeft />
          </button>
          <img src={"/" + id + ".jpg"} alt="" />
          <div>
            <strong>{name}</strong>
            <small>Online</small>
          </div>
          <span>
            <Sparkles size={14} /> IA ativa
          </span>
          <PanelRight size={17} />
        </div>
        <div
          className="thread"
          key={id}
          ref={(el) => {
            if (el && messages[index]) el.scrollTop = el.scrollHeight;
          }}
        >
          <center>Hoje</center>
          {[first, reply, answer, last, ...(messages[index] || [])].map(
            (m, i) => (
              <div
                key={i}
                className={"bubble " + (i % 2 || i >= 4 ? "mine" : "")}
              >
                {(i === 1 || i === 3) && (
                  <b>
                    <Sparkles size={13} />
                    Agente de IA
                  </b>
                )}
                {m}
                <time>
                  {time}
                  {i % 2 || i >= 4 ? <CheckCheck size={14} /> : null}
                </time>
              </div>
            ),
          )}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (text.trim()) {
              update({
                ...messages,
                [index]: [...(messages[index] || []), text.trim()],
              });
              write("");
            }
          }}
        >
          <Smile size={18} />
          <Paperclip size={17} />
          <input
            maxLength={300}
            aria-label="Mensagem de demonstração"
            value={text}
            onChange={(e) => write(e.target.value)}
            placeholder="Digite uma mensagem..."
          />
          <button aria-label="Enviar na demonstração">
            <Send size={17} />
          </button>
        </form>
      </div>
      <div className="profile">
        <div className="bar">
          <strong>Dados do contato</strong>
          <ChevronDown size={16} />
        </div>
        <img src={"/" + id + ".jpg"} alt="" />
        <b>{name}</b>
        <small>+55 11 9••••-••{id}</small>
        <hr />
        <strong>
          <Tag size={15} />
          Etiquetas
        </strong>
        <span>{tag}</span>
        <hr />
        <strong>
          <CalendarCheck2 size={16} />
          Última atividade
        </strong>
        <p>{status}</p>
      </div>
    </div>
  );
}
