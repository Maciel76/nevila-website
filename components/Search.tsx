"use client";
import { useState } from "react";
import { FAQ, questions } from "./Bottom";
import { Search } from "lucide-react";
const tools = [
  ["Agendamentos", "Organize a agenda e programe lembretes."],
  ["Cardápio Flow", "Publique pratos, adicionais e pedidos."],
  ["Store Flow", "Monte sua vitrine de produtos."],
  ["Documentos", "Envie arquivos para assinatura."],
  ["Pagamentos", "Compartilhe cobranças e acompanhe o pagamento."],
  [
    "Propostas comerciais",
    "Envie escopo, cronograma e valores para aprovação.",
  ],
  ["Contratos", "Acompanhe assinaturas e evidências."],
  ["Formulários", "Receba respostas, arquivos e assinaturas."],
  ["Questionários", "Crie quizzes com pontuação e ranking."],
  ["Pré-atendimento médico", "Organize informações antes da consulta."],
  ["Imobiliárias", "Agende visitas e vistorias de imóveis."],
  ["Cursos", "Organize inscrições, matrículas e documentos."],
  ["Recrutamento", "Acompanhe vagas, entrevistas e candidatos."],
  ["Logística", "Acompanhe coletas, entregas e comprovantes."],
  ["Análise de crédito", "Reúna solicitações e acompanhe decisões."],
  ["Presença", "Registre o check-in por QR Code."],
  ["Eventos", "Gerencie inscrições, ingressos e certificados."],
  ["Reservas", "Disponibilize mesas, salas e horários."],
  ["Pesquisas", "Meça a satisfação após o atendimento."],
  ["Documentos fiscais", "Organize notas, recibos e comprovantes."],
  ["Ordens de serviço", "Registre equipamentos, peças e reparos."],
  ["Hotelaria", "Acompanhe quartos, reservas e hóspedes."],
  ["Pet shops", "Organize os atendimentos dos animais."],
  ["Academias", "Acompanhe alunos e aulas."],
  ["Salões e barbearias", "Agende serviços e organize comandas."],
  ["Óticas", "Acompanhe armações, lentes e entregas."],
  ["Laboratórios", "Organize coletas, pedidos e resultados."],
  ["Condomínios", "Gerencie reservas, encomendas e visitantes."],
];
const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
export function SearchBox({ apps = false }: { apps?: boolean }) {
  const [q, set] = useState("");
  const rows = (apps ? tools : questions).filter((row) =>
    normalize(row.join(" ")).includes(normalize(q.trim())),
  );
  return (
    <div className="searchbox">
      <label>
        <Search />
        <input
          type="search"
          onChange={(e) => set(e.target.value)}
          placeholder={apps ? "Buscar aplicativo" : "Buscar uma dúvida"}
          aria-label={apps ? "Buscar aplicativo" : "Buscar uma dúvida"}
        />
      </label>
      {!rows.length ? (
        <p role="status">Nenhum resultado. Tente outro termo.</p>
      ) : apps ? (
        <div className="catalog">
          {rows.map(([name, desc]) => (
            <article key={name}>
              <h3>{name}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      ) : (
        <FAQ items={rows} />
      )}
    </div>
  );
}
