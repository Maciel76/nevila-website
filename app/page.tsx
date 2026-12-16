import { HomeEnd } from "../components/HomeEnd";
import { Motion } from "../components/Motion";
import { Story } from "../components/Story";
import { Tour } from "../components/Tour";
import { ArrowRight, ChevronRight, Sparkles } from "lucide-react";
import { Waves } from "../components/Waves";
import { Inbox } from "../components/Inbox";
import { register } from "../components/links";
export const metadata = { alternates: { canonical: "/" } };
export default function Home() {
  return (
    <main>
      <Motion />
      <section className="hero">
        <Waves />
        <div className="headline">
          <a className="pill" href="/agentes/">
            <Sparkles fill="currentColor" size={15} /> Conheça os agentes de IA{" "}
            <ChevronRight size={15} />
          </a>
          <h1>
            <span>Atendimento</span> <span>inteligente.</span>
            <br />
            <em>
              <span>Vendas</span> <span>no</span> <span>automático.</span>
            </em>
          </h1>
          <p>
            Reúna suas conversas, crie automações e use agentes de IA para
            atender e vender em um só lugar.
          </p>
          <div className="actions">
            <a className="btn" href={register}>
              Começar grátis <ArrowRight size={19} />
            </a>
            <Tour />
          </div>
        </div>
        <div className="showcase">
          <Inbox />
        </div>
      </section>
      <Story />
      <HomeEnd />
    </main>
  );
}
