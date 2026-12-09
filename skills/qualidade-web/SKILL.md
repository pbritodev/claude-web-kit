---
name: qualidade-web
description: Checklist de qualidade de sites (acessibilidade WCAG AA, SEO técnico, Core Web Vitals, segurança básica). Use antes de entregar uma página ou feature, ao revisar um site existente, ou quando o pedido mencionar acessibilidade, SEO, performance, Lighthouse ou auditoria.
---

# Checklist de qualidade web

Rode este checklist **antes de dizer que algo está pronto**. Para cada item com falha: corrija ou explique por que não se aplica.

## Acessibilidade (WCAG 2.2 AA)
- [ ] HTML semântico: `header`, `nav`, `main`, `footer`, `section` com heading, `button` para ações, `a` para navegação.
- [ ] Um `<h1>` por página; headings em ordem.
- [ ] Toda imagem informativa tem `alt` descritivo; imagens decorativas têm `alt=""`.
- [ ] Todo input tem `<label>` associado; erros de formulário são anunciados (`aria-describedby`, `aria-invalid`).
- [ ] Navegação completa por teclado, com ordem lógica e foco visível; nenhuma armadilha de foco. Modais prendem e devolvem o foco.
- [ ] Contraste AA em textos e componentes.
- [ ] `lang` correto no `<html>`; link "pular para o conteúdo".
- [ ] Animações respeitam `prefers-reduced-motion`.

## SEO técnico
- [ ] `title` único (50–60 caracteres) e `description` (140–160) por página.
- [ ] Open Graph e Twitter card com imagem 1200×630.
- [ ] URL canônica; `sitemap.xml` e `robots.txt` válidos.
- [ ] Dados estruturados (JSON-LD) quando fizer sentido: Organization, LocalBusiness, Product, FAQPage, Article.
- [ ] Links internos com texto descritivo (nada de "clique aqui").

## Performance (Core Web Vitals)
- [ ] LCP < 2,5s: imagem principal com `priority`, otimizada, sem lazy load.
- [ ] CLS < 0,1: imagens, embeds e fontes com espaço reservado.
- [ ] INP < 200ms: pouco JS no cliente, sem handlers pesados.
- [ ] Imagens em AVIF/WebP no tamanho certo; fontes com `display: swap` e subset.
- [ ] `next build` sem avisos de bundle grande inesperado.

## Segurança e robustez
- [ ] Nenhum segredo no código cliente (só variáveis `NEXT_PUBLIC_` intencionais).
- [ ] Entradas validadas no servidor; nada de `dangerouslySetInnerHTML` com conteúdo não sanitizado.
- [ ] Links externos com `target="_blank"` levam `rel="noopener noreferrer"`.
- [ ] Formulários com proteção contra spam (honeypot, rate limit ou captcha).

## Ferramentas para checar de verdade
- Lighthouse: `npx lighthouse http://localhost:3000 --only-categories=performance,accessibility,seo,best-practices --output=json --quiet --chrome-flags="--headless"` (meta: ≥ 90 em todas).
- Acessibilidade automática: `@axe-core/playwright` ou o MCP do Playwright com inspeção do snapshot de acessibilidade.
- Ferramentas automáticas pegam ~40% dos problemas. Teclado e leitura do conteúdo continuam necessários.
