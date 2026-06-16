# 🧠 07 - SEO

## Responsabilidade

Otimizar metadados, semântica HTML, acessibilidade e informações de cabeçalho para mecanismos de busca.

## Input (o que ler)

- `app/layout.tsx` — Layout com metadados
- `app/page.tsx` — Página principal
- `components/ListSection.tsx` — Componente de seção
- `components/ExerciseCard.tsx` — Card de exercício
- `.agents/INDEX.md` — Fluxo geral

## Output (o que modificar)

- `app/layout.tsx` (MODIFICAR)
- `app/page.tsx` (MODIFICAR — se necessário)

## Instruções

### 1. Revisar `app/layout.tsx`

Adicionar metadados completos:

```ts
export const metadata: Metadata = {
  title: "Review: Arrow Functions | Exercícios Interativos",
  description:
    "30 exercícios interativos sobre Arrow Functions em JavaScript. Aprenda sintaxe, métodos de array, callbacks, desestruturação e muito mais.",
  keywords: [
    "arrow functions",
    "javascript",
    "exercícios",
    "programação",
    "ES6",
    "react",
    "next.js",
  ],
  authors: [{ name: "review-arrow-functions" }],
  openGraph: {
    title: "Review: Arrow Functions",
    description:
      "30 exercícios interativos sobre Arrow Functions em JavaScript",
    type: "website",
  },
}
```

### 2. Semântica HTML

Verificar:
- `<header>` com `<h1>` para o título principal
- `<main>` para o conteúdo principal
- Seções com `<section>` (usar `<section>` no `ListSection`)
- Cada card de exercício com `<article>`
- Botões com `<button>` (não `<div>` clicável)
- Inputs com `<label>` associado

### 3. Acessibilidade

- `aria-expanded` no botão do accordion
- `aria-controls` ligando botão ao conteúdo
- `role="region"` nas seções expansíveis
- Labels nos inputs (usar o `label` do `ParamDef`)
- Mensagens de erro com `role="alert"`

### 4. Favicon

O favicon padrão (`app/favicon.ico`) existe e é suficiente por enquanto.

## Critérios de Sucesso

- Lighthouse SEO ≥ 90
- Lighthouse Accessibility ≥ 85
- HTML semântico (sem divs onde deveria ter section/article/header/main)
- Meta tags de Open Graph presentes

## Próximo Passo

Após validação, executar **08-docs.md**
