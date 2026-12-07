import { Minus, Plus, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from "@/components/ui/drawer";
import { restaurante } from "@/config/restaurante";
import {
  brl, formSchema, linkWhatsapp, mensagemPedido, pagamentoNomes, recebimentoNomes,
  totais, type Linha, type Pagamento, type Recebimento,
} from "@/lib/pedido";

type Props = { linhas: Linha[]; alterar: (id: string, delta: number) => void };

const campo = "mt-1 block min-h-12 w-full rounded-xl border border-input bg-background px-3 text-base";

export function Carrinho({ linhas, alterar }: Props) {
  const [aberto, setAberto] = useState(false);
  const [f, setF] = useState({ nome: "", telefone: "", recebimento: "" as Recebimento | "", endereco: "", pagamento: "" as Pagamento | "", observacoes: "" });
  const [erros, setErros] = useState<Record<string, string>>({});
  const t = totais(linhas, f.recebimento || "restaurante", restaurante.entrega.taxa);
  const { pedidoMinimo, taxa } = restaurante.entrega;

  if (t.itens === 0 && !aberto) return null;

  const enviar = () => {
    if (linhas.length === 0) return setErros({ geral: "Adicione pelo menos um item." });
    const r = formSchema.safeParse(f);
    const e: Record<string, string> = {};
    if (!r.success) for (const i of r.error.issues) e[String(i.path[0])] ??= i.message;
    if (f.recebimento === "entrega" && t.subtotal < pedidoMinimo)
      e["geral"] = `O pedido mínimo para entrega é ${brl(pedidoMinimo)}.`;
    setErros(e);
    if (!r.success || e["geral"]) return;
    window.open(linkWhatsapp(restaurante.whatsapp, mensagemPedido(restaurante.nome, linhas, r.data, taxa)), "_blank", "noopener");
  };

  const set = (k: keyof typeof f) => (ev: { target: { value: string } }) => setF((p) => ({ ...p, [k]: ev.target.value }));
  const erro = (k: string) => erros[k] && <p id={`erro-${k}`} className="mt-1 text-sm font-semibold text-destructive">{erros[k]}</p>;

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 backdrop-blur">
        <button type="button" onClick={() => setAberto(true)}
          className="mx-auto flex min-h-14 w-full max-w-xl items-center justify-between gap-3 rounded-2xl bg-primary px-5 text-primary-foreground shadow-lg">
          <span className="inline-flex items-center gap-2 font-semibold">
            <ShoppingBag className="size-5" aria-hidden />
            <span key={t.itens} className="animate-pop">{t.itens} {t.itens === 1 ? "item" : "itens"}</span>
          </span>
          <span className="font-bold">Ver pedido · {brl(t.subtotal)}</span>
        </button>
      </div>

      <Drawer open={aberto} onOpenChange={setAberto} shouldScaleBackground={false}>
        <DrawerContent className="max-h-[92dvh]">
          <div className="mx-auto w-full max-w-xl overflow-y-auto px-4 pb-6">
            <DrawerHeader className="px-0 text-left">
              <DrawerTitle className="font-display text-3xl font-extrabold [font-stretch:75%]">Seu pedido</DrawerTitle>
              <DrawerDescription>Confira os itens e preencha seus dados.</DrawerDescription>
            </DrawerHeader>

            {linhas.length === 0 ? <p className="py-4 text-muted-foreground">Seu carrinho está vazio.</p> : (
              <ul className="divide-y divide-border">
                {linhas.map(({ item, qtd }) => (
                  <li key={item.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3">
                    <div className="min-w-0">
                      <p className="font-semibold">{item.nome}</p>
                      <p className="text-sm text-muted-foreground">{brl(item.preco)} cada · {brl(item.preco * qtd)}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button type="button" onClick={() => alterar(item.id, -1)} aria-label={`Diminuir ${item.nome}`} className="grid size-11 place-items-center rounded-lg bg-secondary"><Minus className="size-5" aria-hidden /></button>
                      <span className="w-7 text-center font-bold">{qtd}</span>
                      <button type="button" onClick={() => alterar(item.id, 1)} aria-label={`Aumentar ${item.nome}`} className="grid size-11 place-items-center rounded-lg bg-accent text-accent-foreground"><Plus className="size-5" aria-hidden /></button>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <dl className="mt-3 space-y-1 rounded-2xl bg-secondary p-4 text-secondary-foreground">
              <div className="flex justify-between"><dt>Subtotal</dt><dd>{brl(t.subtotal)}</dd></div>
              {t.taxa > 0 && <div className="flex justify-between"><dt>Taxa de entrega</dt><dd>{brl(t.taxa)}</dd></div>}
              <div className="flex justify-between text-lg font-bold"><dt>Total</dt><dd>{brl(t.total)}</dd></div>
              {f.recebimento === "entrega" && <p className="text-xs">Pedido mínimo para entrega: {brl(pedidoMinimo)}</p>}
            </dl>

            <form className="mt-5 space-y-4" noValidate onSubmit={(e) => { e.preventDefault(); enviar(); }}>
              <label className="block font-semibold">Nome
                <input className={campo} value={f.nome} onChange={set("nome")} autoComplete="name" maxLength={80} aria-invalid={!!erros["nome"]} aria-describedby="erro-nome" />
                {erro("nome")}
              </label>
              <label className="block font-semibold">Telefone (WhatsApp)
                <input className={campo} value={f.telefone} onChange={set("telefone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="(62) 99999-9999" maxLength={20} aria-invalid={!!erros["telefone"]} aria-describedby="erro-telefone" />
                {erro("telefone")}
              </label>
              <fieldset>
                <legend className="font-semibold">Forma de recebimento</legend>
                <div className="mt-1 grid gap-2 sm:grid-cols-3">
                  {(Object.keys(recebimentoNomes) as Recebimento[]).map((k) => (
                    <label key={k} className="flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border border-input px-3 has-[:checked]:border-primary has-[:checked]:bg-secondary">
                      <input type="radio" name="recebimento" value={k} checked={f.recebimento === k} onChange={set("recebimento")} className="size-5 accent-[var(--primary)]" />
                      {recebimentoNomes[k]}
                    </label>
                  ))}
                </div>
                {erro("recebimento")}
              </fieldset>
              {f.recebimento === "entrega" && (
                <label className="block font-semibold">Endereço de entrega
                  <input className={campo} value={f.endereco} onChange={set("endereco")} autoComplete="street-address" placeholder="Rua, número, bairro e referência" maxLength={200} aria-invalid={!!erros["endereco"]} aria-describedby="erro-endereco" />
                  {erro("endereco")}
                </label>
              )}
              <fieldset>
                <legend className="font-semibold">Pagamento</legend>
                <div className="mt-1 grid grid-cols-3 gap-2">
                  {(Object.keys(pagamentoNomes) as Pagamento[]).map((k) => (
                    <label key={k} className="flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border border-input px-3 has-[:checked]:border-primary has-[:checked]:bg-secondary">
                      <input type="radio" name="pagamento" value={k} checked={f.pagamento === k} onChange={set("pagamento")} className="size-5 accent-[var(--primary)]" />
                      {pagamentoNomes[k]}
                    </label>
                  ))}
                </div>
                {erro("pagamento")}
              </fieldset>
              <label className="block font-semibold">Observações
                <textarea className={`${campo} min-h-20 py-2`} value={f.observacoes} onChange={set("observacoes")} maxLength={300} placeholder="Ex.: sem cebola, troco para R$ 100" />
                {erro("observacoes")}
              </label>
              {erro("geral")}
              <button type="submit" className="min-h-14 w-full rounded-2xl bg-accent text-lg font-bold text-accent-foreground shadow-md">
                Enviar pedido pelo WhatsApp
              </button>
            </form>
          </div>
        </DrawerContent>
      </Drawer>
    </>
  );
}
