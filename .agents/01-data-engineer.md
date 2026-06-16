# 🧠 01 - Data Engineer

## Responsabilidade

Criar a camada de dados do projeto: tipagem TypeScript e arquivos de dados estruturados com todos os 30 exercícios.

## Input (o que ler)

- `.agents/INDEX.md` — Para entender o fluxo geral
- `listas/easy.md` — 10 exercícios do Nível Fácil
- `listas/normal.md` — 10 exercícios do Nível Médio
- `listas/hard.md` — 10 exercícios do Nível Difícil

## Output (o que criar)

```
data/
├── types.ts
├── list-easy.ts
├── list-normal.ts
├── list-hard.ts
└── exercises.ts
```

## Instruções

### 1. Criar `data/types.ts`

Definir as interfaces:

```ts
export type ParamType = 'number' | 'string' | 'boolean' | 'number[]' | 'string[]' | 'object[]' | 'object'

export interface ParamDef {
  name: string
  type: ParamType
  label: string
}

export interface Example {
  label: string
  params: unknown[]
}

export interface Exercise {
  id: string
  list: 1 | 2 | 3
  title: string
  question: string
  solutionFn: string
  params: ParamDef[]
  examples: Example[]
}
```

### 2. Criar `data/list-easy.ts`

Extrair os 10 exercícios do `listas/easy.md` e converter para o formato `Exercise[]`.

Regras de conversão:
- `id` = `easy-{n}` (ex: `easy-1`)
- `list` = `1`
- `title` = conteúdo após `**Título:**`
- `question` = conteúdo após `**Enunciado:**`
- `params` = array de objetos com `name`, `type`, `label` extraídos dos itens após `**Parâmetros:**`
  - Se for "Nenhum", array vazio
- `solutionFn` = string com a arrow function que resolve o exercício
  - **IMPORTANTE**: Deve ser uma arrow function válida em JavaScript
  - Use parâmetros com os MESMOS nomes definidos em `params`
  - Ex: `(a, b) => a + b`, `num => num * 2`, `nome => nome.toUpperCase()`
- `examples` = array de objetos com `label: "Exemplo {n}"` e `params` com os valores da tabela
  - Para parâmetros do tipo `string`, os valores na tabela vêm entre aspas → remover as aspas no dado
  - Para `number[]`, os valores na tabela vêm como array literal → converter para array de números
  - Para `object[]`, os valores na tabela vêm como JSON → converter para objeto

### 3. Criar `data/list-normal.ts`

Mesmo processo do passo 2, para o `listas/normal.md`.
- `id` = `normal-{n}`
- `list` = `2`

### 4. Criar `data/list-hard.ts`

Mesmo processo do passo 2, para o `listas/hard.md`.
- `id` = `hard-{n}`
- `list` = `3`

### 5. Criar `data/exercises.ts`

Agregador que importa os 3 lists e exporta um array único:

```ts
import { exercises as easy } from "./list-easy"
import { exercises as normal } from "./list-normal"
import { exercises as hard } from "./list-hard"

export const exercises = [...easy, ...normal, ...hard]

export function getExercisesByList(list: 1 | 2 | 3) {
  return exercises.filter(e => e.list === list)
}
```

## Critérios de Sucesso

- `pnpm exec tsc --noEmit` passa sem erros
- Cada lista tem exatamente 10 exercícios
- Todos os `id`s são únicos
- `solutionFn` é uma arrow function válida que executa sem erros
- Os tipos dos parâmetros batem com os valores nos exemplos

## Próximo Passo

Após validação (debug/tester), executar **02-ui-ux.md**
