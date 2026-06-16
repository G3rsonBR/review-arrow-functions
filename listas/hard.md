# Nível Difícil (Lógica Avançada e Desestruturação)
### Foco: Manipulação de estado, transformações estruturais, desestruturação e classes.

# Questão 1:
**Título:** HTML Generator
**Enunciado:** Use `.map()` para transformar um array de objetos `{texto, url}` em um array de strings contendo tags `<a>`.
**Parâmetros:**
  - `links` (type: object[]) - Array de objetos `{texto, url}`

**Exemplos:**
| links | Resultado |
|---|---|
| [{"texto":"Google","url":"https://google.com"}] | ["<a href=\"https://google.com\">Google</a>"] |
| [{"texto":"GitHub","url":"https://github.com"},{"texto":"MDN","url":"https://developer.mozilla.org"}] | ["<a href=\"https://github.com\">GitHub</a>", "<a href=\"https://developer.mozilla.org\">MDN</a>"] |

# Questão 2:
**Título:** Merge de Dados
**Enunciado:** Você tem dois arrays: um de IDs e outro de Nomes. Use o índice do `.map()` para criar um array de objetos combinando os dois.
**Parâmetros:**
  - `ids` (type: number[]) - Array de IDs
  - `nomes` (type: string[]) - Array de nomes

**Exemplos:**
| ids | nomes | Resultado |
|---|---|---|
| [1, 2] | ["Ana", "João"] | [{"id":1,"nome":"Ana"},{"id":2,"nome":"João"}] |
| [10] | ["Maria"] | [{"id":10,"nome":"Maria"}] |

# Questão 3:
**Título:** Desestruturação Dinâmica
**Enunciado:** Crie uma arrow function que receba um objeto e uma chave (string), e retorne o valor daquela propriedade usando desestruturação com chave dinâmica.
**Parâmetros:**
  - `obj` (type: object) - Objeto alvo
  - `chave` (type: string) - Nome da propriedade a ser extraída

**Exemplos:**
| obj | chave | Resultado |
|---|---|---|
| {"nome":"João","idade":30} | "nome" | "João" |
| {"nome":"João","idade":30} | "idade" | 30 |
| {"a":1,"b":2} | "b" | 2 |

# Questão 4:
**Título:** Sistema de Notas
**Enunciado:** Dado um array de objetos Alunos com `{nome, notas}`, use `.map()` e desestruturação para retornar um novo objeto com o `nome` e a `media` calculada.
**Parâmetros:**
  - `alunos` (type: object[]) - Array de objetos `{nome, notas}`

**Exemplos:**
| alunos | Resultado |
|---|---|
| [{"nome":"Ana","notas":[8,9,10]}] | [{"nome":"Ana","media":9}] |
| [{"nome":"João","notas":[5,7,6]},{"nome":"Maria","notas":[10,10,10]}] | [{"nome":"João","media":6},{"nome":"Maria","media":10}] |

# Questão 5:
**Título:** Refatoração de Objeto
**Enunciado:** Dado um objeto de configuração com várias propriedades, use desestruturação com o operador `...rest` para criar um novo objeto removendo as propriedades `senha` e `token`.
**Parâmetros:**
  - `config` (type: object) - Objeto de configuração completo

**Exemplos:**
| config | Resultado |
|---|---|
| {"nome":"João","senha":"123","token":"abc","email":"joao@email.com"} | {"nome":"João","email":"joao@email.com"} |
| {"user":"admin","senha":"secret","token":"xyz","role":"editor"} | {"user":"admin","role":"editor"} |

# Questão 6:
**Título:** Calculadora de Estoque
**Enunciado:** Use `.map()` para calcular o valor total de cada item (`preco * quantidade`) e retorne o objeto original acrescido da propriedade `totalItem`.
**Parâmetros:**
  - `itens` (type: object[]) - Array de objetos `{preco, quantidade}`

**Exemplos:**
| itens | Resultado |
|---|---|
| [{"preco":10,"quantidade":2}] | [{"preco":10,"quantidade":2,"totalItem":20}] |
| [{"preco":10,"quantidade":2},{"preco":5,"quantidade":3}] | [{"preco":10,"quantidade":2,"totalItem":20},{"preco":5,"quantidade":3,"totalItem":15}] |

# Questão 7:
**Título:** Desestruturação com Alias e Map
**Enunciado:** Ao mapear um array de objetos `{nome, idade}`, desestruture cada item no parâmetro do `.map()` renomeando `nome` para `name` e `idade` para `age`.
**Parâmetros:**
  - `usuarios` (type: object[]) - Array de objetos `{nome, idade}`

**Exemplos:**
| usuarios | Resultado |
|---|---|
| [{"nome":"Ana","idade":25}] | [{"name":"Ana","age":25}] |
| [{"nome":"João","idade":30},{"nome":"Maria","idade":22}] | [{"name":"João","age":30},{"name":"Maria","age":22}] |

# Questão 8:
**Título:** Extração de Coluna
**Enunciado:** Dado um array de arrays `[[1, 2], [3, 4]]`, use `.map()` para extrair apenas a primeira coluna (primeiro elemento) de cada sub-array.
**Parâmetros:**
  - `matriz` (type: number[][]) - Array de arrays de números

**Exemplos:**
| matriz | Resultado |
|---|---|
| [[1, 2], [3, 4]] | [1, 3] |
| [[5, 6], [7, 8], [9, 10]] | [5, 7, 9] |
| [[10], [20], [30]] | [10, 20, 30] |

# Questão 9:
**Título:** Tratamento de Dados Incompletos
**Enunciado:** Use `.map()` para iterar sobre um array de usuários. Use desestruturação com valor padrão para garantir que, se o campo `telefone` não existir, ele apareça como `"Não informado"`. Retorne um novo array com `nome` e `telefone`.
**Parâmetros:**
  - `usuarios` (type: object[]) - Array de objetos `{nome, telefone?}`

**Exemplos:**
| usuarios | Resultado |
|---|---|
| [{"nome":"Ana","telefone":"123"},{"nome":"João"}] | [{"nome":"Ana","telefone":"123"},{"nome":"João","telefone":"Não informado"}] |
| [{"nome":"Maria"}] | [{"nome":"Maria","telefone":"Não informado"}] |

# Questão 10:
**Título:** Agregador de Classes
**Enunciado:** Crie uma arrow function que, dado um array de usuários `{nome, email, idade}`, retorne um array com `nome` e `contato` (se não tiver email, usar `"Não informado"`). Utilize desestruturação no parâmetro do `.map()`.
**Parâmetros:**
  - `usuarios` (type: object[]) - Array de objetos `{nome, email?, idade?}`

**Exemplos:**
| usuarios | Resultado |
|---|---|
| [{"nome":"Ana","email":"ana@email.com"},{"nome":"João"}] | [{"nome":"Ana","contato":"ana@email.com"},{"nome":"João","contato":"Não informado"}] |
| [{"nome":"Maria","email":"maria@email.com","idade":25}] | [{"nome":"Maria","contato":"maria@email.com"}] |
