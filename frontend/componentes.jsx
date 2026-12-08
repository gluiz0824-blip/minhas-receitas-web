import React, { useState } from "react";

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
    ingredientes: receita.ingredientes, preparo: receita.preparo
  } : { nome: "", categoria: "", tempo: "", ingredientes: "", preparo: "" });

  function alterar(evento) {
    const { name, value } = evento.target;
    setDados(anterior => ({ ...anterior, [name]: value }));
  }

  function enviar(evento) {
    evento.preventDefault();
    onSalvar({ ...dados, tempo: Number(dados.tempo) });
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
            <label htmlFor="ingredientes">Ingredientes (um por linha, mínimo de dois)</label>
            <textarea id="ingredientes" name="ingredientes" rows={7} required value={dados.ingredientes} onChange={alterar} disabled={bloqueado} />
            <small>{dados.ingredientes.split(/\r?\n/).filter(item => item.trim()).length} ingrediente(s)</small>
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
