# Etapa 08 — Aplicação com framework front-end

## Objetivo

Construir a interface final usando React, mantendo a API REST e o banco SQLite das etapas anteriores. O Vite apenas compila o código JSX para o navegador.

## Requisitos

| Requisito | Implementação |
| --- | --- |
| Componentização | App, CardReceita, FormularioReceita e DetalhesReceita |
| Reutilização | Um card para cada receita e um formulário para criar e editar |
| Comunicação | Props passam os dados e callbacks como onSalvar e onVisualizar avisam o componente pai |
| Gerenciamento de estado | useState guarda lista, tela, receita selecionada, busca, carregamento, erro e sucesso |
| Consumo da API própria | Módulo js/api.js, com GET, POST, PUT e DELETE |
| Carregamento | Mensagem de espera e botões desativados durante as operações |
| Erros | try/catch, mensagem visível e opção de tentar novamente |
| Formulários | Campos controlados pelo React, validação HTML e validação da API |
| Atualização do CRUD | setReceitas altera a lista após a confirmação da API, sem recarregar a página |

## Como funciona

O App é o componente principal. Ele passa os dados para os componentes filhos pelas props. Quando o usuário clica em um botão, o filho chama uma função recebida do pai. O App chama a API e atualiza o estado após a resposta. Quando o estado muda, o React atualiza a interface.

O useEffect carrega as receitas quando o aplicativo abre. O useState armazena os dados que podem mudar. O formulário tem um estado próprio para os campos digitados.

## Cadastro de ingredientes

Digite um ingrediente (por exemplo, 2 ovos) e clique no botão + ou pressione Enter. Repita para os demais ingredientes. Cada item aparece na lista, pode ser removido e atualiza o contador de ingredientes. O formulário exige pelo menos dois ingredientes e avisa se houver texto ainda não adicionado.

O React guarda a lista em um array usando useState. A função adicionarIngrediente inclui um item, e removerIngrediente usa filter para retirar o item escolhido. Na edição, split separa os ingredientes existentes. Ao salvar, join("\n") reúne os itens em um texto com uma linha por ingrediente, mantendo a API e o banco SQLite sem alterações.

A arquitetura continua simples:

```text
React (interface)
    |
Fetch API (js/api.js)
    |
Node.js (servidor.js)
    |
SQLite (banco.js)
```

