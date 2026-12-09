---
name: nextjs-padroes
description: Padrões de código para projetos React/Next.js (App Router, TypeScript). Use ao criar ou alterar componentes, páginas, layouts, rotas, data fetching, server actions ou configuração de um projeto Next.js/React.
---

# Padrões React / Next.js

Antes de escrever código, **leia o projeto**: `package.json` (versões do Next/React), `tsconfig.json`, a pasta `app/` ou `pages/`, e 2–3 componentes existentes. Siga o que o projeto já faz; estas regras valem quando o projeto não define outra coisa.

## Arquitetura
- **App Router** (`app/`). Server Components por padrão; `"use client"` só no menor componente que precisa de estado, efeitos ou APIs do navegador.
- Estrutura: `app/` (rotas), `components/ui/` (primitivos reutilizáveis), `components/<secao>/` (blocos de página), `lib/` (utilitários, clientes de API), `types/`.
- Um componente por arquivo, nome em PascalCase, export nomeado. Arquivos de rota (`page.tsx`, `layout.tsx`) usam export default.
- Dados buscados no servidor (`async` Server Components ou route handlers). Nada de `useEffect` + `fetch` para dados iniciais.
- Mutations com Server Actions e validação (Zod ou equivalente) no servidor.
- Cada rota relevante tem `loading.tsx` e `error.tsx`; `not-found.tsx` na raiz.

## TypeScript
- `strict`. Proibido `any`; use `unknown` + narrowing.
- Props tipadas com `type`; nada de `React.FC`.
- Tipos de dados externos derivados do schema de validação (`z.infer`).

## Desempenho
- Imagens sempre com `next/image` (com `alt`, `sizes` e dimensões). `priority` só na imagem LCP.
- Fontes com `next/font` (sem `<link>` para Google Fonts).
- Scripts de terceiros com `next/script` e `strategy` adequada.
- Componentes pesados abaixo da dobra com `next/dynamic`.
- Evite bibliotecas grandes por uma função; verifique o impacto no bundle.

## SEO
- `metadata` / `generateMetadata` em toda página: `title`, `description`, `openGraph`, `alternates.canonical`.
- `app/sitemap.ts` e `app/robots.ts` em todo site público.
- Um único `<h1>` por página; hierarquia de headings sem pular níveis.

## Estilo
- Use a solução de estilo que o projeto já usa (Tailwind, CSS Modules…). Não misture abordagens.
- Valores de cor, espaçamento e tipografia vêm dos tokens do design system (veja a skill `design-ui`). Nada de valores mágicos soltos.

## Proibido
- Conteúdo de exemplo ("Lorem ipsum", "Produto 1") em entrega final. Peça o conteúdo real ou proponha um texto plausível e marque com `TODO(conteúdo)`.
- `console.log` esquecido, código comentado, imports não usados.
- Desativar regra de lint ou erro de tipo para "passar".
