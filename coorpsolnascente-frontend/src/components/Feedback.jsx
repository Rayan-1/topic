import React from "react";

export default function Feedback({ tipo, mensagem }) {
  return (
    <div
      className={`mt-6 p-4 rounded-xl text-center font-semibold transition-all ${
        tipo === "sucesso"
          ? "bg-green-100 text-green-800"
          : "bg-red-100 text-red-800"
      }`}
    >
      {mensagem}
    </div>
  );
}
