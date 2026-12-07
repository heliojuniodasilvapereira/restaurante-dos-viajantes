import { describe, expect, it } from "vitest";
import { statusAtendimento } from "@/lib/horario";
import { totais } from "@/lib/pedido";
import { cardapio, restaurante } from "@/config/restaurante";

// Brasília = UTC-3
const br = (iso: string) => new Date(iso + "-03:00");

describe("horário de atendimento", () => {
  it("aberto na segunda às 11:00", () => expect(statusAtendimento(br("2026-12-07T11:00:00"), restaurante).aberto).toBe(true));
  it("fechado entre turnos, abre às 18:00", () =>
    expect(statusAtendimento(br("2026-12-07T15:00:00"), restaurante).texto).toBe("Abre hoje às 18:00"));
  it("sábado fecha às 20:00", () => expect(statusAtendimento(br("2026-12-05T20:30:00"), restaurante).aberto).toBe(false));
  it("segunda às 20:30 ainda aberto", () => expect(statusAtendimento(br("2026-12-07T20:30:00"), restaurante).aberto).toBe(true));
  it("feriado (Natal, sexta) fecha às 20:00", () => expect(statusAtendimento(br("2026-12-25T20:30:00"), restaurante).aberto).toBe(false));
  it("depois do expediente abre amanhã", () =>
    expect(statusAtendimento(br("2026-12-07T22:00:00"), restaurante).texto).toBe("Abre amanhã às 10:00"));
});

describe("totais", () => {
  const buffet = cardapio[0]!;
  it("taxa só na entrega", () => {
    expect(totais([{ item: buffet, qtd: 2 }], "entrega", 5).total).toBe(104.8);
    expect(totais([{ item: buffet, qtd: 2 }], "balcao", 5).total).toBe(99.8);
  });
});
