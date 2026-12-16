import {
  CalendarDays,
  Check,
  CheckCheck,
  Clock3,
  FileText,
  ShoppingBag,
} from "lucide-react";

function Calendar() {
  return (
    <div className="mini-sheet">
      <b>
        <CalendarDays /> Junho <small>2026</small>
      </b>
      <div className="week">
        {["Seg", "Ter", "Qua", "Qui", "Sex"].map((day, i) => (
          <div key={day}>
            {day}
            <strong>{15 + i}</strong>
          </div>
        ))}
      </div>
      <div className="slot">
        <Clock3 />
        15:00 – 16:00
      </div>
    </div>
  );
}

function Order() {
  return (
    <div className="mini-sheet">
      <b>
        <ShoppingBag /> Pedido #1048
      </b>
      <div className="item">
        <svg viewBox="0 0 90 90" aria-hidden>
          <defs>
            <linearGradient id="leather" x2="1" y2=".35">
              <stop stopColor="#003d2c" />
              <stop offset=".32" stopColor="#04a76b" />
              <stop offset=".8" stopColor="#50e99a" />
              <stop offset="1" stopColor="#179260" />
            </linearGradient>
          </defs>
          <g transform="rotate(-15 45 45)">
            <path
              d="M17 52V39a28 28 0 0156 0v13"
              fill="none"
              stroke="#05503e"
              strokeWidth="7"
            />
            <path
              d="M16 40a29 29 0 0158 0"
              fill="none"
              stroke="url(#leather)"
              strokeWidth="8"
              strokeLinecap="round"
            />
            {[0, 1].map((i) => (
              <g key={i} transform={i ? "translate(90 0) scale(-1 1)" : ""}>
                <rect
                  x="8"
                  y="43"
                  width="21"
                  height="28"
                  rx="10"
                  fill="url(#leather)"
                />
                <rect
                  x="19"
                  y="40"
                  width="14"
                  height="35"
                  rx="6"
                  fill="#074f3e"
                />
                <rect
                  x="20"
                  y="40"
                  width="11"
                  height="34"
                  rx="5"
                  fill="url(#leather)"
                />
              </g>
            ))}
          </g>
        </svg>
        <div>
          Fone sem fio<small>Verde • 1 un.</small>
        </div>
      </div>
      <div className="amount">
        Total <strong>R$ 149,90</strong>
      </div>
    </div>
  );
}

function Proposal() {
  return (
    <div className="mini-sheet">
      <b>
        <FileText /> Proposta comercial
      </b>
      <div className="copyLines">
        <i />
        <i />
        <i />
      </div>
      <svg
        className="sign"
        viewBox="0 0 150 42"
        fill="none"
        stroke="#0f7a42"
        strokeLinecap="round"
        strokeWidth="2.3"
      >
        <path
          pathLength="1"
          d="M6 33Q42 -15 33 15T19 36Q16 30 53 6Q39 43 56 24T60 28L68 21Q69 34 79 22T86 25L94 21Q89 32 110 20M8 40Q64 30 140 32"
        />
      </svg>
    </div>
  );
}

const routines = [
  ["agendamentos", "Marcar um horário", Calendar, Check, "Confirmado"],
  ["vendas", "Vender um produto", Order, Check, "Pago"],
  ["servicos", "Enviar uma proposta", Proposal, CheckCheck, "Enviada"],
] as const;

export function Routines() {
  return (
    <div>
      {routines.map(([href, title, Sheet, Icon, status]) => (
        <a key={href} href={"/" + href + "/"}>
          <div aria-hidden className={"routine " + href}>
            <Sheet />
            <div className="stamp">
              <Icon />
              {status}
            </div>
          </div>
          <span>
            {title}
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
            >
              <path d="M5 19 19 5M6 5h13v13" />
            </svg>
          </span>
        </a>
      ))}
    </div>
  );
}
