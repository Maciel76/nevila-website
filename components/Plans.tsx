import { Check } from "lucide-react";
import { app, register } from "./links";
// Valores de referência da configuração inicial do produto. Sem acesso ao checkout.
const plans = [
  [
    "Essencial",
    79,
    [
      "1 número conectado",
      "Até 1.000 contatos",
      "Respostas automáticas",
      "Fluxos básicos",
      "Relatórios básicos",
    ],
  ],
  [
    "Profissional",
    149,
    [
      "3 números conectados",
      "Até 10.000 contatos",
      "Multiatendimento",
      "Pagamentos e agendamentos",
      "Relatórios completos",
    ],
  ],
  [
    "Enterprise",
    299,
    [
      "Números e contatos ilimitados",
      "Domínio personalizado",
      "API e integrações",
      "Painel avançado",
      "Suporte prioritário",
    ],
  ],
] as const;
export function Plans() {
  return (
    <section className="wrap prices">
      <p>
        Estes são exemplos da configuração inicial. Confirme os preços, a
        periodicidade e os limites atuais no painel antes de assinar.
      </p>
      <div>
        {plans.map(([name, price, benefits]) => (
          <article key={name}>
            <h2>{name}</h2>
            <b>R$ {price}</b>
            {benefits.map((t) => (
              <span key={t}>
                <Check size={17} />
                {t}
              </span>
            ))}
            <a className="btn" href={register}>
              Criar conta
            </a>
          </article>
        ))}
      </div>
      <a href={app + "/planos"}>Já tenho conta · Consultar planos vigentes</a>
    </section>
  );
}
