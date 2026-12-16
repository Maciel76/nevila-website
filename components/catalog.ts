export const features: Record<
  string,
  [string, string, string, string[], string]
> = {
  atendimento: [
    "Caixa de entrada",
    "Cada conversa tem uma história.",
    "Consulte mensagens, dados e etiquetas sem perder o contexto quando alguém da equipe assume uma conversa.",
    [
      "Encontre um contato pelo nome na busca.",
      "Abra a conversa para consultar o histórico e as etiquetas.",
      "Escreva a resposta ou envie um arquivo pela biblioteca.",
    ],
    "tools",
  ],
  agentes: [
    "Agentes de IA",
    "Uma resposta com a voz da sua empresa.",
    "Crie um agente com as informações da sua empresa e indique quando a equipe precisa entrar na conversa.",
    [
      "Escolha o objetivo do agente e defina como ele deve falar.",
      "Inclua produtos, horários e orientações na base de conhecimento.",
      "Teste perguntas e defina as situações que exigem uma pessoa.",
    ],
    "agents",
  ],
  fluxos: [
    "Fluxos de automação",
    "Desenhe o caminho de cada conversa.",
    "Ligue blocos no editor visual para transformar uma pergunta em uma reserva, um pedido ou uma proposta.",
    [
      "Comece com uma mensagem de boas-vindas.",
      "Crie opções de resposta e conecte cada uma ao próximo bloco.",
      "Teste os caminhos e ative o fluxo para o número escolhido.",
    ],
    "automation",
  ],
  relatorios: [
    "Relatórios",
    "Entenda o ritmo do atendimento.",
    "Compare mensagens enviadas e recebidas e acompanhe as entregas ao longo do dia.",
    [
      "Escolha um período para investigar.",
      "Compare os volumes de entrada e saída.",
      "Use os picos para ajustar a escala da equipe.",
    ],
    "reports",
  ],
  vendas: [
    "Comércio e vendas",
    "Da vitrine ao pedido.",
    "Mostre seu catálogo na conversa e deixe o cliente escolher os produtos na sua loja virtual.",
    [
      "Cadastre os itens, as imagens e os preços na loja.",
      "Conecte a vitrine ao fluxo de atendimento.",
      "Receba o pedido e envie as instruções de pagamento.",
    ],
    "apps",
  ],
  agendamentos: [
    "Salões e clínicas",
    "Deixe o cliente escolher o horário.",
    "Organize a disponibilidade, confirme reservas e programe lembretes para as próximas visitas.",
    [
      "Configure os serviços e os horários disponíveis.",
      "Compartilhe a página de reservas na conversa.",
      "Confirme a escolha e agende o lembrete.",
    ],
    "scheduled",
  ],
  restaurantes: [
    "Restaurantes",
    "O cardápio chega à mesa pelo celular.",
    "Apresente os pratos, receba as escolhas e acompanhe os pedidos com o Cardápio Flow.",
    [
      "Cadastre pratos, categorias e adicionais.",
      "Compartilhe o cardápio por link ou QR Code.",
      "Confira o pedido e atualize o cliente sobre a entrega.",
    ],
    "apps",
  ],
  servicos: [
    "Serviços e propostas",
    "Do orçamento à aprovação.",
    "Envie uma proposta com escopo, valores e prazos. A resposta do cliente pode iniciar a próxima etapa do fluxo.",
    [
      "Reúna os dados do cliente em um formulário.",
      "Monte a proposta e envie o link pela conversa.",
      "Acompanhe a aprovação e encaminhe o contrato para assinatura.",
    ],
    "tools",
  ],
  afiliados: [
    "Programa de afiliados",
    "Indique a Nevila para sua rede.",
    "Compartilhe seu link e acompanhe os resultados das indicações pelo painel de afiliados.",
    [
      "Veja no painel se o programa está recebendo cadastros.",
      "Confira as condições e ative sua participação para gerar o link.",
      "Separe as campanhas e acompanhe os cadastros atribuídos a cada uma.",
    ],
    "reports",
  ],
  sobre: [
    "Sobre a Nevila",
    "O atendimento de quem faz de tudo.",
    "O Nevila Chat foi pensado para equipes que atendem, vendem, marcam horários e cuidam dos pedidos no mesmo dia.",
    [
      "Reunimos as conversas e os dados do contato em uma tela.",
      "Criamos um editor visual para cada negócio configurar suas rotinas.",
      "Conectamos a conversa a aplicativos de vendas, reservas e serviços.",
    ],
    "automation",
  ],
};
export const info: Record<string, [string, string]> = {
  aplicativos: [
    "Aplicativos",
    "Encontre o recurso certo para conectar à sua conversa. A disponibilidade depende do plano e dos aplicativos ativos.",
  ],
  ajuda: [
    "Central de ajuda",
    "Busque uma dúvida sobre a conta, o atendimento ou a configuração do seu primeiro fluxo.",
  ],
  planos: [
    "Planos",
    "Compare as opções de referência e veja qual combina com a rotina da sua equipe.",
  ],
  termos: ["Termos de uso", "Consulte as condições de uso do Nevila Chat."],
  privacidade: [
    "Privacidade",
    "Como funcionam o site público, as demonstrações e o tratamento das conversas na plataforma.",
  ],
};
export const paths = [...Object.keys(features), ...Object.keys(info)];
