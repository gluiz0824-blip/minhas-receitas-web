# Minhas Receitas Web 🍳

Projeto acadêmico de Engenharia da Computação da PUC Goiás. Caderno digital para cadastrar, buscar, consultar, editar e excluir receitas.

## Etapa 08 — Aplicação com framework front-end

A interface final usa React. O servidor Node.js, a API REST e o banco SQLite da Etapa 07 foram mantidos. A interface foi dividida em componentes e o CRUD completo funciona pela própria página.

## Como executar

1. Instale o Node.js 22.13 ou superior.
2. Abra o projeto no VS Code.
3. No terminal, execute `npm install` (na primeira vez).
4. Execute `npm start`.
5. Abra http://localhost:8000.

O comando npm start compila o React com Vite e inicia o servidor. O banco é criado automaticamente. Para parar, pressione Ctrl+C.

Para executar o teste automatizado da API e do banco, use `npm test`. Para verificar a compilação da interface, use `npm run build`.

## Estrutura

- frontend/main.jsx: componente principal, estados e operações da API.
- frontend/componentes.jsx: card, detalhes e formulário reutilizável.
- js/api.js: comunicação HTTP usando Fetch API.
- css/style.css: estilos das etapas anteriores.
- servidor.js: servidor e rotas da API.
- banco.js e dados/modelo.sql: persistência SQLite.
- docs/etapa-08.md: explicação e roteiro da apresentação.

As páginas HTML antigas foram preservadas; npm start abre a nova interface React na página inicial.

| Método | Rota | Função |
| --- | --- | --- |
| GET | /api/receitas | Listar receitas |
| GET | /api/receitas/:id | Consultar uma receita |
| POST | /api/receitas | Cadastrar receita |
| PUT | /api/receitas/:id | Atualizar receita |
| DELETE | /api/receitas/:id | Excluir receita |

## Documentação

- [Etapa 01 — Proposta](docs/proposta.md)
- [Etapa 02 — Protótipo](docs/etapa-02.md)
- [Etapa 03 — Interface](docs/etapa-03.md)
- [Etapa 04 — Interatividade](docs/etapa-04.md)
- [Etapa 05 — Modularização e comunicação assíncrona](docs/etapa-05.md)
- [Etapa 06 — API REST](docs/etapa-06.md)
- [Etapa 07 — Persistência e CRUD](docs/etapa-07.md)
- [Etapa 08 — React](docs/etapa-08.md)
