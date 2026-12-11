import { useState } from 'react'

import './App.css'
import Header from './components/Header'
import FilterBar from './components/FilterBar'
import BookGrid from './components/BookGrid'
import LoanPanel from './components/LoanPanel'
import ActivityPanel from './components/ActivityPanel'
import ReservationForm from './components/ReservationForm'
import Footer from './components/Footer'
import { eventBus } from './lib/eventBus'
import { livros, generos } from './data/livros'



function App() {
  const [emprestimos, setEmpresitmos] = useState([])
  const [buscaLivro, setBuscaLivro] = useState("todos")
  
  const filtragem = livros.filter((L) => L.genero == buscaLivro)
  const livroGenero = buscaLivro === "todos" ? livros : filtragem

  function emprestar(livro){
    const foiEmprestado = emprestimos.includes(livro)

    if (!foiEmprestado){
      setEmpresitmos([...emprestimos, livro])
      console.log('livro emprestado')
    }
  }

  return (
    <>
    <Header emprestimosTotal={emprestimos.length}></Header>
    <main>
      <FilterBar generos={generos} buscaLivro={buscaLivro} setBuscaLivro={setBuscaLivro}></FilterBar>
      <BookGrid livros={livroGenero} emprestar={emprestar} emprestimo={emprestimos}></BookGrid>
      {livroGenero.length == 0 ? (<h1 className='text-center text-gray-500 text-3xl'>Nenhum livro desse gênero encontrado.</h1>) : false}
      <Footer></Footer>
    </main>
    </>
  );
}

export default App;