"use client";
import { useState, useEffect } from "react";
import { ArrowUpRight, ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { menu, register, app } from "./links";
export function Nav() {
  const [open, set] = useState(""),
    [mobile, toggle] = useState(false);
  useEffect(() => {
    const close = () => {
      set("");
      toggle(false);
    };
    const outside = (e: Event) => {
      if (
        !e
          .composedPath()
          .some((node) => node instanceof Element && node.matches(".navbar")) ||
        e.composedPath().some((node) => node instanceof HTMLAnchorElement)
      )
        close();
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("click", outside);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("click", outside);
      document.removeEventListener("keydown", key);
    };
  }, []);
  return (
    <header className="navbar">
      <div className="wrap navrow">
        <a href="/">
          <img className="logo" alt="Nevila Chat" src="/nevila.svg" />
        </a>
        <nav className={mobile ? "mobile" : ""}>
          {Object.entries(menu).map(([k, v]) => (
            <div className="drop" key={k}>
              <button
                aria-expanded={open === k}
                onClick={() => set(open === k ? "" : k)}
              >
                {k}
                <ChevronDown size={15} />
              </button>
              {open === k && (
                <div className="dropdown">
                  {v.map(([name, path]) => (
                    <a key={path} href={"/" + path + "/"}>
                      {name}
                      <ArrowRight size={15} />
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
          <a href="/planos/">Planos</a>
          <a href="/ajuda/">Central de ajuda</a>
          <a className="mobileLogin" href={app + "/login"}>
            Entrar
          </a>
        </nav>
        <div className="account">
          <a href={app + "/login"}>Entrar</a>
          <a className="btn small" href={register}>
            Criar conta <ArrowUpRight size={17} />
          </a>
          <button
            aria-expanded={mobile}
            aria-label="Menu"
            onClick={() => toggle(!mobile)}
          >
            {mobile ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
