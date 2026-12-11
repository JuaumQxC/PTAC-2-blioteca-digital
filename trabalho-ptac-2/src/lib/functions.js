export function consulta (livro){
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(livro.disponivel)
        }, 1000)
    })
}

