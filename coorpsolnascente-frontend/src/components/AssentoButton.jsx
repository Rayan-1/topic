import React from "react";

export default function AssentoButton({ num, isSelecionado, isDisponivel, toggle }) {
  return (
    <button
      disabled={!isDisponivel}
      onClick={() => toggle(num)}
      className={`p-4 rounded-lg font-bold text-lg transition-all ${
        isSelecionado
          ? "bg-green-500 text-white shadow-md"
          : isDisponivel
          ? "bg-gray-200 hover:bg-gray-300"
          : "bg-red-400 text-white cursor-not-allowed"
      }`}
    >
      {num}
    </button>
  );
}
