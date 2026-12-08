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

Digite um ingrediente (por exemplo, 2 ovos) e clique em Adicionar ou pressione Enter. Repita para os demais ingredientes. Cada item aparece na lista e pode ser removido. O formulário exige pelo menos dois ingredientes e avisa se houver texto ainda não adicionado.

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

## Executar

Com Node.js 22.13 ou superior, rode npm install uma vez e npm start sempre que quiser abrir o projeto. Acesse http://localhost:8000.

## Roteiro de teste e apresentação

1. Abra a página inicial e veja as receitas carregadas pelo GET.
2. Clique em Ver receita para fazer o GET de um único cadastro.
3. Volte à lista e clique em Nova receita. Cadastre Omelete de teste, categoria Lanches, tempo 15, adicione os ingredientes 2 ovos e Sal individualmente, clicando em Adicionar após digitar cada um, e modo de preparo: Misture e prepare na frigideira.
4. Veja a nova receita na lista, sem atualizar o navegador.
5. Abra a receita, clique em Editar receita, altere o nome para Omelete de queijo, adicione Queijo, remova um ingrediente se desejar (mantenha pelo menos dois) e salve. Observe o nome atualizado.
6. Abra a receita novamente, clique em Excluir receita e confirme. Ela deve sair da lista.
7. Clique em Simular erro na consulta para demonstrar o tratamento do HTTP 503. Clique em Atualizar lista / tentar novamente para recuperar a consulta.
8. Para verificar a persistência, cadastre outra receita, reinicie o servidor e veja se ela continua na lista.

O roteiro acima é para conferência manual; não representa um teste de navegador já executado. npm run build verifica a compilação; npm test executa o teste existente da API e do banco.

## Fala sugerida

“Na última etapa eu utilizei React para dividir a interface em componentes. O App controla o estado e chama a mesma API que eu já tinha criado. Os componentes recebem informações por props e avisam o App quando o usuário faz uma ação. O formulário é reutilizado para cadastro e edição. Depois que a API confirma uma operação, eu atualizo o estado e o React atualiza a tela sem precisar recarregar a página. Também mantive o tratamento de carregamento e erros e o banco SQLite da etapa anterior.”
