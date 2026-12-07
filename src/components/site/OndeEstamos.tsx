import { MapPin, Phone } from "lucide-react";
import { restaurante } from "@/config/restaurante";

const turnos = (t: { abre: string; fecha: string }[]) => t.map((x) => `${x.abre} às ${x.fecha}`).join(" e ");

export function OndeEstamos() {
  const h = restaurante.horarios;
  return (
    <section aria-labelledby="onde-titulo" className="mx-auto max-w-5xl px-4 pt-6 pb-32">
      <h2 id="onde-titulo" className="text-3xl sm:text-4xl">Onde estamos</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="flex gap-2"><MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />{restaurante.endereco}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a href={`tel:${restaurante.telefoneLink}`} className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-5 font-bold text-primary-foreground">
              <Phone className="size-5" aria-hidden /> Ligar {restaurante.telefoneExibicao}
            </a>
            <a href={restaurante.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-xl border-2 border-primary px-5 font-bold text-primary">
              Ver rota no Google Maps
            </a>
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="text-xl">Horário de atendimento</h3>
          <dl className="mt-2 space-y-2">
            <div><dt className="font-semibold">Segunda a sexta</dt><dd className="text-muted-foreground">{turnos(h.semana)}</dd></div>
            <div><dt className="font-semibold">Sábados, domingos e feriados</dt><dd className="text-muted-foreground">{turnos(h.fimDeSemanaEFeriado)}</dd></div>
            <div><dt className="font-semibold">Caravanas</dt><dd className="text-muted-foreground">Até as {restaurante.caravanasAte}, todos os dias, com aviso prévio</dd></div>
          </dl>
        </div>
      </div>
      <p className="mt-8 text-center text-sm text-muted-foreground">{restaurante.nome} · {restaurante.slogan}</p>
    </section>
  );
}
