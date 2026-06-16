# 🧠 08 - Docs

## Responsabilidade

Reescrever o `README.md` para refletir o projeto real, e atualizar o `AGENTS.md` com a estrutura final.

## Input (o que ler)

- `README.md` — Atual (boilerplate a ser substituído)
- `AGENTS.md` — Atual (precisa de atualização)
- `package.json` — Nome, scripts, versões
- `data/types.ts` — Estrutura de dados
- `components/` — Todos os componentes
- `lib/execute.ts` — Utilitário
- `.agents/INDEX.md` — Fluxo geral

## Output (o que modificar)

- `README.md` (REESCREVER)
- `AGENTS.md` (ATUALIZAR)

## Instruções

### 1. Reescrever `README.md`

Estrutura:

```markdown
# Review: Arrow Functions

30 exercícios interativos sobre Arrow Functions em JavaScript.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript 5
- Tailwind CSS 4
- pnpm

## Estrutura do Projeto

├── app/           # Páginas e layout
├── components/    # Componentes React (ExerciseCard, ParamInput, ListSection)
├── data/          # Tipos e dados dos 30 exercícios
├── lib/           # Utilitários (execute.ts)
├── listas/        # Enunciados originais em Markdown
├── .agents/       # Instruções para IAs auxiliares
└── public/        # Assets estáticos

## Como Rodar

pnpm install
pnpm dev

## Comandos

| Comando | Descrição |
|---|---|
| pnpm dev | Dev server |
| pnpm build | Build de produção |
| pnpm start | Iniciar servidor |
| pnpm lint | Rodar ESLint |

## Níveis

- **Fácil** (10) — Sintaxe e conversão de funções
- **Médio** (10) — Métodos de array (map, filter, reduce, find, some, every)
- **Difícil** (10) — Desestruturação, lógica avançada e classes
```

### 2. Atualizar `AGENTS.md`

Adicionar:
- Diretório `listas/` na estrutura
- Diretório `.agents/` na estrutura
- Menção aos futuros `data/`, `components/`, `lib/`

Manter:
- Stack atualizada
- Configurações principais
- Comandos
- Convenções

### 3. Remover boilerplate

Garantir que nenhum texto do `create-next-app` original permaneça no `README.md`.

## Critérios de Sucesso

- `README.md` descreve o projeto real (não boilerplate)
- `AGENTS.md` reflete a estrutura atual do código
- Ambos os arquivos estão em português (como o projeto)

## Próximo Passo

Após validação, executar **09-commits.md** (se solicitado)
