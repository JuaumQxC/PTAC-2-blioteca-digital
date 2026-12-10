

export default function BookCard ({livro}){
    const { titulo,autor, genero, paginas, disponivel} = livro


    return (
        <article className="flex flex-col group border-4 border-t-10 gap-5 rounded-lg border-gray-900">
            <div className="flex items-center justify-center p-4">
                <span>(Foto da capa)</span>
            </div>
            <div className="flex flex-col border-t-2 p-2 gap-1 border-gray-900 font-serif">
                <h1 className="text-center text-xl">{livro.titulo}</h1>
                <p><b>autor:</b> {autor}</p>
                <p><b>gênero:</b> {genero}</p>
                <p><b>número de paginas:</b> {paginas}</p>
            </div>
        </article>
    )
}