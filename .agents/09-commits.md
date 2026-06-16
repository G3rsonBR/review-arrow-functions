# 🧠 09 - Commits

## Responsabilidade

Preparar e executar o commit inicial do projeto no git, seguindo boas práticas.

## Input (o que ler)

- `.gitignore` — Arquivos ignorados
- `package.json` — Nome e versão
- `.agents/INDEX.md` — Confirmar que todos os passos anteriores foram concluídos

## Output

- Commit inicial no git (se o repositório estiver configurado)

## Instruções

### 1. Verificar Estado do Git

```bash
git status
git log --oneline -5
```

### 2. Revisar o Diff

```bash
git diff --stat
```

Verificar se nenhum arquivo sensível ou desnecessário está sendo incluído:
- `node_modules/` (gitignorado ✅)
- `.next/` (gitignorado ✅)
- `pnpm-lock.yaml` (deve ser commitado)

### 3. Escrever Mensagem de Commit

Mensagem padrão:

```
feat: initial project setup with 30 arrow function exercises

- Next.js 16 with App Router, React 19, TypeScript 5, Tailwind 4
- 30 exercises across 3 difficulty levels (easy, normal, hard)
- Interactive UI with parameter inputs and live execution
- .agents/ directory with specialized AI agent instructions
```

### 4. Executar Commit

```bash
git add .
git commit -m "..."
```

### 5. Verificar Resultado

```bash
git log --oneline -3
```

## Critérios de Sucesso

- Commit criado com mensagem clara e descritiva
- Apenas arquivos intencionais no commit
- Nenhum segredo ou arquivo temporário incluído

## Próximo Passo

Projeto finalizado. Nenhum próximo agente.
