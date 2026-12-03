import { useState } from 'react'
import Layout from './components/layout/Layout'
import Ventas from './pages/Ventas'
import Panel from './pages/Panel'
import Inventario from './pages/Inventario'
import Clientes from './pages/Clientes'
import Reportes from './pages/Reportes'

function App() {
  const [active, setActive] = useState("Ventas")

  return (
    <Layout active={active} onSelect={setActive}>

      {active === "Ventas" && <Ventas />}
      {active === "Panel" && <Panel onNewSale={() => setActive("Ventas")} />}
      {active === "Inventario" && <Inventario />}
      {active === "Clientes" && <Clientes />}
      {active === "Reportes" && <Reportes />}
    </Layout>
  )
}

export default App
