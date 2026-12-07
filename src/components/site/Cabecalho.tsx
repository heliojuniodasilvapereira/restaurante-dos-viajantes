import { useEffect, useState } from "react";
import { restaurante } from "@/config/restaurante";
import { statusAtendimento, type Status } from "@/lib/horario";

export function Cabecalho() {
  const [status, setStatus] = useState<Status | null>(null);
  useEffect(() => {
    const at = () => setStatus(statusAtendimento(new Date(), restaurante));
    at();
    const id = setInterval(at, 60_000);
    return () => clearInterval(id);
  }, []);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto grid max-w-5xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3">
        <a href="#inicio" className="min-w-0 truncate font-display text-xl font-extrabold text-primary [font-stretch:75%]">
          {restaurante.nome}
        </a>
        <div className="shrink-0 text-right" aria-live="polite">
          {status ? (
            <>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold ${status.aberto ? "bg-open/15 text-open" : "bg-closed/15 text-closed"}`}
              >
                <span className={`size-2 rounded-full ${status.aberto ? "bg-open" : "bg-closed"}`} aria-hidden />
                {status.aberto ? "Aberto agora" : "Fechado agora"}
              </span>
              <p className="mt-0.5 text-xs text-muted-foreground">{status.texto}</p>
            </>
          ) : (
            <span className="inline-block h-7 w-28 rounded-full bg-muted" aria-hidden />
          )}
        </div>
      </div>
    </header>
  );
}
