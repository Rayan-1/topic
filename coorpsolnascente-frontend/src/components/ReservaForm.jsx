import { useState, useEffect } from "react";
import axios from "axios";

export default function ReservaForm() {
  const [rotaId, setRotaId] = useState(1);
  const [nome, setNome] = useState("");
  const [assentos, setAssentos] = useState([]);
  const [data, setData] = useState("");
  const [totalAssentos, setTotalAssentos] = useState(10); // Exemplo
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8000/reservas", {
        rota_id: rotaId,
        nome_passageiro: nome,
        assentos_reservados: assentos,
        data
      });
      setMessage("Reserva realizada com sucesso!");
      setNome("");
      setAssentos([]);
      setData("");
    } catch (err) {
      setMessage(err.response?.data.detail || "Erro ao reservar");
    }
  };

  return (
    <form className="bg-white p-6 rounded shadow" onSubmit={handleSubmit}>
      <h3 className="text-lg font-bold mb-4">Nova Reserva</h3>

      <label className="block mb-2">Nome do Passageiro</label>
      <input
        className="w-full p-2 border rounded mb-4"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />

      <label className="block mb-2">Data</label>
      <input
        type="date"
        className="w-full p-2 border rounded mb-4"
        value={data}
        onChange={(e) => setData(e.target.value)}
      />

      <label className="block mb-2">Assentos (ex: 1,2,3)</label>
      <input
        type="text"
        className="w-full p-2 border rounded mb-4"
        value={assentos.join(",")}
        onChange={(e) => setAssentos(e.target.value.split(",").map(Number))}
      />

      <button className="bg-blue-600 text-white px-4 py-2 rounded" type="submit">
        Reservar
      </button>

      {message && <p className="mt-4 text-red-600">{message}</p>}
    </form>
  );
}
