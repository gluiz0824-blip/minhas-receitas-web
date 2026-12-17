// Módulo do formulário: valida os campos e envia a receita ao servidor.
import { cadastrarReceita } from "./api.js";

export function iniciarCadastro() {
  const form = document.getElementById("form-receita");
  const nome = document.getElementById("nome");
  const categoria = document.getElementById("categoria");
  const tempo = document.getElementById("tempo");
  const ingredientes = document.getElementById("ingredientes");
  const adicionar = document.getElementById("adicionar-ingrediente");
  const listaIngredientes = document.getElementById("lista-ingredientes");
  const itens = [];
  const preparo = document.getElementById("preparo");
  const contador = document.getElementById("contador-ingredientes");
  const mensagem = document.getElementById("mensagem-form");
  const botao = form.querySelector('button[type="submit"]');
  const simularErro = document.getElementById("simular-erro-cadastro");

  function mostrarIngredientes() {
    listaIngredientes.replaceChildren();
    itens.forEach((ingrediente, indice) => {
      const item = document.createElement("li");
      const texto = document.createElement("span");
      texto.textContent = ingrediente;
      const remover = document.createElement("button");
      remover.type = "button";
      remover.className = "botao-excluir";
      remover.textContent = "Remover";
      remover.setAttribute("aria-label", "Remover " + ingrediente);
      remover.disabled = botao.disabled;
      remover.addEventListener("click", () => {
        itens.splice(indice, 1);
        mostrarIngredientes();
      });
      item.append(texto, remover);
      listaIngredientes.appendChild(item);
    });
    contador.textContent = itens.length + (itens.length === 1 ? " ingrediente adicionado" : " ingredientes adicionados");
    adicionar.disabled = botao.disabled || !ingredientes.value.trim();
  }

  function adicionarIngrediente() {
    const texto = ingredientes.value.trim();
    if (!texto || botao.disabled) return;
    itens.push(texto);
    ingredientes.value = "";
    mostrarIngredientes();
    ingredientes.focus();
  }

  function validarFormulario() {
    const erros = [];
    if (nome.value.trim().length < 3) erros.push("O nome da receita deve ter pelo menos 3 caracteres.");
    if (!categoria.value) erros.push("Selecione uma categoria.");
    if (!tempo.value || Number(tempo.value) <= 0) erros.push("O tempo de preparo deve ser maior que zero.");
    if (ingredientes.value.trim()) erros.push("Clique no + para adicionar o ingrediente antes de salvar.");
    if (itens.length < 2) erros.push("Adicione pelo menos 2 ingredientes.");
    if (preparo.value.trim().length < 10) {
      erros.push("Explique o modo de preparo com pelo menos 10 caracteres.");
    }
    return erros;
  }

  function mostrarMensagem(textos, tipo) {
    mensagem.replaceChildren();
    mensagem.className = "mensagem " + tipo;
    const lista = document.createElement("ul");
    textos.forEach((texto) => {
      const item = document.createElement("li");
      item.textContent = texto;
      lista.appendChild(item);
    });
    mensagem.appendChild(lista);
  }

  ingredientes.addEventListener("input", () => {
    adicionar.disabled = botao.disabled || !ingredientes.value.trim();
  });
  adicionar.addEventListener("click", adicionarIngrediente);
  ingredientes.addEventListener("keydown", evento => {
    if (evento.key === "Enter") {
      evento.preventDefault();
      adicionarIngrediente();
    }
  });
  form.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    const erros = validarFormulario();
    if (erros.length > 0) {
      mostrarMensagem(erros, "erro");
      return;
    }

    const receita = {
      nome: nome.value.trim(),
      categoria: categoria.value,
      tempo: Number(tempo.value),
      ingredientes: itens.join("\n"),
      preparo: preparo.value.trim()
    };

    botao.disabled = true;
    ingredientes.disabled = true;
    mostrarIngredientes();
    botao.textContent = "Salvando...";
    mostrarMensagem(["Enviando receita ao servidor..."], "carregamento");

    try {
      await cadastrarReceita(receita, simularErro.checked);
      mostrarMensagem(["Receita cadastrada com sucesso no servidor!"], "sucesso");
      form.reset();
      itens.length = 0;
    } catch (erro) {
      mostrarMensagem(["Não foi possível cadastrar a receita. " + erro.message], "erro");
    } finally {
      botao.disabled = false;
      ingredientes.disabled = false;
      mostrarIngredientes();
      botao.textContent = "Cadastrar receita";
    }
  });
  mostrarIngredientes();
}
