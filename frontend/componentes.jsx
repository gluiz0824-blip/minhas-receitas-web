import React, { useRef, useState } from "react";

// O mesmo componente é utilizado para cada receita da lista.
export function CardReceita({ receita, onVisualizar, bloqueado }) {
  return (
    <article className="card">
      <span className="categoria">{receita.categoria}</span>
      <h3>{receita.nome}</h3>
      <p>Tempo: {receita.tempo} minutos</p>
      <div className="acoes-card">
        <button disabled={bloqueado} onClick={() => onVisualizar(receita.id)}>Ver receita</button>
      </div>
    </article>
  );
}

// O formulário recebe uma receita quando é edição, ou começa vazio no cadastro.
export function FormularioReceita({ receita, onSalvar, onCancelar, bloqueado }) {
  const [dados, setDados] = useState(receita ? {
    nome: receita.nome, categoria: receita.categoria, tempo: receita.tempo,
    preparo: receita.preparo
  } : { nome: "", categoria: "", tempo: "", preparo: "" });

  // Guarda cada ingrediente como um item da lista.
  const [ingredientes, setIngredientes] = useState(
    receita ? receita.ingredientes.split(/\r?\n/).filter(item => item.trim()) : []
  );
  const [novoIngrediente, setNovoIngrediente] = useState("");
  const [erroIngredientes, setErroIngredientes] = useState("");
  const campoIngrediente = useRef(null);

  function adicionarIngrediente() {
    const ingrediente = novoIngrediente.trim();
    if (!ingrediente || bloqueado) return;
    setIngredientes(lista => [...lista, ingrediente]);
    setNovoIngrediente("");
    setErroIngredientes("");
    campoIngrediente.current.focus();
  }

  function removerIngrediente(indice) {
    setIngredientes(lista => lista.filter((item, posicao) => posicao !== indice));
    setErroIngredientes("");
  }

  function alterar(evento) {
    const { name, value } = evento.target;
    setDados(anterior => ({ ...anterior, [name]: value }));
  }

  function enviar(evento) {
    evento.preventDefault();
    if (bloqueado) return;
    if (novoIngrediente.trim()) {
      setErroIngredientes("Clique no + para adicionar o ingrediente antes de salvar.");
      return;
    }
    if (ingredientes.length < 2) {
      setErroIngredientes("Adicione pelo menos dois ingredientes.");
      return;
    }

    // A API continua recebendo os ingredientes como texto, um por linha.
    onSalvar({ ...dados, tempo: Number(dados.tempo), ingredientes: ingredientes.join("\n") });
  }

  return (
    <div className="pagina-formulario">
      <section>
        <h1>{receita ? "Editar receita" : "Cadastrar receita"}</h1>
        <form className="formulario" onSubmit={enviar}>
          <div className="campo">
            <label htmlFor="nome">Nome da receita</label>
            <input id="nome" name="nome" required minLength={3} value={dados.nome} onChange={alterar} disabled={bloqueado} />
          </div>
          <div className="campo">
            <label htmlFor="categoria">Categoria</label>
            <input id="categoria" name="categoria" required list="categorias" value={dados.categoria} onChange={alterar} disabled={bloqueado} />
            <datalist id="categorias">
              <option value="Sobremesas" /><option value="Massas" /><option value="Lanches" /><option value="Outros" />
            </datalist>
          </div>
          <div className="campo">
            <label htmlFor="tempo">Tempo de preparo (minutos)</label>
            <input id="tempo" name="tempo" type="number" min="0.01" step="any" required value={dados.tempo} onChange={alterar} disabled={bloqueado} />
          </div>
          <div className="campo">
            <label htmlFor="ingredientes">Ingredientes (mínimo de dois)</label>
            <div className="linha-ingrediente">
              <input id="ingredientes" ref={campoIngrediente} type="text" placeholder="Ex.: 2 ovos"
                value={novoIngrediente} disabled={bloqueado}
                onChange={evento => { setNovoIngrediente(evento.target.value); setErroIngredientes(""); }}
                onKeyDown={evento => {
                  if (evento.key === "Enter") {
                    evento.preventDefault();
                    adicionarIngrediente();
                  }
                }} />
              <button type="button" className="botao-adicionar-ingrediente" onClick={adicionarIngrediente}
                aria-label="Adicionar ingrediente" title="Adicionar ingrediente"
                disabled={bloqueado || !novoIngrediente.trim()}>+</button>
            </div>
            <ul className="ingredientes-adicionados">
              {ingredientes.map((item, indice) => (
                <li key={indice}>
                  <span>{item}</span>
                  <button type="button" className="botao-excluir" disabled={bloqueado}
                    aria-label={"Remover " + item}
                    onClick={() => removerIngrediente(indice)}>Remover</button>
                </li>
              ))}
            </ul>
            <small aria-live="polite">{ingredientes.length} {ingredientes.length === 1 ? "ingrediente adicionado" : "ingredientes adicionados"}</small>
            {erroIngredientes && <p className="mensagem erro" role="alert">{erroIngredientes}</p>}
          </div>
          <div className="campo">
            <label htmlFor="preparo">Modo de preparo</label>
            <textarea id="preparo" name="preparo" rows={8} required minLength={10} value={dados.preparo} onChange={alterar} disabled={bloqueado} />
          </div>
          <div className="acoes-formulario">
            <button type="button" className="botao-secundario" disabled={bloqueado} onClick={onCancelar}>Cancelar</button>
            <button type="submit" disabled={bloqueado}>{bloqueado ? "Salvando..." : "Salvar receita"}</button>
          </div>
        </form>
      </section>
    </div>
  );
}

export function DetalhesReceita({ receita, onVoltar, onEditar, onExcluir, bloqueado }) {
  return (
    <div className="detalhes">
      <article>
        <header className="cabecalho-receita">
          <span className="categoria">{receita.categoria}</span>
          <h1>{receita.nome}</h1>
          <p>Tempo de preparo: {receita.tempo} minutos</p>
        </header>
        <section>
          <h2>Ingredientes</h2>
          <ul className="lista-conteudo">
            {receita.ingredientes.split(/\r?\n/).filter(item => item.trim())
              .map((item, indice) => <li key={indice}>{item}</li>)}
          </ul>
        </section>
        <section>
          <h2>Modo de preparo</h2>
          <p className="texto-preparo">{receita.preparo}</p>
        </section>
        <div className="acoes-receita">
          <button className="botao-secundario" disabled={bloqueado} onClick={onVoltar}>Voltar</button>
          <button disabled={bloqueado} onClick={onEditar}>Editar receita</button>
          <button className="botao-excluir" disabled={bloqueado} onClick={() => onExcluir(receita.id)}>Excluir receita</button>
        </div>
      </article>
    </div>
  );
}
