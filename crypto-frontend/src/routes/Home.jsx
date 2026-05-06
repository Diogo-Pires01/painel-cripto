import { useState, useEffect } from "react";
import { API_BASE } from "../apiConfig";
import "./Home.css";
import Graphs from "../components/Graphs";

const Home = () => {
  const [dados, setDados] = useState([]);
  const [moedaSelecionada, setMoedaSelecionada] = useState("bitcoin");

  const ordemFixa = ["bitcoin", "ethereum", "cardano", "solana"];

  function ordenarMoedas(lista) {
    return lista.sort(
      (a, b) => ordemFixa.indexOf(a.nome) - ordemFixa.indexOf(b.nome)
    );
  }

  async function buscarPrecos() {
    try {
      const url = `${API_BASE}/cryptoData`;
      const response = await fetch(url);
      const data = await response.json();

      const ordenado = ordenarMoedas(data);
      setDados(ordenado);

      // define a primeira como selecionada caso não tenha ainda
      if (!moedaSelecionada && ordenado.length > 0) {
        setMoedaSelecionada(ordenado[0].id);
      }
    } catch (error) {
      console.error("Erro ao buscar dados:", error);
    }
  }

  useEffect(() => {
    buscarPrecos();
    const interval = setInterval(buscarPrecos, 150000); // 2.5 minutos
    return () => clearInterval(interval);
  }, []);

  const formatar = (valor) =>
    Number(valor).toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
    });

  return (
    <div className="container">
      <h1>Buy CRYPTO with BRL</h1>
      <h3>Dê o primeiro passo. <span>Invista</span> no futuro.</h3>
      <div className="content">
        <div className="dashboard">
          <h2>Cryptos Last 24 hours</h2>
          {!dados || dados.length === 0 ? (
            <p>Carregando dados...</p>
          ) : (
            dados.map((coin) => {
              const variacao = Number(coin.variacao24h);
              const precoFormatado = Number(coin.preco);
              const variacaoFormatada = variacao.toFixed(2) + "%";
              const cor = variacao >= 0 ? "green" : "red";

              return (
                <ul
                  key={coin.id}
                  onClick={() => setMoedaSelecionada(coin.nome)}
                >
                  <li className="crypto-name">{coin.symbol.toUpperCase()}</li>
                  <li className="crypto-value">{formatar(precoFormatado)}</li>
                  <li style={{ color: cor }}>
                    {variacao >= 0
                      ? `+${variacaoFormatada}`
                      : variacaoFormatada}
                  </li>
                </ul>
              );
            })
          )}
        </div>

        <div className="graph-area">
          <Graphs selectedCoin={moedaSelecionada} />
        </div>
      </div>
    </div>
  );
};

export default Home;
