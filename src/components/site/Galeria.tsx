import { fotos, restaurante } from "@/config/restaurante";

export function Galeria() {
  return (
    <section aria-labelledby="galeria-titulo" className="mx-auto max-w-5xl py-6">
      <h2 id="galeria-titulo" className="px-4 text-3xl sm:text-4xl">{restaurante.slogan}</h2>
      <ul className="mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-3" tabIndex={0} aria-label="Fotos do restaurante">
        {fotos.map((f) => (
          <li key={f.legenda} className="w-[78%] shrink-0 snap-start sm:w-[45%] lg:w-[31%]">
            <figure>
              <img src={f.src} alt={f.alt} width={640} height={480} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-2xl bg-muted object-cover" />
              <figcaption className="mt-2 text-sm font-semibold">{f.legenda}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
