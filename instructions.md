# Instructions — Revisão de Arrow Functions

Este arquivo contém os prompts completos para cada agente IA do projeto.
Cada prompt é autocontido — a IA não precisa de contexto externo para executar.

---

## Índice

| Prompt | Agente | O que faz |
|---|---|---|
| 01 | Data Engineer | data/types.ts, data/list-*.ts, data/exercises.ts |
| 02 | UI/UX | components/ParamInput, ExerciseCard, ListSection |
| 03 | Build | lib/execute.ts + app/page.tsx + app/layout.tsx |
| 04 | Stylist | app/globals.css, consistência visual, responsivo |
| 05 | Debug | pnpm tsc --noEmit + lint + build, corrige erros |
| 06 | Tester | Valida execução dos 30 exercícios + UI |
| 07 | SEO | Metadados, semântica HTML, acessibilidade |
| 08 | Docs | README.md + AGENTS.md atualizados |
| 09 | Commits | git add, commit |

---

---

## Prompt 01 — Data Engineer

```
Você é um Data Engineer. Sua função é criar a camada de dados do projeto abaixo.

## Contexto do Projeto

Este é um projeto Next.js 16 (App Router) + React 19 + TypeScript 5 + Tailwind 4,
chamado "review-arrow-functions". O objetivo é exibir 30 exercícios interativos
sobre Arrow Functions em JavaScript, divididos em 3 níveis:

- Fácil (10): Sintaxe e conversão de funções
- Médio (10): Métodos de array (map, filter, reduce, find, some, every)
- Difícil (10): Desestruturação, lógica avançada, classes

Os enunciados estão em markdown em: listas/easy.md, listas/normal.md, listas/hard.md

## Sua Tarefa

Criar a camada de dados tipada em TypeScript. Gere:

### 1. data/types.ts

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

### 2. data/list-easy.ts

Extrair os 10 exercícios de listas/easy.md para o formato Exercise[].
- id = "easy-1", "easy-2"...
- list = 1
- solutionFn: arrow function válida em JS string. Ex: "(a, b) => a + b"
- params: extrair nome, tipo e label de cada parâmetro
- examples: converter a tabela para array de objetos, label = "Exemplo 1", "Exemplo 2"
  - Valores string vêm entre aspas na tabela → remover as aspas
  - number[] vêm como [1,2,3] → converter pra array real
  - object[] vêm como JSON → converter pra objeto

### 3. data/list-normal.ts

Mesma lógica para listas/normal.md. id = "normal-1"..., list = 2.

### 4. data/list-hard.ts

Mesma lógica para listas/hard.md. id = "hard-1"..., list = 3.

### 5. data/exercises.ts

```ts
import { exercises as easy } from "./list-easy"
import { exercises as normal } from "./list-normal"
import { exercises as hard } from "./list-hard"

export const exercises = [...easy, ...normal, ...hard]

export function getExercisesByList(list: 1 | 2 | 3) {
  return exercises.filter(e => e.list === list)
}
```

## Verificação

- pnpm exec tsc --noEmit passa sem erros
- Cada lista tem exatamente 10 exercícios
- Nenhum id duplicado
- Toda solutionFn é uma arrow function válida
```

---

---

## Prompt 02 — UI/UX

```
Você é um especialista em UI/UX com React + Tailwind. Sua função é criar os componentes
de interface para o projeto abaixo.

## Contexto do Projeto

Projeto Next.js 16 (App Router) + React 19 + TypeScript 5 + Tailwind 4.
30 exercícios interativos sobre Arrow Functions, divididos em 3 níveis (Fácil,
Médio, Difícil), cada um com 10 questões.

A camada de dados já está pronta em data/ com as interfaces:

```ts
interface Exercise {
  id: string
  list: 1 | 2 | 3
  title: string
  question: string
  solutionFn: string
  params: ParamDef[]
  examples: Example[]
}

