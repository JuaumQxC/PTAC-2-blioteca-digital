import { useState } from 'react'

import './App.css'
import Header from './components/Header'
import FilterBar from './components/FilterBar'
import BookGrid from './components/BookGrid'
import LoanPanel from './components/LoanPanel'
import ActivityPanel from './components/ActivityPanel'
import Footer from './components/Footer'
import { eventBus } from './lib/eventBus'
import { livros, generos } from './data/livros'

function App() {
  const [emprestimos, setEmpresitmos] = useState([])
  const [buscaLivro, setBuscaLivro] = useState("todos")

  const livroGenero = buscaLivro === "todos" ? livros : livros.filter((L) => L.genero == buscaLivro)

  return (
    <>
    <Header emprestimosTotal={emprestimos.length}></Header>
    <main>
      <FilterBar generos={generos} buscaLivro={buscaLivro} setBuscaLivro={setBuscaLivro}></FilterBar>
      <BookGrid livros={livroGenero}></BookGrid>
    </main>
    </>
  );
}

export default App;