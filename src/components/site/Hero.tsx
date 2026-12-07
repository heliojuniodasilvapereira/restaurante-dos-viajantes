import { Star, Baby, Bus } from "lucide-react";
import { restaurante } from "@/config/restaurante";

export function Hero() {
  return (
    <section id="inicio" className="mx-auto max-w-5xl px-4 pt-5 pb-8">
      <div className="rounded-3xl bg-sign p-1.5 shadow-lg">
        <div className="rounded-[1.25rem] border-4 border-sign-border px-5 py-8 text-sign-foreground sm:px-10 sm:py-12">
          <p className="text-sm font-semibold tracking-wide uppercase opacity-90">Itaberaí · GO</p>
          <h1 className="mt-2 text-5xl leading-none sm:text-7xl">Parou, comeu bem.</h1>
          <p className="mt-4 max-w-xl text-lg opacity-95">
            Buffet à vontade e picanha no espeto para quem está de passagem ou mora aqui.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
            <span className="inline-flex items-center gap-1.5">
              <Star className="size-4 fill-accent text-accent" aria-hidden />
              {restaurante.notaGoogle} no Google ({restaurante.avaliacoesGoogle} avaliações)
            </span>
            <span>{restaurante.faixaPreco}</span>
          </div>
          <a
            href="#cardapio"
            className="mt-7 inline-flex min-h-14 items-center justify-center rounded-xl bg-accent px-7 text-lg font-bold text-accent-foreground shadow-md transition-transform hover:-translate-y-0.5"
          >
            Ver cardápio e pedir
          </a>
        </div>
      </div>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Diferenciais">
        <li className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground">
          <Baby className="size-4" aria-hidden /> Cadeirinhas altas
        </li>
        <li className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground">
          <Bus className="size-4" aria-hidden /> Atendemos caravanas
        </li>
      </ul>
    </section>
  );
}
