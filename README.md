# TodoList App

Aplicacao de lista de tarefas desenvolvida no modulo de fundamentos de React.

## O que o projeto faz

- Adiciona novas tarefas a partir de um formulario.
- Marca tarefas como concluidas.
- Remove tarefas individualmente.
- Filtra itens por `all`, `active` e `completed`.
- Remove todas as tarefas concluidas com `Clear Completed`.
- Alterna entre tema claro e escuro.

## Tecnologias usadas

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- ESLint

## Estrutura principal

- `src/hooks/useTodo.ts`: concentra a logica de estado da lista, filtros e acoes.
- `src/components/TodoForm`: formulario de criacao de tarefas.
- `src/components/TodoList`: renderizacao da lista, filtros e acoes de item.
- `src/components/TodoHeader`: cabecalho com alternancia de tema.
- `src/components/TodoContainer`: layout principal da aplicacao.
- `src/contexts`: contexto de tema e configuracoes visuais.
- `src/styles/globals.css`: estilos globais.

## Como rodar

Instale as dependencias:

```bash
npm install
```

Inicie o ambiente de desenvolvimento:

```bash
npm run dev
```

Gere a versao de producao:

```bash
npm run build
```

Visualize a build localmente:

```bash
npm run preview
```

Execute o lint:

```bash
npm run lint
```

## GitHub Pages

O projeto ja esta configurado para gerar URLs relativas no build, o que permite publicar a pasta `dist` no GitHub Pages sem depender da raiz do dominio.

Para publicar manualmente:

```bash
npm run deploy
```

## Observacoes

- O estado da aplicacao esta centralizado no hook `useTodo`.
- A interface foi feita para funcionar bem em tema claro e escuro.
- Os icones e imagens ficam em `public/design` e `public/images`.

```
