import type { Exercise } from "./types"

export const exercises: Exercise[] = [
  {
    id: "hard-1",
    list: 3,
    title: "HTML Generator",
    question:
      "Use `.map()` para transformar um array de objetos `{texto, url}` em um array de strings contendo tags `<a>`.",
    solutionFn:
      '(links) => links.map(l => `<a href="${l.url}">${l.texto}</a>`)',
    params: [
      {
        name: "links",
        type: "object[]",
        label: "Array de objetos {texto, url}",
      },
    ],
    examples: [
      {
        label: "Exemplo 1",
        params: [[{ texto: "Google", url: "https://google.com" }]],
      },
      {
        label: "Exemplo 2",
        params: [
          [
            { texto: "GitHub", url: "https://github.com" },
            {
              texto: "MDN",
              url: "https://developer.mozilla.org",
            },
          ],
        ],
      },
    ],
  },
  {
    id: "hard-2",
    list: 3,
    title: "Merge de Dados",
    question:
      "Você tem dois arrays: um de IDs e outro de Nomes. Use o índice do `.map()` para criar um array de objetos combinando os dois.",
    solutionFn:
      "(ids, nomes) => ids.map((id, i) => ({id, nome: nomes[i]}))",
    params: [
      { name: "ids", type: "number[]", label: "Array de IDs" },
      { name: "nomes", type: "string[]", label: "Array de nomes" },
    ],
    examples: [
      {
        label: "Exemplo 1",
        params: [
          [1, 2],
          ["Ana", "João"],
        ],
      },
      {
        label: "Exemplo 2",
        params: [[10], ["Maria"]],
      },
    ],
  },
  {
    id: "hard-3",
    list: 3,
    title: "Desestruturação Dinâmica",
    question:
      "Crie uma arrow function que receba um objeto e uma chave (string), e retorne o valor daquela propriedade usando desestruturação com chave dinâmica.",
    solutionFn:
      "(obj, chave) => { const { [chave]: valor } = obj; return valor }",
    params: [
      {
        name: "obj",
        type: "object",
        label: "Objeto alvo",
      },
      {
        name: "chave",
        type: "string",
        label: "Nome da propriedade a ser extraída",
      },
    ],
    examples: [
      {
        label: "Exemplo 1",
        params: [{ nome: "João", idade: 30 }, "nome"],
      },
      {
        label: "Exemplo 2",
        params: [{ nome: "João", idade: 30 }, "idade"],
      },
      {
        label: "Exemplo 3",
        params: [{ a: 1, b: 2 }, "b"],
      },
    ],
  },
  {
    id: "hard-4",
    list: 3,
    title: "Sistema de Notas",
    question:
      "Dado um array de objetos Alunos com `{nome, notas}`, use `.map()` e desestruturação para retornar um novo objeto com o `nome` e a `media` calculada.",
    solutionFn:
      "(alunos) => alunos.map(({nome, notas}) => ({nome, media: notas.reduce((a, b) => a + b, 0) / notas.length}))",
    params: [
      {
        name: "alunos",
        type: "object[]",
        label: "Array de objetos {nome, notas}",
      },
    ],
    examples: [
      {
        label: "Exemplo 1",
        params: [
          [{ nome: "Ana", notas: [8, 9, 10] }],
        ],
      },
      {
        label: "Exemplo 2",
        params: [
          [
            { nome: "João", notas: [5, 7, 6] },
            { nome: "Maria", notas: [10, 10, 10] },
          ],
        ],
      },
    ],
  },
  {
    id: "hard-5",
    list: 3,
    title: "Refatoração de Objeto",
    question:
      "Dado um objeto de configuração com várias propriedades, use desestruturação com o operador `...rest` para criar um novo objeto removendo as propriedades `senha` e `token`.",
    solutionFn: "({senha, token, ...rest}) => rest",
    params: [
      {
        name: "config",
        type: "object",
        label: "Objeto de configuração completo",
      },
    ],
    examples: [
      {
        label: "Exemplo 1",
        params: [
          {
            nome: "João",
            senha: "123",
            token: "abc",
            email: "joao@email.com",
          },
        ],
      },
      {
        label: "Exemplo 2",
        params: [
          {
            user: "admin",
            senha: "secret",
            token: "xyz",
            role: "editor",
          },
        ],
      },
    ],
  },
  {
    id: "hard-6",
    list: 3,
    title: "Calculadora de Estoque",
    question:
      "Use `.map()` para calcular o valor total de cada item (`preco * quantidade`) e retorne o objeto original acrescido da propriedade `totalItem`.",
    solutionFn:
      "(itens) => itens.map(item => ({...item, totalItem: item.preco * item.quantidade}))",
    params: [
      {
        name: "itens",
        type: "object[]",
        label: "Array de objetos {preco, quantidade}",
      },
    ],
    examples: [
      {
        label: "Exemplo 1",
        params: [[{ preco: 10, quantidade: 2 }]],
      },
      {
        label: "Exemplo 2",
        params: [
          [
            { preco: 10, quantidade: 2 },
            { preco: 5, quantidade: 3 },
          ],
        ],
      },
    ],
  },
  {
    id: "hard-7",
    list: 3,
    title: "Desestruturação com Alias e Map",
    question:
      "Ao mapear um array de objetos `{nome, idade}`, desestruture cada item no parâmetro do `.map()` renomeando `nome` para `name` e `idade` para `age`.",
    solutionFn:
      "(usuarios) => usuarios.map(({nome: name, idade: age}) => ({name, age}))",
    params: [
      {
        name: "usuarios",
        type: "object[]",
        label: "Array de objetos {nome, idade}",
      },
    ],
    examples: [
      {
        label: "Exemplo 1",
        params: [[{ nome: "Ana", idade: 25 }]],
      },
      {
        label: "Exemplo 2",
        params: [
          [
            { nome: "João", idade: 30 },
            { nome: "Maria", idade: 22 },
          ],
        ],
      },
    ],
  },
  {
    id: "hard-8",
    list: 3,
    title: "Extração de Coluna",
    question:
      "Dado um array de arrays `[[1, 2], [3, 4]]`, use `.map()` para extrair apenas a primeira coluna (primeiro elemento) de cada sub-array.",
    solutionFn: "(matriz) => matriz.map(m => m[0])",
    params: [
      {
        name: "matriz",
        type: "object",
        label: "Array de arrays de números",
      },
    ],
    examples: [
      {
        label: "Exemplo 1",
        params: [[[1, 2], [3, 4]]],
      },
      {
        label: "Exemplo 2",
        params: [[[5, 6], [7, 8], [9, 10]]],
      },
      {
        label: "Exemplo 3",
        params: [[[10], [20], [30]]],
      },
    ],
  },
  {
    id: "hard-9",
    list: 3,
    title: "Tratamento de Dados Incompletos",
    question:
      "Use `.map()` para iterar sobre um array de usuários. Use desestruturação com valor padrão para garantir que, se o campo `telefone` não existir, ele apareça como `\"Não informado\"`. Retorne um novo array com `nome` e `telefone`.",
    solutionFn:
      '(usuarios) => usuarios.map(({nome, telefone = "Não informado"}) => ({nome, telefone}))',
    params: [
      {
        name: "usuarios",
        type: "object[]",
        label: "Array de objetos {nome, telefone?}",
      },
    ],
    examples: [
      {
        label: "Exemplo 1",
        params: [
          [
            { nome: "Ana", telefone: "123" },
            { nome: "João" },
          ],
        ],
      },
      {
        label: "Exemplo 2",
        params: [[{ nome: "Maria" }]],
      },
    ],
  },
  {
    id: "hard-10",
    list: 3,
    title: "Agregador de Classes",
    question:
      "Crie uma arrow function que, dado um array de usuários `{nome, email, idade}`, retorne um array com `nome` e `contato` (se não tiver email, usar `\"Não informado\"`). Utilize desestruturação no parâmetro do `.map()`.",
    solutionFn:
      '(usuarios) => usuarios.map(({nome, email: contato = "Não informado"}) => ({nome, contato}))',
    params: [
      {
        name: "usuarios",
        type: "object[]",
        label: "Array de objetos {nome, email?, idade?}",
      },
    ],
    examples: [
      {
        label: "Exemplo 1",
        params: [
          [
            { nome: "Ana", email: "ana@email.com" },
            { nome: "João" },
          ],
        ],
      },
      {
        label: "Exemplo 2",
        params: [
          [{ nome: "Maria", email: "maria@email.com", idade: 25 }],
        ],
      },
    ],
  },
]
