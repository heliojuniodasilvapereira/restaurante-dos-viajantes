import type { Turno } from "@/config/restaurante";

export type ConfigHorario = {
  horarios: { semana: Turno[]; fimDeSemanaEFeriado: Turno[] };
  feriados: string[];
  fusoHorario: string;
};

const DIAS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
const min = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
};

/** Data/hora local no fuso do restaurante. */
export function agoraNoFuso(data: Date, fuso: string) {
  const p = new Intl.DateTimeFormat("en-CA", {
    timeZone: fuso, year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(data);
  const g = (t: string) => p.find((x) => x.type === t)?.value ?? "0";
  const ano = Number(g("year")), mes = Number(g("month")), dia = Number(g("day"));
  return { ano, mes, dia, minutos: Number(g("hour")) * 60 + Number(g("minute")) };
}

function turnosDoDia(ano: number, mes: number, dia: number, cfg: ConfigHorario) {
  const d = new Date(Date.UTC(ano, mes - 1, dia));
  const mmdd = `${String(mes).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;
  const feriado = cfg.feriados.includes(mmdd) || cfg.feriados.includes(`${ano}-${mmdd}`);
  const dow = d.getUTCDay();
  const fds = dow === 0 || dow === 6 || feriado;
  return { turnos: fds ? cfg.horarios.fimDeSemanaEFeriado : cfg.horarios.semana, dow };
}

export type Status = { aberto: boolean; texto: string };

export function statusAtendimento(data: Date, cfg: ConfigHorario): Status {
  const { ano, mes, dia, minutos } = agoraNoFuso(data, cfg.fusoHorario);
  const hoje = turnosDoDia(ano, mes, dia, cfg);
  const atual = hoje.turnos.find((t) => minutos >= min(t.abre) && minutos < min(t.fecha));
  if (atual) return { aberto: true, texto: `Aberto até ${atual.fecha}` };
  const prox = hoje.turnos.find((t) => min(t.abre) > minutos);
  if (prox) return { aberto: false, texto: `Abre hoje às ${prox.abre}` };
  for (let i = 1; i <= 7; i++) {
    const d = new Date(Date.UTC(ano, mes - 1, dia + i));
    const r = turnosDoDia(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(), cfg);
    const t = r.turnos[0];
    if (t) {
      const quando = i === 1 ? "amanhã" : DIAS[r.dow] ?? "";
      return { aberto: false, texto: `Abre ${quando} às ${t.abre}` };
    }
  }
  return { aberto: false, texto: "Fechado" };
}
