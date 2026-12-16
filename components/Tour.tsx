"use client";
import { Play, X } from "lucide-react";
import { useRef, useState } from "react";
import dynamic from "next/dynamic";
const Film = dynamic(() => import("./Film"), {
  ssr: false,
  loading: () => <p>Preparando demonstração…</p>,
});
export function Tour() {
  const ref = useRef<HTMLDialogElement>(null);
  const [opened, set] = useState(false);
  return (
    <>
      <button
        className="btn white"
        onClick={() => {
          ref.current?.showModal();
          set(true);
        }}
      >
        <Play fill="currentColor" size={16} />
        Ver demonstração
      </button>
      <dialog
        ref={ref}
        aria-label="Demonstração do Nevila Chat"
        onClose={() => set(false)}
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close();
        }}
      >
        <div>
          <button
            className="close"
            aria-label="Fechar"
            onClick={() => ref.current?.close()}
          >
            <X />
          </button>
          {opened && <Film />}
        </div>
      </dialog>
    </>
  );
}
