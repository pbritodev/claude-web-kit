---
name: fluxo-de-entrega
description: Fluxo de trabalho completo do pedido até a entrega para qualquer tarefa de site (nova página, nova seção, redesign, feature). Use no início de qualquer tarefa de desenvolvimento de site que envolva mais que uma correção trivial.
---

# Fluxo de entrega com excelência

Siga estas etapas, nesta ordem. Não pule a verificação.

## 1. Entender
- Releia o pedido. Identifique objetivo, público, ação principal e restrições.
- Leia o projeto: stack, componentes existentes, design system, conteúdo disponível.
- Se faltar algo essencial (conteúdo, marca, objetivo), pergunte **uma vez**, com perguntas objetivas. Para o resto, assuma o padrão razoável e registre a suposição.

## 2. Planejar (mostrar antes de codar quando a tarefa for grande)
- Liste as seções e componentes, o que será reaproveitado e o que será criado.
- Para páginas novas ou redesign, peça ao subagente **ui-designer** uma proposta de estrutura e direção visual.
- Tarefa com mais de ~3 arquivos novos: apresente o plano e espere o OK.

## 3. Implementar
- Siga as skills `nextjs-padroes` e `design-ui`.
- Commits pequenos e com significado (se o usuário trabalha com git nesta tarefa).
- Conteúdo real; nada de lorem ipsum.

## 4. Verificar (obrigatório)
1. `npx tsc --noEmit` sem erros.
2. `npm run lint` sem erros.
3. `npm run build` passando.
4. Testes existentes passando (`npm test`, se houver).
5. Verificação visual (skill `verificacao-visual`) em mobile e desktop.
6. Subagente **revisor-qualidade** revisa o diff; corrija o que for apontado como crítico ou importante.

## 5. Entregar
Resumo curto para o usuário:
- O que foi feito (em linguagem de negócio, não só técnica).
- O que foi verificado e como (com o resultado real: Lighthouse, build, screenshots).
- Suposições feitas e `TODO(conteúdo)` pendentes.
- Próximos passos sugeridos, se houver.

Nunca diga "pronto" sem ter passado pela etapa 4. Se algo falhou e não deu para resolver, diga exatamente o quê.
