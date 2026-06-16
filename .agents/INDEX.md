# .agents — Índice Mestre

Ordem de execução dos agentes para implementação completa do projeto **review-arrow-functions**.

## Sequência

```
01 → 02 → 03 → 04 → [05 → 06] → 07 → 08 → 09
```

## Dependências

| Passo | Agente | Depende de |
|---|---|---|
| 01 | data-engineer | Nenhuma |
| 02 | ui-ux | 01 (precisa dos tipos de dados) |
| 03 | build | 01 + 02 (precisa dos dados e componentes) |
| 04 | stylist | 03 (precisa da página montada) |
| 05 | debug | 04 (precisa do projeto completo) |
| 06 | tester | 05 (precisa passar no lint/build) |
| 07 | seo | 04 (precisa da UI pronta) |
| 08 | docs | 07 (precisa do projeto finalizado) |
| 09 | commits | 08 (precisa de tudo) |

## Fluxo de Execução

1. Execute **01** → PARE
2. Leve para IA de debug/tester revisar
3. Se aprovado, execute **02** → PARE
4. Leve para IA de debug/tester revisar
5. Continue assim até **04**
6. Execute **04** → PARE
7. Execute **05 + 06** em paralho (debug + tester) → PARE
8. Corrija se necessário (volte ao passo relevante)
9. Execute **07** → PARE
10. Execute **08** → PARE
11. Execute **09**

## Inputs Compartilhados

- `listas/easy.md` — Lista 1 (Nível Fácil)
- `listas/normal.md` — Lista 2 (Nível Médio)
- `listas/hard.md` — Lista 3 (Nível Difícil)
- `data/types.ts` — Interface compartilhada (criado pelo 01)
