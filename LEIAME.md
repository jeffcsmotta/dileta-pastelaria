# Dileta Pastelaria — demo de site + proposta

Gerado em 19/08/2026. Estrutura, formato e preços do cardápio vieram do
cardápio online oficial da Dileta (`dileta.wdelivery.com.br`); a
`proposta.html` foi montada no modelo mais atual do BaitaKão
(`clientes/baitakao/proposta.html`), por pedido do Jeff.

Arquivos: `index.html` (demo do canal de pedido), `proposta.html` (pitch
comercial), `style.css`, `app.js`, `assets/`.

Abrir com `python -m http.server` na pasta — não abrir por `file://`, o
carrinho depende de JS.

---

## Como os dados do cardápio foram obtidos

`dileta.wdelivery.com.br` é um app Angular/Ionic (whitelabel da plataforma
Unemix) — o HTML servido vem vazio, o cardápio é montado inteiramente por
JS depois de carregar. Sem endpoint documentado, então reconstruí a
chamada real a partir do bundle:

1. Nos JS do site (`main.*.js`) aparece a API base `https://api.unemix.com.br`
   e a rota `profile4api/getProfile`, que recebe `{"domain": "<host>"}` e
   devolve o `profile_id` da loja (`144` para a Dileta) junto com config de
   marca (nome, cor do header, logo, SEO).
2. Buscando o padrão de nomenclatura das rotas (`modulo4api/acao`) e
   testando módulos prováveis, `shop4api/getMenu` respondeu com um erro
   *diferente* de "módulo não encontrado" ao receber `shop_id` — sinal de
   que o módulo existia e faltava parâmetro.
3. `POST https://api.unemix.com.br/api/shop4api/getMenu` com body
   `{"profile_id":"144","shop_id":"144"}` devolve o cardápio completo em
   JSON: 10 categorias, cada uma com produtos (nome, descrição quando
   cadastrada, preço, foto no S3 da Unemix).
4. `shop4api/getInfo` com o mesmo body devolve endereço operacional,
   horário do dia, nota interna da plataforma e tempo de entrega.

Isso é raspagem de uma API pública (sem autenticação, sem contornar
nenhum controle de acesso) do próprio canal online que a Dileta já usa e
divulga — mesma natureza do que já fizemos com a API pública do iFood em
outros projetos da pasta `clientes/`. Útil registrar aqui porque, se os
preços mudarem, a chamada acima serve para atualizar o cardápio de novo.

---

## O que é dado real e de onde veio

**Cardápio (`api.unemix.com.br/api/shop4api/getMenu`, consultado em
19/08/2026, `shop_id` 144):**

- 10 categorias reais: Combo do Dia, Pastéis Gourmet, Pastéis Salgados,
  Pastéis Doces, Pastéis Doces Especiais, Rocca de Fiar, Petiscos,
  Sobremesas, Bebidas (a 10ª, um banner de prêmio, virou selo de
  confiança — ver abaixo).
- 52 produtos com nome, preço e tamanho (M/G quando existe) reais, iguais
  aos praticados no cardápio online no momento da consulta.
- Descrições: usadas as descrições reais da API quando existiam. Cerca de
  15 itens sem descrição cadastrada (a maioria dos "Pastéis Salgados"
  simples, tipo "Chester", "Bacon com Mussarela") ganharam uma frase curta
  escrita a partir do nome do sabor — plausível, mas não é texto oficial
  da casa. Se a Dileta tiver descrições próprias, trocar em `PRODUCTS`
  (`app.js`).
- Fotos: URLs reais do S3 da Unemix (`s3-sa-east-1.amazonaws.com/delivery-ac/...`),
  as mesmas exibidas hoje no cardápio oficial. Exceção: os 4 itens de
  "Rocca de Fiar" (salgados congelados para casa) não têm foto cadastrada
  na API — usei `assets/rocca-generico.jpg`, uma foto genérica de pastel
  reaproveitada de outro projeto da pasta `clientes/`, só como placeholder
  visual. As 2 "Águas" também não têm foto — o card mostra um ícone
  genérico em vez de imagem inventada.
- **Prêmio Destaque Gastronômico Sálvia**: real, é o primeiro item do
  cardápio (um banner/aviso, não um produto). Virou a frase de destaque no
  cabeçalho do cardápio e no rodapé do site, em vez de aparecer como item
  clicável do menu.

**Perfil da loja (`api.unemix.com.br/api/shop4api/getInfo` e
`profile4api/getProfile`):**

- Nome oficial: Dileta Pastelaria. Endereço operacional exibido no
  cardápio: "BR 116, 19055, em frente ao Monumento do Imigrante, Bairro
  Nossa Senhora de Lourdes" — este é o endereço usado no rodapé do site,
  **diferente** do endereço cadastral na Receita (Rua Amadeo Rossi 1111,
  ver planilha de prospecção).
- Horário do dia da consulta: 08:30 às 14:00 e 15:00 às 22:45 (fecha pro
  almoço). Não peguei a grade completa da semana — se for pro ar de
  verdade, confirmar com a loja se todo dia segue esse horário.
- Cor de marca `#3B170B` (marrom escuro): é a cor real configurada no
  cabeçalho do cardápio oficial da Dileta na plataforma Unemix. Usada como
  `--primary` no `style.css`. O dourado `--secondary` (`#C9962F`) é
  combinação minha, a Unemix não tinha `secondary_color` configurada.
  Logo: baixada de `assets/logo.png` (mesma logo do cardápio oficial,
  resolução baixa — 120x75px — porque é o que a plataforma serve).
