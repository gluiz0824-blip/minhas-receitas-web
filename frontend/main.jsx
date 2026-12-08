import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { listarReceitas, buscarReceita, cadastrarReceita, atualizarReceita, excluirReceita, migrarReceitasAntigas } from "../js/api.js";
import { CardReceita, FormularioReceita, DetalhesReceita } from "./componentes.jsx";
import "../css/style.css";
import "./react.css";

function App() {
  const [receitas, setReceitas] = useState([]);
  const [busca, setBusca] = useState("");
  const [tela, setTela] = useState("lista");
  const [selecionada, setSelecionada] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  // Todas as operações da API usam o mesmo tratamento de carregamento e erro.
  async function executar(operacao) {
    setCarregando(true);
    setErro("");
    setSucesso("");
    try {
      await operacao();
    } catch (falha) {
      setErro(falha.message);
    } finally {
      setCarregando(false);
    }
  }

  function carregar(simularErro = false) {
    return executar(async () => {
      setReceitas(await listarReceitas(simularErro));
    });
  }

  // Executa uma vez, quando o aplicativo abre.
  useEffect(() => {
    async function iniciar() {
      try {
        await migrarReceitasAntigas();
      } catch (falha) {
        console.warn("Não foi possível importar receitas antigas:", falha.message);
      }
      await carregar();
    }
    iniciar();
  }, []);

  function abrirLista() {
    setTela("lista");
    setSelecionada(null);
    setErro("");
    setSucesso("");
  }

  function novaReceita() {
    setSelecionada(null);
    setErro("");
    setSucesso("");
    setTela("formulario");
  }

  function visualizar(id) {
    return executar(async () => {
      setSelecionada(await buscarReceita(id));
      setTela("detalhes");
    });
  }

  function salvar(dados) {
    return executar(async () => {
      if (selecionada) {
        const atualizada = await atualizarReceita(selecionada.id, dados);
        setReceitas(lista => lista.map(item => item.id === atualizada.id ? atualizada : item));
        setSucesso("Receita atualizada com sucesso!");
      } else {
        const criada = await cadastrarReceita(dados);
        setReceitas(lista => [...lista, criada]);
        setSucesso("Receita cadastrada com sucesso!");
      }
      setSelecionada(null);
      setBusca("");
      setTela("lista");
    });
  }

  function excluir(id) {
    if (!window.confirm("Deseja excluir esta receita?")) return;
    return executar(async () => {
      await excluirReceita(id);
      setReceitas(lista => lista.filter(item => item.id !== id));
      setSelecionada(null);
      setTela("lista");
      setSucesso("Receita excluída com sucesso!");
    });
  }

  const termo = busca.trim().toLowerCase();
  const encontradas = receitas.filter(receita =>
    receita.nome.toLowerCase().includes(termo) ||
    receita.categoria.toLowerCase().includes(termo)
  );

  return (
    <>
      <header className="topo-react">
        <div className="container cabecalho">
          <span className="logo">Minhas Receitas</span>
          <nav aria-label="Navegação principal">
            <button className="botao-secundario" disabled={carregando} onClick={abrirLista}>Início</button>{" "}
            <button disabled={carregando} onClick={novaReceita}>Cadastrar receita</button>
          </nav>
        </div>
      </header>
      <main className="container" aria-busy={carregando}>
        {carregando && <p role="status" className="estado-carregamento">Carregando, aguarde...</p>}
        {erro && <p role="alert" className="mensagem erro">{erro}</p>}
        {sucesso && <p role="status" className="mensagem sucesso">{sucesso}</p>}

        {tela === "lista" && <>
          <section className="apresentacao">
            <p className="destaque">Seu caderno digital de receitas</p>
            <h1>Receitas simples para guardar e consultar</h1>
            <p>Organize suas receitas favoritas em um só lugar.</p>
            <button disabled={carregando} onClick={novaReceita}>Nova receita</button>
          </section>
          <section>
            <div className="titulo-secao">
              <h2>Minhas receitas</h2>
              <div className="busca">
                <label htmlFor="busca">Buscar receita</label>
                <input id="busca" type="search" value={busca}
                  onChange={evento => setBusca(evento.target.value)} placeholder="Ex.: arroz" />
              </div>
            </div>
            <div className="acoes-teste">
              <button className="botao-teste" disabled={carregando} onClick={() => carregar(true)}>Simular erro na consulta</button>
              <button className="botao-teste" disabled={carregando} onClick={() => carregar()}>Atualizar lista / tentar novamente</button>
            </div>
            <p className="informacao-lista">{encontradas.length} receita(s) encontrada(s)</p>
            {!carregando && !erro && encontradas.length === 0 &&
              <p className="sem-resultados">Nenhuma receita encontrada.</p>}
            <div className="grade-receitas">
              {encontradas.map(receita => <CardReceita key={receita.id} receita={receita}
                onVisualizar={visualizar} bloqueado={carregando} />)}
            </div>
          </section>
        </>}

        {tela === "detalhes" && selecionada &&
          <DetalhesReceita receita={selecionada} bloqueado={carregando}
            onVoltar={abrirLista} onEditar={() => { setErro(""); setTela("formulario"); }}
            onExcluir={excluir} />}

        {tela === "formulario" &&
          <FormularioReceita key={selecionada ? selecionada.id : "nova"}
            receita={selecionada} onSalvar={salvar} onCancelar={abrirLista}
            bloqueado={carregando} />}
      </main>
      <footer className="rodape-react">
        <div className="container">Minhas Receitas Web — Projeto acadêmico de Engenharia da Computação.</div>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
