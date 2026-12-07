# praticandoPython

Plataforma pessoal de prática de Python, executada no navegador. A aplicação é estática: não possui backend, contas ou sincronização em nuvem.

> **Estado desta versão:** o catálogo atual contém 135 exercícios. A tela de backup `/dados`, a verificação de requisitos estruturais e os exercícios/pacotes NumPy e Matplotlib ainda não estão presentes neste código.

## Tecnologias

- React, TypeScript e Vite
- Pyodide executado em um Web Worker
- Vitest para testes automatizados
- Progresso e rascunhos armazenados no `localStorage` do navegador

O runtime Pyodide é copiado localmente para o build, na versão fixada `314.0.8` (aproximadamente 13,5 MB). O app não carrega Pyodide de uma CDN. Esta versão não baixa nem inclui NumPy ou Matplotlib.

## Requisitos

- Node.js `24.15.0` (versão registrada em `.nvmrc`)
- npm

## Começar

```bash
npm ci
npm run dev
```

O Vite inicia o servidor local e mostra o endereço no terminal.

## Scripts

| Comando | Uso |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run typecheck` | Executa a verificação de tipos TypeScript |
| `npm run lint` | Executa Biome nos arquivos TypeScript |
| `npm run test` | Executa toda a suíte Vitest |
| `npm run test:progress` | Executa os testes de progresso e armazenamento |
| `npm run test:runner` | Executa os testes de comparação de saída e erros amigáveis |
| `npm run test:references` | Executa as verificações de catálogo e soluções de referência |
| `npm run build` | Verifica tipos e cria o build de produção em `dist/` |
| `npm run preview` | Serve localmente o build de produção |

## Estrutura

- `src/data/subjects.ts`: matérias disponíveis.
- `src/data/exercises/`: exercícios, catálogo e testes de referência.
- `src/pages/`: tela de exercício e seleção de prática.
- `src/python/`: runner, protocolo do worker, comparação de saída e mensagens de erro.
- `src/progress/`: regras de progressão e persistência local.
- `src/dev/`: ferramentas de desenvolvimento, removidas das rotas de produção.
- `src/types/domain.ts`: tipos de domínio.
- `public/`: arquivos estáticos copiados sem processamento.

## Correção e exercícios

Cada caso de teste fornece entradas como strings ao programa e compara o `stdout` produzido com `saidaEsperada`, usando o comparador compartilhado. O código é executado no navegador, em um Web Worker, com limite de cinco segundos por teste.

**Nesta versão, a correção é pela saída impressa. Ainda não há verificação estrutural de requisitos** (por exemplo, exigir uma função ou chamada específica).

### Adicionar um exercício

1. Escolha o arquivo da matéria em `src/data/exercises/`.
2. Use um id único no padrão `<prefixo>-<facil|medio|dificil>-NN`, seguindo os ids daquela matéria.
3. Preencha os campos de `Exercicio` definidos em `src/types/domain.ts`: `id`, `materiaId`, `dificuldade`, `titulo`, `enunciado`, `codigoInicial`, `testes`, `dicas`, `solucaoReferencia`, `solucaoComentada` e `conceitos`.
4. Inclua o exercício no array exportado pelo arquivo e, se estiver criando um novo módulo de matéria, registre-o em `src/data/exercises/index.ts`.
5. Escreva casos com entradas e saídas literais; não gere `saidaEsperada` durante a execução do teste.
6. Rode `npm run test:references` e `npm test`. A suíte executa as soluções de referência no Pyodide e verifica também soluções incorretas conhecidas.

Não há nesta versão um verificador separado de pacotes nem uma suíte de exercícios NumPy/Matplotlib.

## Progresso e dados

O progresso e os rascunhos ficam apenas no `localStorage` do navegador, sob o prefixo do app. Eles não são enviados a um servidor e podem ser removidos pelo navegador. **Não existe ainda uma tela `/dados` para exportar ou importar backups.** A origem do site também delimita o armazenamento: `localhost`, preview e produção têm dados separados.

Não é necessária nenhuma variável de ambiente. Não crie nem publique arquivos `.env`.

## Limitações e segurança

- O app e o progresso funcionam localmente no navegador; não há backend nem sincronização entre dispositivos.
- O runtime Pyodide faz parte dos arquivos estáticos do build. O tamanho do runtime aumenta o download inicial do site.
- O código Python submetido é executado no navegador do próprio usuário em um worker; não existe execução no servidor.
- O progresso não tem backup nesta versão.
- O repositório não possui arquivo de licença. Sem uma licença, não é concedida permissão explícita para reutilização do código.

## CI e publicação na Vercel

A CI roda typecheck, lint, testes e build em `push` e `pull_request` para `main`. O build estático fica em `dist/`.

Configuração esperada na Vercel:

- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Node.js: `24.15.0`
- Variáveis de ambiente: nenhuma
- Root Directory: `.`

O `vercel.json` reescreve as rotas atuais do `BrowserRouter` (`/exercicio/:id` e `/praticar/:materiaId/:dificuldade`) para `index.html`. Os arquivos em `/assets/*`, o favicon e o runtime em `/pyodide/*` continuam sendo servidos como arquivos estáticos.

O CSP está em `Content-Security-Policy-Report-Only`: observe o console após publicar antes de considerar uma política que bloqueie conteúdo. As exceções atuais são:

- `'wasm-unsafe-eval'` em `script-src`: compilação WebAssembly usada pelo Pyodide.
- `blob:` em `worker-src`: worker usado pelo runtime.
- `'unsafe-inline'` em `style-src`: CodeMirror aplica estilos de dimensão e posicionamento ao editor.
- `data:` e `blob:` em `img-src`: fontes de imagem embutidas ou geradas localmente; nenhum domínio externo é liberado.

Não são habilitados COEP nem COOP.

## Verificação pós-deploy

1. Abra a tela inicial e recarregue diretamente `/exercicio/<id>` e `/praticar/<materiaId>/<dificuldade>`.
2. Confira com `curl -I` os cabeçalhos de segurança, o cache longo apenas em `/assets/*` e a ausência de cache longo no HTML.
3. Observe no console as violações CSP em modo Report-Only antes de propor uma política bloqueante.
4. Execute um exercício simples e confirme que o Pyodide local inicia.
5. `/dev/runner` e `/dev/progresso` não devem expor ferramentas de desenvolvimento no build de produção.
6. Teste a interface em uma largura móvel próxima de 375 px.
7. Abra um pull request de teste e confirme a execução da CI e a criação de um preview da Vercel. Cada origem de preview tem `localStorage` separado.
8. Para reverter, promova um deployment anterior na Vercel ou faça `git revert` e envie um novo commit; não reescreva o histórico como procedimento normal.

As verificações de `/dados`, transferência de backup, `/materia`, NumPy e Matplotlib não se aplicam a esta versão porque esses recursos ainda não estão no código publicado.
