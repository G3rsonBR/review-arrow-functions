import type { Exercise } from "./types"

export const exercises: Exercise[] = [
  {
    id: "normal-1",
    list: 2,
    title: "Filtrar Positivos",
    question:
      "Dado o array `[-5, 10, -2, 15, -1, 3]`, use `filter` e uma arrow function para retornar apenas os números positivos.",
    solutionFn: "(numeros) => numeros.filter(n => n > 0)",
    params: [
      {
        name: "numeros",
        type: "number[]",
        label: "Array de números",
      },
    ],
    examples: [
      {
        label: "Exemplo 1",
        params: [[-5, 10, -2, 15, -1, 3]],
      },
      { label: "Exemplo 2", params: [[0, -1, -2]] },
      { label: "Exemplo 3", params: [[1, 2, 3]] },
    ],
  },
  {
    id: "normal-2",
    list: 2,
    title: "Nomes em Maiúsculo",
    question:
      "Dado um array de nomes, use `map` para retornar todos os nomes em caixa alta.",
    solutionFn: "(nomes) => nomes.map(n => n.toUpperCase())",
    params: [
      {
        name: "nomes",
        type: "string[]",
        label: "Array de nomes",
      },
    ],
    examples: [
      { label: "Exemplo 1", params: [["ana", "joão"]] },
      { label: "Exemplo 2", params: [["maria"]] },
      { label: "Exemplo 3", params: [[]] },
    ],
  },
  {
    id: "normal-3",
    list: 2,
    title: "Busca de Usuário",
    question:
      "Dado um array de objetos `{id, nome}`, use `find` para encontrar o usuário com `id === 3`.",
    solutionFn: "(usuarios) => usuarios.find(u => u.id === 3)",
    params: [
      {
        name: "usuarios",
        type: "object[]",
        label: "Array de objetos {id, nome}",
      },
    ],
    examples: [
      {
        label: "Exemplo 1",
        params: [
          [
            { id: 1, nome: "Ana" },
            { id: 3, nome: "João" },
          ],
        ],
      },
      {
        label: "Exemplo 2",
        params: [[{ id: 2, nome: "Maria" }]],
      },
    ],
  },
  {
    id: "normal-4",
    list: 2,
    title: "Cálculo de Imposto",
    question:
      "Use `map` para aumentar em 15% o valor de todos os preços em um array de números.",
    solutionFn: "(precos) => precos.map(p => p * 1.15)",
    params: [
      {
        name: "precos",
        type: "number[]",
        label: "Array de preços",
      },
    ],
    examples: [
      { label: "Exemplo 1", params: [[100, 200]] },
      { label: "Exemplo 2", params: [[0]] },
      { label: "Exemplo 3", params: [[50]] },
    ],
  },
  {
    id: "normal-5",
    list: 2,
    title: "Contagem de Caracteres",
    question:
      "Dado um array de palavras, use `map` para retornar um novo array com o tamanho de cada palavra.",
    solutionFn: "(palavras) => palavras.map(p => p.length)",
    params: [
      {
        name: "palavras",
        type: "string[]",
        label: "Array de palavras",
      },
    ],
    examples: [
      { label: "Exemplo 1", params: [["oi", "mundo"]] },
      { label: "Exemplo 2", params: [["JavaScript"]] },
      { label: "Exemplo 3", params: [[]] },
    ],
  },
  {
    id: "normal-6",
    list: 2,
    title: "Remover Duplicados (Simples)",
    question:
      "Use `filter` para retornar um array apenas com os números que são maiores que 10 e menores que 50.",
    solutionFn: "(numeros) => numeros.filter(n => n > 10 && n < 50)",
    params: [
      {
        name: "numeros",
        type: "number[]",
        label: "Array de números",
      },
    ],
    examples: [
      { label: "Exemplo 1", params: [[5, 15, 30, 60]] },
      { label: "Exemplo 2", params: [[10, 50]] },
      { label: "Exemplo 3", params: [[1, 2, 3]] },
    ],
  },
  {
    id: "normal-7",
    list: 2,
    title: "Soma de Carrinho",
    question:
      "Use `reduce` para somar todos os valores de um array de preços.",
    solutionFn: "(precos) => precos.reduce((acc, p) => acc + p, 0)",
    params: [
      {
        name: "precos",
        type: "number[]",
        label: "Array de preços",
      },
    ],
    examples: [
      { label: "Exemplo 1", params: [[10, 20, 30]] },
      { label: "Exemplo 2", params: [[0]] },
      { label: "Exemplo 3", params: [[5.5, 2.5]] },
    ],
  },
  {
    id: "normal-8",
    list: 2,
    title: "Verificar Existência",
    question:
      'Use `some` para verificar se existe algum nome "Admin" em um array de strings.',
    solutionFn: '(nomes) => nomes.some(n => n === "Admin")',
    params: [
      {
        name: "nomes",
        type: "string[]",
        label: "Array de nomes",
      },
    ],
    examples: [
      {
        label: "Exemplo 1",
        params: [["João", "Admin", "Maria"]],
      },
      { label: "Exemplo 2", params: [["Ana", "Pedro"]] },
      { label: "Exemplo 3", params: [[]] },
    ],
  },
  {
    id: "normal-9",
    list: 2,
    title: "Validação de Lista",
    question:
      "Use `every` para verificar se todos os números de um array são positivos.",
    solutionFn: "(numeros) => numeros.every(n => n > 0)",
    params: [
      {
        name: "numeros",
        type: "number[]",
        label: "Array de números",
      },
    ],
    examples: [
      { label: "Exemplo 1", params: [[1, 2, 3]] },
      { label: "Exemplo 2", params: [[1, -2, 3]] },
      { label: "Exemplo 3", params: [[]] },
    ],
  },
  {
    id: "normal-10",
    list: 2,
    title: "Objeto Curto",
    question:
      "Crie uma arrow function que receba `nome` e `categoria` e retorne um objeto `{nome, categoria}` usando a sintaxe encurtada de objeto.",
    solutionFn: "(nome, categoria) => ({nome, categoria})",
    params: [
      { name: "nome", type: "string", label: "Nome do item" },
      {
        name: "categoria",
        type: "string",
        label: "Categoria do item",
      },
    ],
    examples: [
      {
        label: "Exemplo 1",
        params: ["Mouse", "Eletrônicos"],
      },
      { label: "Exemplo 2", params: ["Cadeira", "Móveis"] },
    ],
  },
]
