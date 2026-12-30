import { useState } from "react"
import Header from "./components/Header"

export default function App() {
  const [search, setSearch] = useState('')

  return (
    <>
    <Header search={search} setSearch={setSearch} />
    <main className="wrap">
      <p>Você está buscando: {search}</p>
    </main>
    </>
  )
}