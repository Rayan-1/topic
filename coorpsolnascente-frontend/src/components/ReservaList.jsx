import React from "react";

export default function ReservaList({ reservas }) {
  return (
    <div className="space-y-4">
      {reservas.map((reserva) => (
        <div key={reserva.id} className="p-4 border rounded shadow">
          <p><strong>Nome:</strong> {reserva.nome_passageiro}</p>
          <p><strong>Assentos:</strong> {reserva.assentos_reservados.join(", ")}</p>
          <p><strong>Data:</strong> {reserva.data}</p>
          <p><strong>Rota:</strong> {reserva.origem} ➔ {reserva.destino} ({reserva.horario})</p>
        </div>
      ))}
    </div>
  );
}