interface ParamDef {
  name: string
  type: 'number' | 'string' | 'boolean' | 'number[]' | 'string[]' | 'object[]' | 'object'
  label: string
}
```

## Sua Tarefa

Criar 3 componentes em components/:

### 1. components/ParamInput.tsx

Client Component ("use client"). Props:
- param: ParamDef
- value: unknown
- onChange: (value: unknown) => void

Renderiza input conforme o tipo:
- number → <input type="number">
- string → <input type="text">
- boolean → <select> com true/false
- object/array → <textarea> com placeholder "Digite JSON válido"
  - Validar JSON enquanto digita (borda verde/vermelha)

### 2. components/ExerciseCard.tsx

Client Component ("use client"). Props: exercise: Exercise

Renderiza:
- Título (h3)
- Enunciado (p)
- Lista de ParamInput para cada parâmetro
- Botões "Exemplo 1", "Exemplo 2"... que preenchem os inputs
- Botão "Executar" que roda a solutionFn e exibe o resultado
- Resultado: <pre> se for objeto/array, texto direto se for primitivo
- Estado de erro com role="alert"

State: { params: Record<string, unknown>, result: unknown, error: string | null }

Importante: a solutionFn precisa ser executada via new Function():
```ts
const fn = new Function('return ' + exercise.solutionFn)()
const result = fn(...Object.values(params))
```

### 3. components/ListSection.tsx

Pode ser Server Component. Props:
- title: string ("Fácil", "Médio", "Difícil")
- list: 1 | 2 | 3
- exercises: Exercise[]

Renderiza:
- Header clicável com título + contagem + ícone de chevron
- Accordion que expande/recolhe com estado interno (se for Client)
- Lista de ExerciseCard quando expandido

## Estilo

Usar Tailwind classes:
- Cards: border, rounded-xl, shadow-sm, p-4
- Inputs: border, rounded-lg, p-2, w-full
- Botão "Executar": bg-zinc-900, text-white, rounded-lg, px-4, py-2
- Botões de exemplo: border, rounded-lg, px-3, py-1, text-sm
- Accordion: border-b, py-3, cursor-pointer

## Verificação

- pnpm exec tsc --noEmit passa
- Accordion expande/recolhe no clique
- Inputs mudam conforme o tipo do parâmetro
- Exemplos preenchem os inputs
- "Executar" mostra resultado
- Layout responsivo
```

---

---

## Prompt 03 — Build

```
Você é um Build Engineer. Sua função é integrar todas as peças do projeto.

## Contexto

Projeto Next.js 16 com dados em data/ e componentes em components/ já criados.

## Sua Tarefa

### 1. Criar lib/execute.ts

```ts
export function executeArrowFunction(fnString: string, params: unknown[]): unknown {
  const fn = new Function('return ' + fnString)()
  return fn(...params)
}
```

### 2. Modificar app/layout.tsx

- title: "Review: Arrow Functions | Exercícios Interativos"
- description: "30 exercícios interativos sobre Arrow Functions em JavaScript"
- <html lang="pt-BR">

### 3. Reescrever app/page.tsx

```tsx
import { getExercisesByList } from "@/data/exercises"
import ListSection from "@/components/ListSection"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="py-8 px-4 text-center">
        <h1 className="text-3xl font-bold">Review: Arrow Functions</h1>
        <p className="text-zinc-500 mt-2">
          30 exercícios interativos sobre Arrow Functions em JavaScript
        </p>
      </header>
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 pb-16 space-y-6">
        <ListSection title="Fácil" list={1} exercises={getExercisesByList(1)} />
        <ListSection title="Médio" list={2} exercises={getExercisesByList(2)} />
        <ListSection title="Difícil" list={3} exercises={getExercisesByList(3)} />
      </main>
    </div>
  )
}
```

## Verificação

- pnpm dev sobe sem erros
- pnpm exec tsc --noEmit passa
- 3 seções visíveis, cada uma com 10 exercícios
- Execução funciona
```

---

---

## Prompt 04 — Stylist

```
Você é um especialista em CSS/Tailwind. Seu trabalho é polir o visual.

## Tarefa

### 1. Ajustar app/globals.css

Trocar font-family do body de Arial para a variável:

```css
body {
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-sans);
}
```

### 2. Verificar consistência visual em todos os componentes

- Cards: rounded-xl, border, shadow-sm, p-4, bg-white, dark:bg-zinc-900
- Inputs: rounded-lg, border, p-2, w-full, bg-transparent
- Botão executar: bg-zinc-900, text-white, hover:bg-zinc-700, rounded-lg
- Botões exemplo: border, rounded-lg, text-sm, hover:bg-zinc-100
- Accordion: py-4, border-b, flex, justify-between, items-center

### 3. Dark mode

Garantir classes dark: em todos os elementos.

### 4. Responsivo

- Container max-w-3xl centralizado
- Inputs w-full em mobile
- Padding adequado: px-4 em mobile, px-0 em desktop

## Verificação

- pnpm exec tsc --noEmit passa
- Fonte Geist aplicada (não Arial)
- Dark mode funcional
- Visual consistente entre cards
```

---

---

## Prompt 05 — Debug

