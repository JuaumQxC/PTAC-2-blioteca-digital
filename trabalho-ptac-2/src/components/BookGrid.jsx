import BookCard from "./BookCard";

export default function BookGrid ({livros}){


    return (
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 m-8">
            {
                livros.map((livro) => (
                    <BookCard
                    key={livro.id}
                    livro={livro}
                    ></BookCard>
                )
                )
            }
        </section>
    )
}