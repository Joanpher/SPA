import { Pokedex } from "./components/CardPokemon"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import PokeDetalles from "./components/PokeDetalles"

function App() {
  return (
    <BrowserRouter>
    <Routes>
       <Route path="/" element={<Pokedex />} />
       <Route path="poke-detalles/:id" element={< PokeDetalles/>} />

    </Routes>

    </BrowserRouter>
  )
}

export default App
