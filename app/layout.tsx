import "./style.css";
import { Nav } from "../components/Nav";
import { menu, app, register } from "../components/links";
import { ArrowUpRight } from "lucide-react";
export const metadata = {
  metadataBase: new URL("https://nevilachat.com"),
  title: {
    default: "Nevila Chat | Atendimento e automação de vendas",
    template: "%s | Nevila Chat",
  },
  description:
    "Organize conversas, automatize o atendimento e acompanhe vendas e agendamentos com a sua equipe no Nevila Chat.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <Nav />
        {children}
        <footer>
          <div className="wrap">
            <div className="foot">
              <div>
                <a href="/">
                  <img className="logo" src="/nevila.svg" alt="Nevila Chat" />
                </a>
                <p>Atendimento, vendas e automação.</p>
                <a href={register}>
                  Criar conta <ArrowUpRight size={15} />
                </a>
              </div>
              {Object.entries({
                ...menu,
                Nevila: [
                  ["Sobre nós", "sobre"],
                  ["Planos", "planos"],
                  ["Central de ajuda", "ajuda"],
                  ["Programa de afiliados", "afiliados"],
                ],
              }).map(([k, v]) => (
                <div key={k}>
                  <b>{k}</b>
                  {v.map(([name, path]) => (
                    <a key={path} href={"/" + path + "/"}>
                      {name}
                    </a>
                  ))}
                </div>
              ))}
            </div>
            <div className="bottom">
              <span>© 2026 Nevila Chat</span>
              <a href="/privacidade/">Privacidade</a>
              <a href="/termos/">Termos de uso</a>
              <a href={app + "/login"}>Entrar</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
