import { useState } from 'react'
import Layout from './components/layout/Layout'
import Login from './pages/Login'
import Ventas from './pages/Ventas'
import Panel from './pages/Panel'
import Inventario from './pages/Inventario'
import Clientes from './pages/Clientes'
import Reportes from './pages/Reportes'

function App() {
  const [active, setActive] = useState("Ventas")
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('crmUser'));
    } catch {
      return null;
    }
  });

  const handleLogin = (u) => {
    localStorage.setItem('crmUser', JSON.stringify(u));
    setUser(u);
  };

  const handleLogout = () => {
    localStorage.removeItem('crmUser');
    setUser(null);
  };

  if (!user) {
    return <Login onLogin={handleLogin} />
  }

  const page = user.role === "empleado" ? "Ventas" : active;

  return (
    <Layout active={page} onSelect={setActive} role={user.role} onLogout={handleLogout}>

      {page === "Ventas" && <Ventas user={user} />}
      {page === "Panel" && <Panel onNewSale={() => setActive("Ventas")} />}
      {page === "Inventario" && <Inventario />}
      {page === "Clientes" && <Clientes />}
      {page === "Reportes" && <Reportes />}
    </Layout>
  )
}

export default App