- Nota interna da plataforma: 4,3 com 597 avaliações. **Não confundir**
  com a nota do Google (3,5 com 1.619 avaliações, vem da planilha de
  prospecção via RestaurantGuru) — são fontes diferentes, não usei nenhuma
  das duas number no site público, só a nota interna aparece de leve no
  contexto da proposta (seção do upsell de Google Meu Negócio).

**Planilha de prospecção (`pastelarias-caxias-do-sul-2026-08-13.csv` +
`pastelarias-caxias-LEIAME.md`):**

- CNPJ 10.438.082/0001-04, situação **INAPTA** (mas opera normalmente,
  segundo a nota da planilha) — dado interno, não exposto no site.
- Telefones: (54) 99617-8009 (celular, usado como `WHATSAPP_PHONE` no
  `app.js`) e (54) 3217-8009 (fixo).
- Instagram: `@diletapastelaria`, 10.200 seguidores em 09/08/2026.
- Domínio original **caído**: `diletapastelaria.com.br` não resolve mais
  (DNS fora do ar). A loja migrou pro subdomínio da Unemix
  (`dileta.wdelivery.com.br`). Isso virou o gancho principal da proposta —
  recuperar o domínio da própria marca é parte da oferta.
- Rodízios (não estão no cardápio online, só na planilha): rodízio mensal
  no último fim de semana (R$ 50 adulto / R$ 30 criança 5-10) + rodízio em
  casa no meio do mês (R$ 65). **Não incluí no cardápio digital** porque
  não sei se ainda está ativo nem a regra exata — se for confirmar com a
  loja, dá pra virar uma categoria "Rodízio" nova.

---

## O que é ilustrativo e precisa de atenção antes de mandar pro cliente

| Item | Situação | Onde ajustar |
|---|---|---|
| **Taxa de entrega** | Não descoberta — a API só calcula com endereço do cliente. O carrinho mostra "a combinar" em vez de um valor fixo inventado. | `sendWhatsAppOrder()` em `app.js`, bloco `.cart-summary` em `index.html` |
| **~15 descrições de sabores** | Escritas a partir do nome real do sabor (ex: "Pastel frito recheado com chester..."). Plausíveis, não são texto oficial. | array `PRODUCTS` em `app.js` |
| **Fotos de Rocca de Fiar (4 itens)** | Foto genérica de pastel reaproveitada (`assets/rocca-generico.jpg`), a API não tinha foto cadastrada pra esses itens. | `PRODUCTS` em `app.js`, trocar por foto real se a loja mandar |
| **Fotos de Água (2 itens)** | Sem foto — mostra ícone genérico de copo em vez de imagem inventada. | `.card-img-placeholder` em `style.css` |
| **Grade semanal de horário** | Só confirmei o horário do dia da consulta (08:30–14h e 15h–22h45), não a semana toda. | não está exposto no site — se for publicar horário, confirmar antes |
| **Rodízios mensais** | Dado real da planilha, mas não vem do cardápio online e não confirmei se segue ativo. Não incluído na demo. | adicionar como categoria nova em `PRODUCTS`, se confirmado |
| **Modelo comercial (3x R$800 + R$100/mês + upsell GMB)** | Copiado do padrão comercial padrão Onira, já usado no BaitaKão. Não é uma negociação específica já feita com a Dileta. | `proposta.html`, seção "Investimento & Condições" |
| **CNPJ inapto** | Mencionado aqui só como contexto interno — não aparece em nenhuma página pública da demo. | — |

O rodapé de `index.html` e `proposta.html` não tem aviso de "demo
ilustrativa" nem `noindex` — segui o padrão da maioria dos projetos de
pastelaria da pasta `clientes/` (BaitaKão, Panazzolo, São José, Buona,
Claem, Larica's), que usam o WhatsApp real da loja direto, já que aqui
temos o número confirmado via Receita/prospecção. Se preferir a proteção
de demonstração usada no `hora-do-pastel` (WhatsApp da Onira, faixa azul
de aviso, `noindex`) antes de aprovar com a Dileta, é só avisar.

---

## A proposta

Segue a estrutura mais recente do BaitaKão (`clientes/baitakao/proposta.html`,
pós-commits `b22cc0c` e `236b77f`): hero, faixa de domínio, "Tamanho da
Oportunidade" com simulação de comissão, escopo, comparativo, investimento
com upsell verde de Google Meu Negócio, bloco do desenvolvedor e CTA.

O gancho principal muda em relação ao BaitaKão: em vez de comissão de
iFood (não confirmei se a Dileta usa iFood — a planilha marca "Não
verificado"), a proposta usa o fato **confirmado**: o cardápio online
oficial da Dileta hoje mora em `dileta.wdelivery.com.br`, um subdomínio de
plataforma terceira com "Powered by wdelivery.com.br" no rodapé, e o
domínio da própria marca (`diletapastelaria.com.br`) caiu e está livre pra
recuperar. A simulação de comissão de apps de delivery (23% médio) ficou
como referência geral de mercado, não como número específico da Dileta.

O upsell de Google Meu Negócio ganhou contexto real: a Dileta tem grande
volume (maior número de avaliações do levantamento de pastelarias de
Caxias, 1.619 no Google) mas nota mediana (3,5 — segunda pior da lista,
segundo a planilha). É uma abertura genuína pra o upsell, não uma alegação
inventada.
