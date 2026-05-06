import "./Graphs.css";
import { useEffect, useState } from "react";
import { API_BASE } from "../apiConfig";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function Graphs({ selectedCoin }) {
  const [dados, setDados] = useState([]);

  const formatarDados = (data) => {
    return data.map((item) => {
      const dataJS = new Date(item.date);
      const dia = dataJS.toLocaleDateString("en-US", {
        day: "2-digit",
        month: "2-digit",
      });
      return { name: dia, price: item.price };
    });
  };

  useEffect(() => {
    setDados([]);

    if (selectedCoin) {
      const buscarHistorico = async () => {
        try {
          const response = await fetch(
            `${API_BASE}/cryptoData/history/${selectedCoin}`
          );
          const data = await response.json();
          setDados(formatarDados(data));
        } catch (error) {
          console.error("Erro:", error);
        }
      };

      buscarHistorico();
    }
  }, [selectedCoin]);

  if (dados.length === 0) {
    return <p>Carregando gráfico...</p>;
  }

  return (
    <div className="graph">
      <h2 className="graph-coin-name">
        {selectedCoin.toUpperCase()} - Last Month
      </h2>

      <ResponsiveContainer className="container-graph" width="90%" height={220}>
        <LineChart data={dados} className="linechart-graph">
          <CartesianGrid strokeDasharray="1" />
          <XAxis dataKey="name" stroke="#ccc" />
          <YAxis
            tickMargin={24}
            width={140}
            stroke="#f3f2f2"
            domain={["auto", "auto"]}
            tickFormatter={(v) =>
              v.toLocaleString("en-US", { style: "currency", currency: "USD" })
            }
          />
          <Tooltip
            labelStyle={{ color: "#000" }}
            itemStyle={{ color: "#000" }}
            formatter={(v) =>
              v.toLocaleString("en-US", { style: "currency", currency: "USD" })
            }
          />
          <Line
            dataKey="price"
            stroke="#f1cb30"
            strokeWidth={0.5}
            dot={{ r: 0.1 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
