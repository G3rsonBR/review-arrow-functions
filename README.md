# review-arrow-functions

Plataforma de exercícios interativos para revisão e prática do uso de **arrow functions** em JavaScript/TypeScript. Cada lista contém enunciados, parâmetros e casos de teste — o usuário escreve a função e valida a resposta inline.

## Stack

| Tech         | Versão                                   |
| ------------ | ---------------------------------------- |
| Next.js      | `16.2.9` (App Router)                    |
| React        | `19.2.4`                                 |
| TypeScript   | `^5` (strict)                            |
| Tailwind CSS | `^4`                                     |
| ESLint       | `^9` (flat config)                       |
| pnpm         | workspace config                         |

## Estrutura

```
review-arrow-functions/
├── .agents/            # Instruções para IAs
├── app/                # Páginas e layout (App Router)
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/         # Componentes React
│   ├── ExerciseCard.tsx
│   ├── ListSection.tsx
│   └── ParamInput.tsx
├── data/               # Tipos e dados
│   ├── exercises.ts
│   ├── list-easy.ts
│   ├── list-hard.ts
│   ├── list-normal.ts
│   └── types.ts
├── lib/                # Utilitários
│   └── execute.ts
├── listas/             # Enunciados em MD
│   ├── easy.md
│   ├── hard.md
│   └── normal.md
├── public/             # Assets estáticos
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── pnpm-workspace.yaml
├── postcss.config.mjs
└── tsconfig.json
```

## Listas

### Fácil — `listas/easy.md`
Exercícios introdutórios: sintaxe básica, parâmetros simples, retorno implícito.

### Médio — `listas/normal.md`
Manipulação de arrays, uso com `map`/`filter`/`reduce`, `this` em arrow functions.

### Difícil — `listas/hard.md`
Composição de funções, currying, closures com arrows, encadeamento de métodos.

## Funcionalidades

- 30 exercícios em 3 níveis (Fácil, Médio, Difícil)
- Alternância entre modo claro e escuro com persistência em localStorage
- Accordion com apenas 1 lista aberta por vez e scroll automático
- Validação de inputs (JSON e campos numéricos)
- Layout responsivo

## Comandos

| Comando       | Descrição                |
| ------------- | ------------------------ |
| `pnpm dev`    | Inicia o dev server      |
| `pnpm build`  | Build de produção        |
| `pnpm start`  | Inicia o servidor prod   |
| `pnpm lint`   | Executa o ESLint         |

## Documentação

- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [MDN Arrow Functions](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Functions/Arrow_functions)

## 🖖 Desenvolvimento com IA

Este projeto foi desenvolvido com auxílio de agentes de IA especializados,
cada um com instruções específicas em `.agents/`. Toda decisão, código e
configuração foram revisados e validados manualmente — o papel da IA foi
de execução técnica, não de direcionamento do projeto.
