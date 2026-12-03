import { useState } from 'react'
import Layout from './components/layout/Layout'
import Ventas from './pages/Ventas'
import Panel from './pages/Panel'

function App() {
  const [active, setActive] = useState("Ventas")

  return (
    <Layout active={active} onSelect={setActive}>

      {active === "Ventas" && <Ventas />}
      {active === "Panel" && <Panel onNewSale={() => setActive("Ventas")} />}
      {active === "Inventario" && <h1>Inventario (próximamente)</h1>}
      {active === "Clientes" && <h1>Clientes (próximamente)</h1>}
      {active === "Reportes" && <h1>Reportes (próximamente)</h1>}
    </Layout>
  )
}

export default App
