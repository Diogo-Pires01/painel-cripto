import "./Wallet.css";
import InvestmentArea from "../components/InvestmentArea";
import { useState, useEffect } from "react";
import { API_BASE } from "../apiConfig";

const Wallet = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [investments, setInvestments] = useState([]);
  const [totalInvested, setTotalInvested] = useState(0);
  const [selectedCoin, setSelectedCoin] = useState("");
  const [precosAtuais, setPrecosAtuais] = useState({});

  const dolarAtual = 5.47; // Cotação fixa (alterar p/ colocar dinamicamente) 

  // Carrega investimentos do backend
  async function loadInvestments() {
    try {
      const response = await fetch(`${API_BASE}/cryptoInvestments`);
      const data = await response.json();
      setInvestments(data);
    } catch (err) {
      console.error("Erro ao carregar investimentos:", err);
    }
  }

  // Carrega total investido do backend
  async function loadTotal() {
    try {
      const response = await fetch(`${API_BASE}/cryptoInvestments/total`);
      const data = await response.json();
      setTotalInvested(data.total);
    } catch (err) {
      console.error("Erro ao carregar total investido:", err);
    }
  }

  // Busca os valores das moedas atual
  async function buscarPrecos() {
    try {
      const response = await fetch(`${API_BASE}/cryptoData`);
      const data = await response.json();

      const mapaPrecos = {};
      data.forEach((coin) => {
        mapaPrecos[coin.nome.toLowerCase()] = Number(coin.preco);
      });

      setPrecosAtuais(mapaPrecos);
    } catch (error) {
      console.error("Erro ao buscar preços:", error);
    }
  }

  // Filtrar historico por criptomoeda
  const filteredInvestments =
    selectedCoin === ""
      ? investments
      : investments.filter((inv) => inv.cripto === selectedCoin);

  const coinOptions = [...new Set(investments.map((i) => i.cripto))];

  // Carrega dados ao montar componente
  useEffect(() => {
    loadInvestments();
    loadTotal();
    buscarPrecos();
  }, []);

  // Formata data vinda do MySQL
  function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString("pt-BR");
  }

  function calculateVariation(precoCompra, precoAtualMercado) {
    if (!precoCompra || !precoAtualMercado) return 0;

    return ((precoAtualMercado - precoCompra) / precoCompra) * 100;
  }

  return (
    <div className="wallet-container">
      <div className="budget">
        <h1>Total Investido</h1>
        <h2>R$ {(Number(totalInvested) || 0).toFixed(2).replace(".", ",")}</h2>
      </div>

      <div className="btn-container">
        <button onClick={() => setShowPopup(true)}>Invista agora</button>
        <button onClick={() => setShowWithdraw(true)}>Resgate agora</button>
      </div>

      <div className="history-container">
        <h2>Histórico de investimentos</h2>

        <div className="filter-container">
          <label>Filtrar por moeda:</label>
          <select
            value={selectedCoin}
            onChange={(e) => setSelectedCoin(e.target.value)}
          >
            <option value="">Todas</option>
            {coinOptions.map((coin) => (
              <option key={coin} value={coin}>
                {coin}
              </option>
            ))}
          </select>
        </div>

        <div className="investments-list">
          <ul className="headers">
            <li>Valor</li>
            <li>Criptomoeda</li>
            <li>Preço Uni.</li>
            <li>Qtd. Comprada</li>
            <li>Data</li>
            <li>Variação</li>
          </ul>

          {filteredInvestments.length === 0 ? (
            <p style={{ marginTop: "10px", opacity: 0.7 }}>
              Nenhum investimento registrado.
            </p>
          ) : (
            filteredInvestments.map((inv) => {
              const precoCompra = Number(inv.preco_now);
              const precoAtualMercado =
                precosAtuais[inv.cripto.toLowerCase()] * dolarAtual;

              if (!precoAtualMercado) return null;  

              const variacao = calculateVariation(
                precoCompra,
                precoAtualMercado,
              );

              const isPositive = variacao >= 0;

              return (
                <ul key={inv.id}>
                  <li>R$ {Number(inv.valor_investido).toFixed(2)}</li>{" "}
                  <li>{inv.cripto}</li>{" "}
                  <li>R${precoCompra.toFixed(2)}</li>{" "}
                  <li>{inv.qtd_comprada}</li>{" "}
                  <li>{formatDate(inv.data_investimento)}</li>
                  <li
                    style={{
                      color: isPositive ? "#16a34a" : "#dc2626",
                      fontWeight: 600,
                    }}
                  >
                    {isPositive ? "+" : ""}
                    {variacao.toFixed(2)}%
                  </li>
                </ul>
              );
            })
          )}
        </div>
      </div>

      <InvestmentArea
        loadInvestments={loadInvestments}
        loadTotal={loadTotal}
        showPopup={showPopup}
        setShowPopup={setShowPopup}
        showWithdraw={showWithdraw}
        setShowWithdraw={setShowWithdraw}
      />
    </div>
  );
};

export default Wallet;
