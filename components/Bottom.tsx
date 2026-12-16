import { Mark } from "./Mark";
import { register } from "./links";
import { ArrowRight, Plus } from "lucide-react";
export function Invite() {
  return (
    <section className="invite">
      <div className="wrap">
        <div>
          <h2>Como começa sua próxima conversa?</h2>
          <a className="btn" href={register}>
            Criar minha conta <ArrowRight size={18} />
          </a>
        </div>
        <Mark />
      </div>
    </section>
  );
}
export const questions = [
  [
    "Como começo a usar o Nevila Chat?",
    "Crie a conta, abra Conexões no painel e vincule o número pelo QR Code em Aparelhos conectados. Envie uma mensagem de teste e confira a caixa de entrada.",
  ],
  [
    "Preciso saber programar?",
    "Você monta a sequência ligando blocos no editor visual. Para começar, adicione uma mensagem de boas-vindas e duas opções de resposta. Teste o caminho de cada opção antes de ativar.",
  ],
  [
    "Posso atender junto com a IA?",
    "Sim. Defina quando o agente deve passar a conversa para uma pessoa. Na caixa de entrada, o atendente encontra as mensagens anteriores e pode continuar de onde o agente parou.",
  ],
  [
    "Como funciona o período de teste?",
    "Se o teste estiver disponível, o painel mostra o plano e os dias restantes. Ao terminar o período, você precisa de uma assinatura ativa para manter a conexão e os fluxos em funcionamento.",
  ],
  [
    "O Nevila Chat é um produto da Meta?",
    "Não. É uma plataforma independente. A conexão por sessão web usa o vínculo por QR Code e depende da disponibilidade do serviço externo.",
  ],
  [
    "Onde encontro meus planos e limites?",
    "Entre no painel e abra Planos. Ali você encontra as opções vigentes, os limites de números e contatos e os recursos disponíveis para a sua conta.",
  ],
  [
    "Como redefino minha senha?",
    "Na tela de entrada, escolha “Esqueci minha senha”. Informe seu e-mail e digite o código recebido para escolher uma nova senha.",
  ],
  [
    "Como instalo o aplicativo no celular?",
    "Entre pelo navegador e abra Meu Perfil. Use a opção Instale o app Nevila Chat. No Safari do iPhone, abra Compartilhar e escolha Adicionar à Tela de Início.",
  ],
  [
    "Como preparar um agente de IA?",
    "Em Agentes de IA, defina o objetivo, adicione informações na base de conhecimento e indique os assuntos que exigem intervenção humana. Faça um teste com perguntas reais antes da ativação.",
  ],
];
export function FAQ({ items = questions.slice(0, 5) }: { items?: string[][] }) {
  return (
    <div className="faq">
      {items.map(([q, a]) => (
        <details key={q}>
          <summary>
            {q}
            <Plus size={20} />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
