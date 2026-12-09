# web-kit: agentes de IA para desenvolvimento de sites

Plugin para o [Claude Code](https://code.claude.com) que transforma o Claude num time de desenvolvimento de sites **React/Next.js**, com padrão de excelência e verificação real do resultado.

## O que vem no kit

| Tipo | Nome | O que faz |
|---|---|---|
| Skill | `fluxo-de-entrega` | Processo do pedido à entrega: entender → planejar → implementar → **verificar** → entregar |
| Skill | `nextjs-padroes` | Padrões de código Next.js (App Router, TS strict, Server Components, SEO, performance) |
| Skill | `design-ui` | Direção visual: hierarquia, espaçamento, tipografia, responsividade, estados |
| Skill | `qualidade-web` | Checklist de acessibilidade (WCAG AA), SEO técnico, Core Web Vitals e segurança |
| Skill | `verificacao-visual` | Abre o site no navegador, tira screenshots mobile/desktop e corrige até ficar bom |
| Subagente | `ui-designer` | Propõe estrutura e direção visual antes de codar |
| Subagente | `revisor-qualidade` | Revisa o diff e dá um veredito (aprovado/reprovado) |
| Subagente | `qa-visual` | Testa no navegador: telas, interações, formulários, console |
| MCP | `playwright` | Dá ao Claude um navegador de verdade |
| Hook | formatar + lint | Depois de cada edição roda Prettier e ESLint do projeto; erros voltam para o Claude corrigir |
| Template | `templates/CLAUDE.md` | Contexto por projeto (cliente, stack, design system, comandos) |

## Instalação

No Claude Code (terminal, desktop ou web):

```
/plugin marketplace add pbritodev/claude-web-kit
/plugin install web-kit@pbritodev-kits
```

Depois, em cada projeto de site:
1. Copie `templates/CLAUDE.md` para a raiz do projeto e preencha.
2. Peça normalmente: *"crie uma landing page para a clínica X com seções de serviços, depoimentos e agendamento"*.

O Claude vai seguir o fluxo de entrega, chamar o `ui-designer` para propor a estrutura, implementar, verificar no navegador e passar pelo `revisor-qualidade` antes de dizer que terminou.

### Dicas de uso
- Peça explicitamente quando quiser: *"use o qa-visual para testar o site todo"*, *"rode o checklist de qualidade-web"*.
- Para tarefas grandes, use o modo de planejamento (Shift+Tab) e aprove o plano antes da execução.
- Requisitos: Node 18+ no projeto (para o hook e o MCP do Playwright).

## Adicionando suas próprias skills
Crie `skills/<nome-da-skill>/SKILL.md`:

```markdown
---
name: nome-da-skill
description: Use quando <situação concreta>. <O que a skill ensina>.
---
# Título
Instruções, regras, checklists e exemplos.
```

A `description` decide **quando** o Claude usa a skill. Escreva no formato "Use quando…", com as palavras que você usaria ao pedir. Arquivos de apoio (exemplos, templates, tokens) podem ficar na mesma pasta e ser referenciados no SKILL.md.

Depois de editar, aumente a `version` em `.claude-plugin/plugin.json` e rode `/plugin marketplace update pbritodev-kits`.
