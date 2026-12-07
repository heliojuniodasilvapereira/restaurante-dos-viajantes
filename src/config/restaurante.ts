// ARQUIVO ÚNICO DE CONFIGURAÇÃO — edite aqui nome, telefone, horários, taxas, cardápio e fotos.
import fotoPicanha from "@/assets/fotos/picanha.jpg";
import fotoPratosQuentes from "@/assets/fotos/pratos-quentes.jpg";
import fotoSaladas from "@/assets/fotos/saladas.jpg";
import fotoMaionese from "@/assets/fotos/maionese.jpg";

export type Turno = { abre: string; fecha: string }; // "HH:MM"

export const restaurante = {
  nome: "Restaurante dos Viajantes",
  slogan: "Sua refeição com mais sabor",
  endereco: "Av. Goiás, Jardim Cabral, Itaberaí - GO, 76630-000",
  telefoneExibicao: "(62) 99653-5886",
  telefoneLink: "+5562996535886",
  whatsapp: "5562996535886",
  mapsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent("Restaurante dos Viajantes, Av. Goiás, Jardim Cabral, Itaberaí - GO"),
  notaGoogle: "4,2",
  avaliacoesGoogle: 243,
  faixaPreco: "R$ 40 a R$ 60 por pessoa",
  fusoHorario: "America/Sao_Paulo",

  // Dois turnos por dia. Chaves: 0 = domingo ... 6 = sábado.
  horarios: {
    semana: [
      { abre: "10:00", fecha: "14:30" },
      { abre: "18:00", fecha: "21:00" },
    ],
    fimDeSemanaEFeriado: [
      { abre: "10:00", fecha: "14:30" },
      { abre: "18:00", fecha: "20:00" },
    ],
  } satisfies Record<string, Turno[]>,
  caravanasAte: "22:00",
  // Feriados no formato "MM-DD" (fixos) ou "AAAA-MM-DD" (móveis).
  feriados: ["01-01", "04-21", "05-01", "09-07", "10-12", "11-02", "11-15", "11-20", "12-25"],

  entrega: {
    taxa: 5, // R$
    pedidoMinimo: 30, // R$, vale para pedidos com entrega
  },
};

export type Categoria = "refeicoes" | "bebidas" | "sobremesas";
export const categorias: { id: Categoria; nome: string }[] = [
  { id: "refeicoes", nome: "Refeições" },
  { id: "bebidas", nome: "Bebidas" },
  { id: "sobremesas", nome: "Sobremesas" },
];

export type ItemCardapio = {
  id: string;
  categoria: Categoria;
  nome: string;
  descricao: string;
  preco: number;
};

export const cardapio: ItemCardapio[] = [
  { id: "buffet", categoria: "refeicoes", nome: "Buffet à vontade (por pessoa)", descricao: "Pratos quentes, saladas, acompanhamentos e picanha no espeto.", preco: 49.9 },
  { id: "marmitex-media", categoria: "refeicoes", nome: "Marmitex média", descricao: "Arroz, feijão, carne do dia, farofa e salada.", preco: 24.9 },
  { id: "marmitex-grande", categoria: "refeicoes", nome: "Marmitex grande", descricao: "Porção caprichada para quem está com fome de estrada.", preco: 29.9 },
  { id: "refri-lata", categoria: "bebidas", nome: "Refrigerante lata", descricao: "350 ml, bem gelado.", preco: 6 },
  { id: "suco", categoria: "bebidas", nome: "Suco natural", descricao: "Fruta da estação, feito na hora.", preco: 8 },
  { id: "agua", categoria: "bebidas", nome: "Água", descricao: "Garrafa 500 ml, com ou sem gás.", preco: 4 },
  { id: "sobremesa-dia", categoria: "sobremesas", nome: "Sobremesa do dia", descricao: "Pergunte qual é a de hoje.", preco: 9 },
];

// Para trocar uma foto: coloque o novo arquivo em src/assets/fotos e mude o import acima.
export const fotos = [
  { src: fotoPicanha, legenda: "Picanha no espeto, servida na hora", alt: "Picanha no espeto sendo fatiada na churrasqueira" },
  { src: fotoPratosQuentes, legenda: "Pratos quentes do buffet", alt: "Bandejas do buffet com frango assado, carnes, farofa, feijão e batata" },
  { src: fotoSaladas, legenda: "Saladas, folhas e legumes", alt: "Balcão de saladas com folhas, tomate, pepino e cenoura" },
  { src: fotoMaionese, legenda: "Saladas prontas e maionese", alt: "Tigelas de maionese de batata e saladas prontas" },
];