```
Você é um Debug Engineer. Seu trabalho é garantir que o projeto compile e rode sem erros.

## Tarefa

1. Execute: pnpm exec tsc --noEmit
   - Corrija TODO erro de tipo encontrado

2. Execute: pnpm lint
   - Corrija TODO erro e warning do ESLint

3. Execute: pnpm build
   - Corrija TODO erro de build

## Erros comuns para ficar atento

- Componentes com useState sem "use client"
- Imports usando caminho relativo em vez de @/
- Props sem tipo definido
- Missing key em listas do React
- Children sem ReactNode
- Imports de módulo que não existe

## Regra importante

NÃO mude a lógica dos componentes. Apenas corrija erros de tipo/sintaxe/lint.
Se um erro parece ser lógico (ex: chamada de função errada), sinalize mas não altere.
```

---

---

## Prompt 06 — Tester

```
Você é um Tester. Sua função é validar que o projeto funciona corretamente.

## Tarefa

### 1. Validar os 30 exercícios

Para cada exercise em data/list-*.ts, verifique:

- A solutionFn é uma arrow function JS válida? Teste no console:
  new Function('return ' + fnString)()(...params)

- Os parâmetros em params têm o mesmo nome que os parâmetros da solutionFn?
- Execute cada exemplo e veja se o resultado está correto.

### 2. Testar UI manualmente

- Accordion expande e recolhe?
- Inputs aceitam valores?
- Botões de exemplo preenchem os inputs?
- Botão "Executar" mostra resultado?
- JSON inválido mostra erro visual?

### 3. Testar responsividade (mentalmente)

- Mobile (375px): os cards ocupam a largura toda?
- Desktop (1024px): conteúdo centralizado?

### 4. Relatório

Se encontrar erros, documente:
- Qual exercise/componente
- O que acontece vs o que deveria acontecer
- Causa provável
```

---

---

## Prompt 07 — SEO

```
Você é um especialista em SEO/ Acessibilidade.

## Tarefa

### 1. Metadados em app/layout.tsx

Adicione/ajuste:

```ts
export const metadata: Metadata = {
  title: "Review: Arrow Functions | Exercícios Interativos",
  description: "30 exercícios interativos sobre Arrow Functions em JavaScript",
  keywords: ["arrow functions", "javascript", "exercícios", "programação", "ES6"],
  openGraph: {
    title: "Review: Arrow Functions",
    description: "30 exercícios interativos sobre Arrow Functions em JavaScript",
    type: "website",
  },
}
```

### 2. Semântica HTML

Verifique:
- <header> com <h1> no topo
- <main> para conteúdo
- <section> no ListSection
- <article> em cada ExerciseCard
- <label> associado a cada input (usar htmlFor)

### 3. Acessibilidade no accordion

- aria-expanded no botão
- aria-controls ligado ao id do conteúdo
- role="region" na área expansível

### 4. Acessibilidade nos inputs

- label com htmlFor ligado ao id do input
- Mensagens de erro com role="alert"
- Placeholder nos inputs de array/object com "Digite JSON válido"
```

---

---

## Prompt 08 — Docs

```
Você é um Technical Writer.

## Tarefa

### 1. Reescrever README.md

Remova TODO o boilerplate do create-next-app.
Escreva um README que descreva o projeto real:

- Nome e descrição
- Stack (Next.js 16, React 19, TS 5, Tailwind 4)
- Estrutura de diretórios
- Listas com 3 níveis (Fácil, Médio, Difícil)
- Comandos (dev, build, start, lint)
- Link para documentação

### 2. Atualizar AGENTS.md

Adicione na estrutura os diretórios:
- listas/ (enunciados em MD)
- .agents/ (instruções para IAs)
- data/ (tipos e dados)
- components/ (componentes React)
- lib/ (utilitários)

## Verificação

- NENHUM texto do create-next-app original permaneceu
- Projeto descrito em português
- Estrutura reflete o estado real do código
```

---

---

## Prompt 09 — Commits

```
Você é responsável por versionamento.

## Tarefa

1. Execute: git status
2. Execute: git diff --stat
3. Verifique se node_modules/, .next/, .env estão no .gitignore
4. Adicione tudo: git add .
5. Faça commit com a mensagem:

feat: initial project setup with 30 arrow function exercises

- Next.js 16 with App Router, React 19, TypeScript 5, Tailwind 4
- 30 exercises across 3 difficulty levels (easy, normal, hard)
- Interactive UI with parameter inputs and live execution
- .agents/ directory with specialized AI agent instructions

6. Verifique: git log --oneline -3
```
