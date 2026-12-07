import { useState } from "react";
import { Bus } from "lucide-react";
import { restaurante } from "@/config/restaurante";
import { linkWhatsapp } from "@/lib/pedido";

const campo = "mt-1 block min-h-12 w-full rounded-xl border border-input bg-background px-3 text-base text-foreground";

export function Caravanas() {
  const [g, setG] = useState({ grupo: "", pessoas: "", horario: "" });
  const msg = [
    `Olá! Somos uma caravana e queremos avisar nossa chegada ao ${restaurante.nome}.`,
    `Nome do grupo: ${g.grupo.trim() || "____"}`,
    `Número de pessoas: ${g.pessoas.trim() || "____"}`,
    `Horário previsto: ${g.horario || "____"}`,
  ].join("\n");
  return (
    <section aria-labelledby="caravanas-titulo" className="mx-auto max-w-5xl px-4 py-6">
      <div className="rounded-3xl bg-sign p-1.5">
        <div className="rounded-[1.25rem] border-4 border-sign-border p-5 text-sign-foreground sm:p-8">
          <h2 id="caravanas-titulo" className="flex items-center gap-2 text-3xl"><Bus className="size-7" aria-hidden /> Caravanas e grupos</h2>
          <p className="mt-2 max-w-xl opacity-95">
            Atendemos caravanas todos os dias até as {restaurante.caravanasAte}. Avise com antecedência pelo WhatsApp para prepararmos tudo.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <label className="font-semibold">Nome do grupo<input className={campo} value={g.grupo} maxLength={60} onChange={(e) => setG({ ...g, grupo: e.target.value })} /></label>
            <label className="font-semibold">Número de pessoas<input className={campo} inputMode="numeric" value={g.pessoas} maxLength={4} onChange={(e) => setG({ ...g, pessoas: e.target.value.replace(/\D/g, "") })} /></label>
            <label className="font-semibold">Horário previsto<input className={campo} type="time" value={g.horario} onChange={(e) => setG({ ...g, horario: e.target.value })} /></label>
          </div>
          <a href={linkWhatsapp(restaurante.whatsapp, msg)} target="_blank" rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-14 items-center rounded-xl bg-accent px-7 text-lg font-bold text-accent-foreground">
            Avisar nossa chegada
          </a>
        </div>
      </div>
    </section>
  );
}
