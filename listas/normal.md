# Nível Médio (Métodos de Array e Callbacks)
### Foco: Usar arrow functions dentro de map, filter, find, reduce, some e every.

# Questão 1:
**Título:** Filtrar Positivos
**Enunciado:** Dado o array `[-5, 10, -2, 15, -1, 3]`, use `filter` e uma arrow function para retornar apenas os números positivos.
**Parâmetros:**
  - `numeros` (type: number[]) - Array de números

**Exemplos:**
| numeros | Resultado |
|---|---|
| [-5, 10, -2, 15, -1, 3] | [10, 15, 3] |
| [0, -1, -2] | [] |
| [1, 2, 3] | [1, 2, 3] |

# Questão 2:
**Título:** Nomes em Maiúsculo
**Enunciado:** Dado um array de nomes, use `map` para retornar todos os nomes em caixa alta.
**Parâmetros:**
  - `nomes` (type: string[]) - Array de nomes

**Exemplos:**
| nomes | Resultado |
|---|---|
| ["ana", "joão"] | ["ANA", "JOÃO"] |
| ["maria"] | ["MARIA"] |
| [] | [] |

# Questão 3:
**Título:** Busca de Usuário
**Enunciado:** Dado um array de objetos `{id, nome}`, use `find` para encontrar o usuário com `id === 3`.
**Parâmetros:**
  - `usuarios` (type: object[]) - Array de objetos `{id, nome}`

**Exemplos:**
| usuarios | Resultado |
|---|---|
| [{"id":1,"nome":"Ana"},{"id":3,"nome":"João"}] | {"id":3,"nome":"João"} |
| [{"id":2,"nome":"Maria"}] | undefined |

# Questão 4:
**Título:** Cálculo de Imposto
**Enunciado:** Use `map` para aumentar em 15% o valor de todos os preços em um array de números.
**Parâmetros:**
  - `precos` (type: number[]) - Array de preços

**Exemplos:**
| precos | Resultado |
|---|---|
| [100, 200] | [115, 230] |
| [0] | [0] |
| [50] | [57.5] |

# Questão 5:
**Título:** Contagem de Caracteres
**Enunciado:** Dado um array de palavras, use `map` para retornar um novo array com o tamanho de cada palavra.
**Parâmetros:**
  - `palavras` (type: string[]) - Array de palavras

**Exemplos:**
| palavras | Resultado |
|---|---|
| ["oi", "mundo"] | [2, 5] |
| ["JavaScript"] | [10] |
| [] | [] |

# Questão 6:
**Título:** Remover Duplicados (Simples)
**Enunciado:** Use `filter` para retornar um array apenas com os números que são maiores que 10 e menores que 50.
**Parâmetros:**
  - `numeros` (type: number[]) - Array de números

**Exemplos:**
| numeros | Resultado |
|---|---|
| [5, 15, 30, 60] | [15, 30] |
| [10, 50] | [] |
| [1, 2, 3] | [] |

# Questão 7:
**Título:** Soma de Carrinho
**Enunciado:** Use `reduce` para somar todos os valores de um array de preços.
**Dica:** `reduce`
**Parâmetros:**
  - `precos` (type: number[]) - Array de preços

**Exemplos:**
| precos | Resultado |
|---|---|
| [10, 20, 30] | 60 |
| [0] | 0 |
| [5.5, 2.5] | 8 |

# Questão 8:
**Título:** Verificar Existência
**Enunciado:** Use `some` para verificar se existe algum nome "Admin" em um array de strings.
**Parâmetros:**
  - `nomes` (type: string[]) - Array de nomes

**Exemplos:**
| nomes | Resultado |
|---|---|
| ["João", "Admin", "Maria"] | true |
| ["Ana", "Pedro"] | false |
| [] | false |

# Questão 9:
**Título:** Validação de Lista
**Enunciado:** Use `every` para verificar se todos os números de um array são positivos.
**Parâmetros:**
  - `numeros` (type: number[]) - Array de números

**Exemplos:**
| numeros | Resultado |
|---|---|
| [1, 2, 3] | true |
| [1, -2, 3] | false |
| [] | true |

# Questão 10:
**Título:** Objeto Curto
**Enunciado:** Crie uma arrow function que receba `nome` e `categoria` e retorne um objeto `{nome, categoria}` usando a sintaxe encurtada de objeto.
**Parâmetros:**
  - `nome` (type: string) - Nome do item
  - `categoria` (type: string) - Categoria do item

**Exemplos:**
| nome | categoria | Resultado |
|---|---|---|
| "Mouse" | "Eletrônicos" | {"nome":"Mouse","categoria":"Eletrônicos"} |
| "Cadeira" | "Móveis" | {"nome":"Cadeira","categoria":"Móveis"} |
