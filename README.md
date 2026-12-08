# Restaurante Dos Viajantes

Crie um site de pedidos para o "Restaurante dos Viajantes", um restaurante self-service com buffet à vontade e picanha no espeto em Itaberaí, Goiás. O cliente deve abrir o site, escolher os itens e enviar o pedido pronto pelo WhatsApp em poucos toques. Todo o texto em português do Brasil.



DADOS REAIS

- Nome: Restaurante dos Viajantes

- Slogan: "Sua refeição com mais sabor"

- Endereço: Av. Goiás, Jardim Cabral, Itaberaí - GO, 76630-000

- Telefone e WhatsApp: (62) 99653-5886 (link wa.me/5562996535886)

- Nota no Google: 4,2 (243 avaliações)

- Faixa de preço: R$ 40 a R$ 60 por pessoa

- Diferenciais: buffet à vontade, picanha no espeto, cadeirinhas altas para crianças e atendimento a caravanas

- O buffet tem pratos quentes (frango assado, carnes, farofa, feijão, batata, pizza), saladas variadas (folhas, legumes, maionese, saladas prontas) e acompanhamentos.



HORÁRIO DE ATENDIMENTO (dois turnos por dia, em uma configuração fácil de editar)

- Segunda a sexta: 10:00 às 14:30 e 18:00 às 21:00

- Sábados, domingos e feriados: 10:00 às 14:30 e 18:00 às 20:00

- Caravanas: toleradas até as 22:00 em todos os dias (avisar com antecedência pelo WhatsApp)



VISUAL

- Mobile-first, pois a maioria acessa pelo celular. Também responsivo no desktop.

- Inspirado em placa de rodovia brasileira, já que o restaurante atende viajantes: verde-floresta (#0B5D3B) como cor principal, amarelo-estrada (#F2B705) nos botões de ação, fundo off-white e texto verde bem escuro.

- Hero com um painel verde de borda branca, como uma placa, com o título "Parou, comeu bem." e o botão "Ver cardápio e pedir".

- Tipografia: Archivo condensada, em peso forte, nos títulos, e Figtree no texto.

- Visual limpo, bordas arredondadas, sem excesso de efeitos. Suporte a modo escuro.

- Botões grandes e fáceis de tocar.



FOTOS

- Galeria que rola para o lado, logo antes do cardápio, com o título "Sua refeição com mais sabor" e 4 fotos com legenda:

  1. Picanha no espeto, servida na hora

  2. Pratos quentes do buffet

  3. Saladas, folhas e legumes

  4. Saladas prontas e maionese

- Imagens leves (largura máxima de 640 px), com lazy loading, texto alternativo e cantos arredondados.

- Deixe fácil trocar as fotos por outras no futuro.



ESTRUTURA

1. Topo fixo com o nome e o selo "Aberto agora" ou "Fechado agora", calculado pelo horário de Brasília e pelos dois turnos. Se fechado, mostrar quando abre de novo (ex.: "Abre hoje às 18:00").

2. Hero com o título, uma frase curta, a nota 4,2 do Google, a faixa de preço e os selos "Cadeirinhas altas" e "Atendemos caravanas".

3. Galeria de fotos.

4. Cardápio com abas fixas por categoria: Refeições, Bebidas e Sobremesas. Cada item tem nome, descrição, preço e botão "Adicionar" que vira controle de quantidade (+ e −).

5. Barra fixa no rodapé com o total e a quantidade de itens, que abre o carrinho em uma gaveta inferior.

6. Carrinho com itens, quantidades, subtotal, taxa de entrega (quando houver) e total.

7. Formulário: nome, telefone, forma de recebimento (comer no restaurante, retirar no balcão ou entrega), endereço (só na entrega), pagamento (Pix, cartão ou dinheiro) e observações.

8. Botão "Enviar pedido pelo WhatsApp", que valida os campos e abre o WhatsApp com a mensagem formatada: itens, quantidades, total, forma de recebimento, pagamento e dados do cliente.

9. Bloco "Caravanas e grupos": texto curto explicando que o restaurante atende caravanas até as 22:00 e um botão "Avisar nossa chegada" que abre o WhatsApp com uma mensagem pronta (nome do grupo, número de pessoas e horário previsto).

10. Seção "Onde estamos" com endereço, horários dos dois turnos, botão de ligar e link para a rota no Google Maps.



CARDÁPIO INICIAL (preços de exemplo, em um arquivo de dados fácil de editar)

- Refeições: Buffet à vontade (por pessoa) R$ 49,90, Marmitex média R$ 24,90, Marmitex grande R$ 29,90

- Bebidas: Refrigerante lata R$ 6,00, Suco natural R$ 8,00, Água R$ 4,00

- Sobremesas: Sobremesa do dia R$ 9,00



FUNCIONALIDADES

- Carrinho funcional com total em tempo real e valores em reais (R$).

- Taxa de entrega e pedido mínimo configuráveis.

- Animação leve ao adicionar um item.

- Acessibilidade: foco visível, rótulos nos botões e respeito à preferência de movimento reduzido.

- Sem login e sem banco de dados: tudo roda no navegador e o pedido sai pelo WhatsApp.

- Código organizado, com um arquivo único de configuração (nome, telefone, horários, taxa de entrega e cardápio).

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://restaurante-dos-viajantes.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/a511ce53-9d86-4c0d-a022-304199f41f0d).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
