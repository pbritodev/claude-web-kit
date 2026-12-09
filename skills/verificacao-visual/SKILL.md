---
name: verificacao-visual
description: Verificação visual de páginas rodando no navegador com Playwright (screenshots em mobile e desktop, console, interações). Use depois de criar ou alterar qualquer coisa visível, antes de afirmar que uma página ou componente está pronto, ou para depurar problemas de layout.
---

# Verificação visual

**Código que compila não é página bonita.** Depois de qualquer mudança visível, veja o resultado.

## Passo a passo
1. Garanta o servidor de desenvolvimento rodando (`npm run dev` em segundo plano) e descubra a porta.
2. Use o **MCP do Playwright** (ferramentas `browser_*`). Se ele não estiver disponível, use um script Playwright com `npx playwright`.
3. Para cada página alterada, capture em **375×812 (mobile)** e **1440×900 (desktop)**, com página inteira:
   - Olhe a captura de verdade e avalie com o checklist abaixo.
4. Leia o **console** do navegador: zero erros e zero avisos de hidratação.
5. Teste as interações principais: menu mobile, formulários (válido e inválido), modais, links do CTA.
6. Corrija e **repita até estar bom**. Só então reporte, dizendo o que foi conferido.

## O que procurar em cada captura
- Algo cortado, sobreposto, desalinhado ou com rolagem horizontal?
- Espaçamento consistente entre seções? Hierarquia clara?
- Textos legíveis, sem linhas longas demais ou palavras quebradas de forma feia?
- Imagens distorcidas, pixeladas ou sem carregar?
- No mobile: botões com tamanho tocável, menu funcionando, nada espremido?
- O resultado parece **profissional**, como um site de estúdio, ou parece um template genérico?

## Script de fallback (sem MCP)
```js
// salvar como /tmp/shot.mjs e rodar: node /tmp/shot.mjs http://localhost:3000/
import { chromium } from "playwright";
const url = process.argv[2];
const browser = await chromium.launch();
for (const [nome, viewport] of [["mobile", { width: 375, height: 812 }], ["desktop", { width: 1440, height: 900 }]]) {
  const page = await browser.newPage({ viewport });
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && console.log(`[${nome}] ${m.type()}: ${m.text()}`));
  await page.goto(url, { waitUntil: "networkidle" });
  await page.screenshot({ path: `/tmp/shot-${nome}.png`, fullPage: true });
}
await browser.close();
```
Depois, abra `/tmp/shot-mobile.png` e `/tmp/shot-desktop.png` com a ferramenta de leitura de arquivos para ver as imagens.
