import { Routines } from "./Routines";
import { Report } from "./Report";
import { FAQ, Invite } from "./Bottom";
import { ArrowRight } from "lucide-react";
export function HomeEnd() {
  return (
    <>
      <Report />
      <section className="wrap examples">
        <h2>O que acontece depois do “oi”?</h2>
        <p className="introText">
          Escolha uma rotina para ver como ela funciona na prática.
        </p>
        <Routines />
        <a href="/aplicativos/" className="more">
          Ver todos os aplicativos <ArrowRight size={16} />
        </a>
      </section>
      <section className="help wrap">
        <div>
          <h2>Perguntas frequentes</h2>
          <a href="/ajuda/" className="more">
            Central de ajuda <ArrowRight size={16} />
          </a>
        </div>
        <FAQ />
      </section>
      <Invite />
    </>
  );
}
