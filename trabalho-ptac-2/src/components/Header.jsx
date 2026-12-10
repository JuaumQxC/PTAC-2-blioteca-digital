import { useState } from "react";


export default function Header({emprestimosTotal}) {
  
  return (
    <header className="flex flex-wrap sm:justify-between sm:gap-4 items-center justify-between p-4 bg-blue-800 text-gray-300 font-mono border-b">
        <div className="">
            <button>ver atividade</button>
        </div>
        <div className="order-last w-full sm:order-0 sm:w-auto flex flex-col items-center">
          <h1 className="text-2xl text-center">BIBLIOTECA DIGITAL</h1>
          <span className="text-sm hidden sm:inline">Seja muito bem vindo!</span>
        </div>

        <span className="bg-blue-700 rounded p-2">{emprestimosTotal === 0 ? `empréstimos: nenhum` : `emprestimos: ${emprestimosTotal}`}</span>
    </header>
  );
}