import { z } from "zod";
import type { ItemCardapio } from "@/config/restaurante";

export const brl = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export type Recebimento = "restaurante" | "balcao" | "entrega";
export const recebimentoNomes: Record<Recebimento, string> = {
  restaurante: "Comer no restaurante",
  balcao: "Retirar no balcão",
  entrega: "Entrega",
};
export type Pagamento = "pix" | "cartao" | "dinheiro";
export const pagamentoNomes: Record<Pagamento, string> = { pix: "Pix", cartao: "Cartão", dinheiro: "Dinheiro" };

export type Linha = { item: ItemCardapio; qtd: number };

export function totais(linhas: Linha[], recebimento: Recebimento, taxaEntrega: number) {
  const subtotal = Math.round(linhas.reduce((s, l) => s + l.item.preco * l.qtd, 0) * 100) / 100;
  const taxa = recebimento === "entrega" && linhas.length > 0 ? taxaEntrega : 0;
  const itens = linhas.reduce((s, l) => s + l.qtd, 0);
  return { subtotal, taxa, total: Math.round((subtotal + taxa) * 100) / 100, itens };
}

export const formSchema = z
  .object({
    nome: z.string().trim().min(2, "Informe seu nome").max(80, "Nome muito longo"),
    telefone: z.string().trim().refine((v) => /^\d{10,11}$/.test(v.replace(/\D/g, "")), "Telefone com DDD, ex.: (62) 99999-9999"),
    recebimento: z.enum(["restaurante", "balcao", "entrega"], { message: "Escolha como vai receber" }),
    endereco: z.string().trim().max(200, "Endereço muito longo"),
    pagamento: z.enum(["pix", "cartao", "dinheiro"], { message: "Escolha a forma de pagamento" }),
    observacoes: z.string().trim().max(300, "Máximo de 300 caracteres"),
  })
  .refine((d) => d.recebimento !== "entrega" || d.endereco.length >= 8, {
    path: ["endereco"],
    message: "Informe o endereço completo para entrega",
  });
export type DadosPedido = z.infer<typeof formSchema>;

export function mensagemPedido(nomeRestaurante: string, linhas: Linha[], d: DadosPedido, taxaEntrega: number) {
  const t = totais(linhas, d.recebimento, taxaEntrega);
  const l = [
    `*Pedido — ${nomeRestaurante}*`,
    "",
    ...linhas.map((x) => `${x.qtd}x ${x.item.nome} — ${brl(x.item.preco * x.qtd)}`),
    "",
    `Subtotal: ${brl(t.subtotal)}`,
    ...(t.taxa > 0 ? [`Taxa de entrega: ${brl(t.taxa)}`] : []),
    `*Total: ${brl(t.total)}*`,
    "",
    `Recebimento: ${recebimentoNomes[d.recebimento]}`,
    ...(d.recebimento === "entrega" ? [`Endereço: ${d.endereco}`] : []),
    `Pagamento: ${pagamentoNomes[d.pagamento]}`,
    "",
    `Nome: ${d.nome}`,
    `Telefone: ${d.telefone}`,
    ...(d.observacoes ? [`Observações: ${d.observacoes}`] : []),
  ];
  return l.join("\n");
}

export const linkWhatsapp = (numero: string, texto: string) =>
  `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
