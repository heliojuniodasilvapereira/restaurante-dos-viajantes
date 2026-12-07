import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { cardapio, categorias, type Categoria } from "@/config/restaurante";
import { brl } from "@/lib/pedido";

type Props = { qtds: Record<string, number>; alterar: (id: string, delta: number) => void };

export function Cardapio({ qtds, alterar }: Props) {
  const [ativa, setAtiva] = useState<Categoria>("refeicoes");
  const ir = (c: Categoria) => {
    setAtiva(c);
    document.getElementById(`cat-${c}`)?.scrollIntoView({ block: "start" });
  };
  return (
    <section id="cardapio" aria-labelledby="cardapio-titulo" className="mx-auto max-w-5xl scroll-mt-16 px-4 py-6">
      <h2 id="cardapio-titulo" className="text-3xl sm:text-4xl">Cardápio</h2>
      <nav className="sticky top-[61px] z-30 -mx-4 mt-3 flex gap-2 overflow-x-auto bg-background/95 px-4 py-3 backdrop-blur" aria-label="Categorias do cardápio">
        {categorias.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => ir(c.id)}
            aria-current={ativa === c.id}
            className={`min-h-11 shrink-0 rounded-full px-5 font-semibold transition-colors ${ativa === c.id ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}
          >
            {c.nome}
          </button>
        ))}
      </nav>
      {categorias.map((c) => (
        <div key={c.id} id={`cat-${c.id}`} className="scroll-mt-32 pt-4">
          <h3 className="text-2xl text-primary">{c.nome}</h3>
          <ul className="mt-3 grid gap-3 md:grid-cols-2">
            {cardapio.filter((i) => i.categoria === c.id).map((item) => {
              const q = qtds[item.id] ?? 0;
              return (
                <li key={item.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-border bg-card p-4">
                  <div className="min-w-0">
                    <p className="font-bold">{item.nome}</p>
                    <p className="text-sm text-muted-foreground">{item.descricao}</p>
                    <p className="mt-1 font-bold text-primary">{brl(item.preco)}</p>
                  </div>
                  {q === 0 ? (
                    <button type="button" onClick={() => alterar(item.id, 1)} aria-label={`Adicionar ${item.nome}`}
                      className="min-h-12 shrink-0 rounded-xl bg-accent px-5 font-bold text-accent-foreground">
                      Adicionar
                    </button>
                  ) : (
                    <div className="flex shrink-0 items-center gap-1 rounded-xl bg-secondary p-1" role="group" aria-label={`Quantidade de ${item.nome}`}>
                      <button type="button" onClick={() => alterar(item.id, -1)} aria-label={`Diminuir ${item.nome}`} className="grid size-11 place-items-center rounded-lg bg-card">
                        <Minus className="size-5" aria-hidden />
                      </button>
                      <span key={q} className="animate-pop w-8 text-center text-lg font-bold" aria-live="polite">{q}</span>
                      <button type="button" onClick={() => alterar(item.id, 1)} aria-label={`Aumentar ${item.nome}`} className="grid size-11 place-items-center rounded-lg bg-accent text-accent-foreground">
                        <Plus className="size-5" aria-hidden />
                      </button>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </section>
  );
}
