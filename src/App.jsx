import { useState } from 'react'
import './App.css'

function App() {
  const [altura, setAltura] = useState('')
  const [peso, setPeso] = useState('')

  const calcularIMC = () => {
    const alturaEmMetros = Number(altura)
    const pesoEmKg = Number(peso)

    if (!alturaEmMetros || !pesoEmKg) {
      return ''
    }

    const imc = pesoEmKg / (alturaEmMetros * alturaEmMetros)
    return imc.toFixed(2)
  }

  const classificarIMC = () => {
    const imc = Number(calcularIMC())

    if (!imc) return ''
    if (imc < 18.5) return 'Abaixo do peso'
    if (imc < 25) return 'Peso normal'
    if (imc < 30) return 'Sobrepeso'
    if (imc < 35) return 'Obesidade grau 1'
    if (imc < 40) return 'Obesidade grau 2'

    return 'Obesidade grau 3'
  }

  return (
    <main className="container">
      <h1>Calculadora de IMC</h1>

      <form>
        <input
          type="number"
          placeholder="Altura em metros. Ex: 1.80"
          value={altura}
          onChange={(e) => setAltura(e.target.value)}
        />

        <input
          type="number"
          placeholder="Peso em kg. Ex: 80"
          value={peso}
          onChange={(e) => setPeso(e.target.value)}
        />
      </form>

      <table>
        <thead>
          <tr>
            <th>IMC</th>
            <th>Classificação</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>{calcularIMC()}</td>
            <td>{classificarIMC()}</td>
          </tr>
        </tbody>
      </table>
    </main>
  )
}

export default App