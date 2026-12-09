---
name: design-ui
description: Direção visual e de interface para sites. Use ao desenhar ou estilizar páginas, seções, componentes, landing pages, hero, cards, formulários, ou quando o pedido envolver aparência, layout, tipografia, cores, responsividade ou "deixar mais bonito/profissional".
---

# Design de interface: padrão de excelência

O objetivo é um site que pareça feito por um estúdio, não um template genérico.

## Antes de desenhar
1. Entenda **quem é o público, qual a ação principal** da página e o tom da marca. Se não souber, pergunte (uma vez, objetivamente).
2. Procure um design system existente (tokens no Tailwind config, variáveis CSS, Figma). Se não houver, **defina um mínimo antes de codar**:
   - Escala tipográfica (ex.: 12/14/16/18/20/24/30/36/48/60) e no máximo 2 famílias.
   - Espaçamento em base 4 ou 8.
   - Paleta: 1 cor de marca, 1 de destaque, neutros (8–10 tons), cores de estado (sucesso, erro, aviso).
   - Raio de borda e sombras: 2–3 níveis cada, usados de forma consistente.

## Princípios
- **Hierarquia clara**: em 3 segundos o visitante sabe o que é e o que fazer. Um CTA principal por tela.
- **Respiro**: espaço em branco generoso entre seções (64–128px no desktop). Densidade é o erro mais comum.
- **Largura de leitura**: textos corridos com 60–75 caracteres por linha.
- **Alinhamento**: grid consistente (12 colunas, container com max-width definido).
- **Contraste**: texto com no mínimo 4.5:1 (AA); 3:1 para texto grande e elementos de UI.
- **Consistência > criatividade pontual**: o mesmo componente tem a mesma aparência em todo o site.

## Responsividade
- Mobile-first. Conferir em **375px, 768px, 1280px e 1440px**.
- Alvos de toque com no mínimo 44×44px.
- Nada de rolagem horizontal; nada de texto menor que 14px no mobile (16px em inputs, para evitar zoom no iOS).

## Estados e detalhes que separam amador de profissional
- Todo elemento interativo tem `hover`, `focus-visible` (anel visível) e `active`; botões têm `disabled` e `loading`.
- Estados vazios, de carregamento (skeleton) e de erro desenhados, não deixados de lado.
- Microinterações sutis (150–250ms, `ease-out`) e respeito a `prefers-reduced-motion`.
- Favicon, imagem Open Graph e página 404 com a identidade do site.

## Seções típicas de landing page
Hero (proposta de valor em até ~10 palavras + subtítulo + CTA) → prova social → problema/benefícios → como funciona → depoimentos/casos → preços ou oferta → FAQ → CTA final → rodapé.
Adapte ao objetivo; não inclua seções sem conteúdo real.
