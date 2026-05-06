import { useState } from "react";
import "./InvestmentArea.css";
import { toast } from "react-toastify";
import { API_BASE } from "../apiConfig";

const InvestmentArea = ({
  loadInvestments,
  loadTotal,
  showPopup,
  setShowPopup,
  showWithdraw,
  setShowWithdraw,
}) => {
  const [valorInvestido, setValorInvestido] = useState("");
  const [moedaInvestida, setMoedaInvestida] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const [valorSaque, setValorSaque] = useState("");
  const [moedaSaque, setMoedaSaque] = useState("");

  // const [isWithdrawFocused, setIsWithdrawFocused] = useState(false);

  async function handleInvestment(e) {
    e.preventDefault();

    if (Number(valorInvestido) < 20 || moedaInvestida === "") {
      toast.error("Por favor, insira um valor válido e selecione uma moeda.");
      setValorInvestido("");
      setMoedaInvestida("");
      return;
    }

    try {
      const cotacaoDolar = 5.47; // Cotação fixa (alterar p/ colocar dinamicamente)
      const valorDesconto = Number(valorInvestido) * 0.975; // Aplica taxa de 2,5%

      // Busca preço atual da cripto
      const priceResponse = await fetch(
        `${API_BASE}/cryptoData/${moedaInvestida}`
      );

      const priceData = await priceResponse.json();

      if (!priceData || !priceData[0] || !priceData[0].preco) {
        toast.error("Erro ao obter o preço da moeda.");
        return;
      }

      // Calcula preco, valorEmDolar e qtdComprada
      const precoAtual = Number(priceData[priceData.length - 1].preco);
      const valorEmDolar = Number(valorDesconto) / cotacaoDolar;
      const quantidadeComprada = valorEmDolar / precoAtual;

      // Envia investimento ao backend
      const response = await fetch(`${API_BASE}/cryptoInvestments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          valor_investido: Number(valorDesconto.toFixed(2)),
          cripto: moedaInvestida,
          quantidade: quantidadeComprada.toFixed(6),
          preco_now: precoAtual * cotacaoDolar,
        }),
      });

      if (!response.ok) {
        throw new Error("Erro ao salvar investimento.");
      }

      toast.success("Investimento realizado com sucesso!");

      // Atualiza investimentos e total
      loadInvestments();
      loadTotal();

      // Reset dos campos
      setValorInvestido("");
      setMoedaInvestida("");
      setShowPopup(false);
    } catch (error) {
      console.error(error);
      toast.error("Erro ao realizar investimento. Tente novamente mais tarde.");
    }
  }

  async function handleWithdraw(e) {
    e.preventDefault();

    if (Number(valorSaque) < 50 || moedaSaque === "") {
      toast.error("Por favor, insira um valor válido e selecione uma moeda.");
      setValorSaque("");
      setMoedaSaque("");
      return;
    }

    toast.success("Saque solicitado com sucesso!");

    setValorSaque("");
    setMoedaSaque("");
    setShowWithdraw(false);
  }

  return (
    <div>
      {/* Pop-up Investir */}
      {showPopup && (
        <div className="popup-overlay" onClick={() => setShowPopup(false)}>
          <div className="popup" onClick={(e) => e.stopPropagation()}>
            <h1>Invista Agora</h1>
            <p>Melhor plataforma de cripto investimentos da América Latina</p>

            <div className="investment-inputs">
              <input
                className="text-input"
                type="text"
                placeholder="Mínimo 20R$"
                value={valorInvestido}
                onChange={(e) => setValorInvestido(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
              />

              {isFocused && (
                <h3 className="input-warning">
                  Taxa de 2,5% aplicada sobre o valor investido
                </h3>
              )}

              <select
                className="select-input"
                value={moedaInvestida}
                onChange={(e) => setMoedaInvestida(e.target.value)}
              >
                <option value="">Selecione a moeda</option>
                <option value="Bitcoin">Bitcoin</option>
                <option value="Ethereum">Ethereum</option>
                <option value="Cardano">Cardano</option>
                <option value="Solana">Solana</option>
              </select>
            </div>

            <button className="send-btn" onClick={handleInvestment}>
              Investir
            </button>
          </div>
        </div>
      )}

      {/* Pop-up Solicitar saque */}
      {showWithdraw && !showPopup && (
        <div className="popup-overlay" onClick={() => setShowWithdraw(false)}>
          <div className="popup" onClick={(e) => e.stopPropagation()}>
            <h1>Solicitar Saque</h1>
            <p>Faça saques seguros e rápidos com a menor taxa do mercado</p>

            <h2 style={{ color: "red", fontWeight: "bold" }}>
              Área em manutenção,
              <br /> disponível em breve!
            </h2>

            {/* <div className="investment-inputs">
              <input
                className="text-input"
                type="text"
                placeholder="Mínimo 50R$"
                value={valorSaque}
                onChange={(e) => setValorSaque(e.target.value)}
                onFocus={() => setIsWithdrawFocused(true)}
                onBlur={() => setIsWithdrawFocused(false)}
              />

              {isWithdrawFocused && (
                <h3 className="input-warning">
                  Taxa de 1% aplicada sobre o valor de saque
                </h3>
              )}

              <select
                className="select-input"
                value={moedaSaque}
                onChange={(e) => setMoedaSaque(e.target.value)}
              >
                <option value="">Selecione a moeda</option>
                <option value="Bitcoin">Bitcoin</option>
                <option value="Ethereum">Ethereum</option>
                <option value="Cardano">Cardano</option>
                <option value="Solana">Solana</option>
              </select>
            </div> */}

            <button className="blocked-btn" onClick={handleWithdraw} disabled>
              Sacar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default InvestmentArea;
