import { AgentDemo } from "../../components/AgentDemo";
import { features, info, paths } from "../../components/catalog";
import { ArrowRight } from "lucide-react";
import { app, register } from "../../components/links";
import { Invite } from "../../components/Bottom";
import { SearchBox } from "../../components/Search";
import { Tour } from "../../components/Tour";
import { Inbox } from "../../components/Inbox";
import { Report } from "../../components/Report";
import { Flow } from "../../components/Flow";
import { Plans } from "../../components/Plans";
import { notFound } from "next/navigation";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return paths.map((slug) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if (!paths.includes(slug)) notFound();
  const [title, description] = info[slug] || features[slug];
  return { title, description, alternates: { canonical: "/" + slug + "/" } };
}
function Legal({ privacy }: { privacy: boolean }) {
  return (
    <article className="legal wrap">
      {privacy ? (
        <>
          <h2>Visita ao site público</h2>
          <p>
            As mensagens que você escreve na demonstração e os termos de busca
            ficam na memória da página e desaparecem ao recarregá-la. A
            simulação não envia mensagens reais. Evite inserir dados pessoais.
          </p>
          <h2>Conta e atendimento</h2>
          <p>
            O cadastro e a entrada acontecem em nevila.app. No sistema, a
            empresa que atende você decide como utilizar os dados dos contatos.
            O Nevila Chat trata esses dados para executar o serviço conforme as
            instruções dessa empresa.
          </p>
          <h2>Solicitações sobre dados</h2>
          <p>
            Para corrigir informações, solicitar exclusão ou interromper
            mensagens, procure a empresa que realizou o atendimento. Para
            informações sobre a conta, consulte a seção de proteção de dados nos
            termos do sistema.
          </p>
        </>
      ) : (
        <>
          <h2>Condições da plataforma</h2>
          <p>
            O uso da conta, dos aplicativos e das automações segue a versão dos
            termos apresentada no sistema. Lá você encontra as regras de
            contratação, cobrança, cancelamento e uso das integrações.
          </p>
          <h2>Demonstrações</h2>
          <p>
            Os contatos, as mensagens e os relatórios apresentados neste site
            são exemplos fictícios. Os recursos disponíveis variam conforme o
            plano e a configuração da conta.
          </p>
          <h2>Serviços externos</h2>
          <p>
            O Nevila Chat é independente e não tem vínculo oficial com a Meta.
            As integrações dependem da disponibilidade dos serviços conectados.
          </p>
        </>
      )}
      <a className="more" href={app + "/termos"}>
        Ler os termos completos em nevila.app <ArrowRight size={16} />
      </a>
    </article>
  );
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!paths.includes(slug)) notFound();
  const product = features[slug];
  if (product) {
    const [name, title, desc, steps, img] = product;
    return (
      <main>
        <section className="intro">
          <span className="pill">{name}</span>
          <h1>{title}</h1>
          <p>{desc}</p>
          <div className="actions">
            <a
              className="btn"
              href={slug === "afiliados" ? app + "/afiliados" : register}
            >
              {slug === "afiliados" ? "Ver programa" : "Começar grátis"}
              <ArrowRight size={18} />
            </a>
            {slug === "agentes" ? (
              <a href="#criar-agente" className="btn white">
                Ver demonstração
              </a>
            ) : (
              <Tour />
            )}
          </div>
        </section>
        {slug === "agentes" ? (
          <AgentDemo steps={steps} />
        ) : (
          <section className="feature wrap">
            <div>
              <h2>
                {slug === "sobre"
                  ? "Por dentro da plataforma"
                  : "Como funciona"}
              </h2>
              <ol>
                {steps.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ol>
            </div>
            {slug === "fluxos" ? (
              <Flow />
            ) : (
              <img src={"/" + img + ".webp"} alt="" />
            )}
          </section>
        )}
        {slug === "atendimento" && (
          <div className="showcase laptop">
            <Inbox />
          </div>
        )}
        {slug === "relatorios" && <Report />}
        <a className="more return" href="/aplicativos/">
          Explorar aplicativos <ArrowRight size={16} />
        </a>
        <Invite />
      </main>
    );
  }
  const [title, desc] = info[slug];
  return (
    <main>
      <section className="intro">
        <h1>{title}</h1>
        <p>{desc}</p>
      </section>
      {slug === "planos" ? (
        <Plans />
      ) : slug === "ajuda" || slug === "aplicativos" ? (
        <section className="wrap directory">
          <SearchBox apps={slug === "aplicativos"} />
          {slug === "ajuda" && (
            <a className="more" href={app + "/forgot-password"}>
              Recuperar minha senha <ArrowRight size={16} />
            </a>
          )}
        </section>
      ) : (
        <Legal privacy={slug === "privacidade"} />
      )}
      {!["privacidade", "termos", "planos"].includes(slug) && <Invite />}
    </main>
  );
}
