import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useMemo, useState } from "react";
import { cardapio } from "@/config/restaurante";
import type { Linha } from "@/lib/pedido";
import { Cabecalho } from "@/components/site/Cabecalho";
import { Hero } from "@/components/site/Hero";
import { Galeria } from "@/components/site/Galeria";
import { Cardapio } from "@/components/site/Cardapio";
import { Carrinho } from "@/components/site/Carrinho";
import { Caravanas } from "@/components/site/Caravanas";
import { OndeEstamos } from "@/components/site/OndeEstamos";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Restaurante dos Viajantes — Buffet e picanha em Itaberaí" },
      { name: "description", content: "Buffet à vontade e picanha no espeto em Itaberaí - GO. Escolha os itens e envie o pedido pelo WhatsApp." },
      { property: "og:title", content: "Restaurante dos Viajantes — Parou, comeu bem." },
      { property: "og:description", content: "Buffet à vontade e picanha no espeto em Itaberaí - GO. Peça pelo WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [qtds, setQtds] = useState<Record<string, number>>({});
  const alterar = useCallback((id: string, delta: number) => {
    setQtds((p) => ({ ...p, [id]: Math.max(0, Math.min(99, (p[id] ?? 0) + delta)) }));
  }, []);
  const linhas = useMemo<Linha[]>(
    () => cardapio.flatMap((item) => { const qtd = qtds[item.id] ?? 0; return qtd > 0 ? [{ item, qtd }] : []; }),
    [qtds],
  );
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Cabecalho />
      <main>
        <Hero />
        <Galeria />
        <Cardapio qtds={qtds} alterar={alterar} />
        <Caravanas />
        <OndeEstamos />
      </main>
      <Carrinho linhas={linhas} alterar={alterar} />
    </div>
  );
}
