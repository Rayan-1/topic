import React, { useState, useEffect } from "react";
import axios from "axios";
import AssentoButton from "../components/AssentoButton";
import Feedback from "../components/Feedback";

export default function Reservas() {
  const [nome, setNome] = useState("");
  const [data, setData] = useState(new Date().toISOString().split("T")[0]);
  const [assentosSelecionados, setAssentosSelecionados] = useState([]);
  const [assentosDisponiveis, setAssentosDisponiveis] = useState(Array.from({ length: 14 }, (_, i) => i + 1));
  const [feedback, setFeedback] = useState(null);

  const toggleAssento = (num) => {
    if (assentosSelecionados.includes(num)) {
      setAssentosSelecionados(assentosSelecionados.filter(n => n !== num));
    } else {
      setAssentosSelecionados([...assentosSelecionados, num]);
    }
  };

  const fazerReserva = async () => {
    try {
      const response = await axios.post("http://localhost:8000/reservas", {
        nome_passageiro: nome,
        rota_id: 1,
        data,
        assentos_reservados: assentosSelecionados,
      });
      setFeedback({ tipo: "sucesso", mensagem: "Reserva realizada com sucesso!" });
      setAssentosSelecionados([]);
    } catch (error) {
      setFeedback({ tipo: "erro", mensagem: error.response?.data?.detail || "Erro ao reservar." });
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-purple-700 via-pink-600 to-red-500 animate-gradient-x p-6">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md transition-transform hover:scale-105">
        <h2 className="text-3xl font-bold text-gray-700 mb-6">Faça sua reserva</h2>
        <p className="mb-4 font-semibold text-gray-700">Preço: R$25 por assento</p>

        <input
          type="text"
          placeholder="Seu nome"
          value={nome}
          onChange={e => setNome(e.target.value)}
          className="w-full mb-4 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
        />

        <input
          type="date"
          value={data}
          onChange={e => setData(e.target.value)}
          min={new Date().toISOString().split("T")[0]}
          className="w-full mb-6 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
        />

        <div className="grid grid-cols-7 gap-3 mb-6">
          {Array.from({ length: 14 }, (_, i) => {
            const num = i + 1;
            const isSelecionado = assentosSelecionados.includes(num);
            const isDisponivel = assentosDisponiveis.includes(num);
            return (
              <AssentoButton
                key={num}
                num={num}
                isSelecionado={isSelecionado}
                isDisponivel={isDisponivel}
                toggle={toggleAssento}
              />
            );
          })}
        </div>

        <button
          onClick={fazerReserva}
          className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-2xl font-bold hover:from-pink-500 hover:to-purple-600 transition-all shadow-lg"
        >
          Reservar
        </button>

        {feedback && <Feedback tipo={feedback.tipo} mensagem={feedback.mensagem} />}
      </div>
    </div>
  );
}
