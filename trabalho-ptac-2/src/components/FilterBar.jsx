

export default function FilterBar ({generos, buscaLivro, setBuscaLivro}){

    return (
        <section className="flex flex-col">
            <h2 className="text-xl bg-gray-800 text-gray-200 font-bold border-b-2 border-gray-600">Procure o seu mangá!</h2>
            <div className="flex flex-wrap items-center gap-4 text-sm bg-gray-900 text-gray-500 font-extralight border-b-white">
            {generos.map((genero) => (
                <button 
                key={genero}
                onClick={() => {setBuscaLivro(genero)}}
                aria-pressed={genero === buscaLivro}
                className={`wrap-break-word px-2 ${ genero === buscaLivro ? 'bg-white text-black' : 'hover:bg-white hover:text-black'}`}
                >{genero}
                </button>
            ))}
        </div>
        </section>
    )
}