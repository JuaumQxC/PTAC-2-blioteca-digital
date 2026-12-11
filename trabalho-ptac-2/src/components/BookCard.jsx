import { consulta } from "../lib/functions"
import { useState } from "react"

export default function BookCard ({livro, emprestar, emprestimo}){
    const { titulo,autor, genero, paginas, disponivel} = livro
    const disabled = !disponivel || emprestimo
    const [consultar, setConsultar ] = useState(null)
    const emprestarBotao = emprestimo ? 'foi emprestado' : disponivel ? 'emprestar' : 'indisponível.'

    async function consultaLivro() {
        setConsultar('loading')
        const resultado = await consulta(livro)
        setConsultar(resultado && !emprestimo)

    }

    return (
        <article className="flex flex-col group border-4 border-t-20 gap-5 rounded-lg border-gray-900">
            <div className="flex items-center justify-center p-4">
                <span>(Foto da capa)</span>
            </div>
            <div className="flex flex-col border-t-2 p-2 gap-1 border-gray-900 font-serif">
                <h1 className="text-center text-xl">{titulo}</h1>
                <p><b>autor:</b> {autor}</p>
                <p><b>gênero:</b> {genero}</p>
                <p><b>número de paginas:</b> {paginas}</p>
                <button
                onClick={() => (emprestar(livro))}
                disabled={disabled}
                className="mt-2.5 bg-gray-800 rounded px-4 py-2 text-white hover:bg-gray-400 hover:cursor-pointer focus:outline-2 focus:outline-offset-2 focus:outline-violet-500 disabled:opacity-80 disabled:cursor-not-allowed"
                >{emprestarBotao}</button>
                <button
                onClick={() => consultaLivro()}
                className={`mt-2.5 bg-gray-800 rounded px-4 py-2 text-white focus:outline-2 focus:outline-offset-2 focus:outline-violet-500 hover:bg-gray-400 hover:cursor-pointer`}
                >{consultar === 'loading' ? 'Carregando...' : 
                  consultar === true ? 'emprétismo disponível.' : 
                  consultar === false ? 'indisponivel no momento.' : 'Consultar disponibilidade'}</button>

            </div>
        </article>
    )
}