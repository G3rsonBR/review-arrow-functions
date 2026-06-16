import type { Exercise } from "./types"

export const exercises: Exercise[] = [
  {
    id: "easy-1",
    list: 1,
    title: "Dobro de um número",
    question:
      'Converta `function dobro(n) { return n * 2 }` para *arrow function*',
    solutionFn: "(num) => num * 2",
    params: [
      {
        name: "num",
        type: "number",
        label: "Número que terá seu valor dobrado",
      },
    ],
    examples: [
      { label: "Exemplo 1", params: [2] },
      { label: "Exemplo 2", params: [5] },
      { label: "Exemplo 3", params: [0] },
      { label: "Exemplo 4", params: [-3] },
    ],
  },
  {
    id: "easy-2",
    list: 1,
    title: "Saudação fixa",
    question:
      'Crie uma arrow function que retorne a string "Olá, Mundo!" sem receber parâmetros.',
    solutionFn: '() => "Olá, Mundo!"',
    params: [],
    examples: [
      { label: "Exemplo 1", params: [] },
    ],
  },
  {
    id: "easy-3",
    list: 1,
    title: "Soma simples",
    question: "Crie uma arrow function que receba `a` e `b` e retorne a soma.",
    solutionFn: "(a, b) => a + b",
    params: [
      { name: "a", type: "number", label: "Primeiro número" },
      { name: "b", type: "number", label: "Segundo número" },
    ],
    examples: [
      { label: "Exemplo 1", params: [2, 3] },
      { label: "Exemplo 2", params: [0, 0] },
      { label: "Exemplo 3", params: [-1, 1] },
      { label: "Exemplo 4", params: [10, 20] },
    ],
  },
  {
    id: "easy-4",
    list: 1,
    title: "Verificar Par",
    question:
      "Crie uma arrow function que receba um número e retorne `true` se for par e `false` se for ímpar.",
    solutionFn: "(num) => num % 2 === 0",
    params: [
      {
        name: "num",
        type: "number",
        label: "Número a ser verificado",
      },
    ],
    examples: [
      { label: "Exemplo 1", params: [2] },
      { label: "Exemplo 2", params: [3] },
      { label: "Exemplo 3", params: [0] },
      { label: "Exemplo 4", params: [-1] },
    ],
  },
  {
    id: "easy-5",
    list: 1,
    title: "Quadrado",
    question:
      "Crie uma arrow function que retorne o quadrado de um número usando a sintaxe de retorno implícito (sem as chaves `{}`).",
    solutionFn: "(num) => num ** 2",
    params: [
      {
        name: "num",
        type: "number",
        label: "Número a ser elevado ao quadrado",
      },
    ],
    examples: [
      { label: "Exemplo 1", params: [2] },
      { label: "Exemplo 2", params: [5] },
      { label: "Exemplo 3", params: [10] },
      { label: "Exemplo 4", params: [0] },
    ],
  },
  {
    id: "easy-6",
    list: 1,
    title: "Maioridade",
    question:
      'Receba uma idade e retorne "Maior de idade" ou "Menor de idade" usando um operador ternário dentro da arrow function.',
    solutionFn:
      '(idade) => idade >= 18 ? "Maior de idade" : "Menor de idade"',
    params: [
      {
        name: "idade",
        type: "number",
        label: "Idade da pessoa",
      },
    ],
    examples: [
      { label: "Exemplo 1", params: [20] },
      { label: "Exemplo 2", params: [16] },
      { label: "Exemplo 3", params: [18] },
      { label: "Exemplo 4", params: [0] },
    ],
  },
  {
    id: "easy-7",
    list: 1,
    title: "Conversão de Moeda",
    question:
      "Crie uma arrow function que receba um valor em Dólar e retorne o valor em Real (considere a taxa de 5.0).",
    solutionFn: "(dolar) => dolar * 5",
    params: [
      {
        name: "dolar",
        type: "number",
        label: "Valor em dólar a ser convertido",
      },
    ],
    examples: [
      { label: "Exemplo 1", params: [1] },
      { label: "Exemplo 2", params: [10] },
      { label: "Exemplo 3", params: [0] },
      { label: "Exemplo 4", params: [2.5] },
    ],
  },
  {
    id: "easy-8",
    list: 1,
    title: "Template String",
    question:
      'Crie uma arrow function que receba nome e idade e retorne: "Olá, meu nome é [nome] e tenho [idade] anos".',
    solutionFn:
      "(nome, idade) => `Olá, meu nome é ${nome} e tenho ${idade} anos`",
    params: [
      { name: "nome", type: "string", label: "Nome da pessoa" },
      { name: "idade", type: "number", label: "Idade da pessoa" },
    ],
    examples: [
      { label: "Exemplo 1", params: ["João", 25] },
      { label: "Exemplo 2", params: ["Maria", 30] },
    ],
  },
  {
    id: "easy-9",
    list: 1,
    title: "Multiplicação por 10",
    question:
      "Crie uma arrow function de uma única linha que multiplique um valor por 10.",
    solutionFn: "(valor) => valor * 10",
    params: [
      {
        name: "valor",
        type: "number",
        label: "Valor a ser multiplicado",
      },
    ],
    examples: [
      { label: "Exemplo 1", params: [5] },
      { label: "Exemplo 2", params: [0] },
      { label: "Exemplo 3", params: [10] },
      { label: "Exemplo 4", params: [-3] },
    ],
  },
  {
    id: "easy-10",
    list: 1,
    title: "Comprimento de String",
    question:
      "Receba uma string e retorne a quantidade de caracteres dela.",
    solutionFn: "(str) => str.length",
    params: [
      {
        name: "str",
        type: "string",
        label: "String a ser medida",
      },
    ],
    examples: [
      { label: "Exemplo 1", params: ["Olá"] },
      { label: "Exemplo 2", params: [""] },
      { label: "Exemplo 3", params: ["JavaScript"] },
      { label: "Exemplo 4", params: ["Arrow Function"] },
    ],
  },
]
