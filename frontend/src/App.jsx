import { useState, useEffect } from "react";
import Layout from "./components/layout/Layout";
import Login from "./pages/Login";
import AccountModal from "./components/common/AccountModal";
import Ventas from "./pages/Ventas";
import Panel from "./pages/Panel";
import Inventario from "./pages/Inventario";
import Clientes from "./pages/Clientes";
import Reportes from "./pages/Reportes";
import { getAccountMe, accountLogout } from "./services/api";

function App() {
  const [active, setActive] = useState("Ventas");
  const [account, setAccount] = useState(null);
  const [accountLoading, setAccountLoading] = useState(true);
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("crmUser"));
    } catch {
      return null;
    }
  });

  useEffect(() => {
    getAccountMe()
      .then((result) => setAccount(result.authenticated ? result : null))
      .catch(() => setAccount(null))
      .finally(() => setAccountLoading(false));
  }, []);

  const handleAccount = (a) => {
    setAccount(a);
  };

  const handleLogin = (u) => {
    localStorage.setItem("crmUser", JSON.stringify(u));
    setUser(u);
  };

  const handleLogout = () => {
    localStorage.removeItem("crmUser");
    setUser(null);
  };

  const handleAccountLogout = async () => {
    try {
      await accountLogout();
    } catch {
      // Aunque falle, cerramos la cuenta en local.
    }
    localStorage.removeItem("crmUser");
    setUser(null);
    setAccount(null);
  };

  if (accountLoading) {
    return <p>Cargando...</p>;
  }

  if (!account) {
    return <AccountModal onAccount={handleAccount} />;
  }

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  const allowedForEmpleado = ["Ventas", "Clientes"];
  const page =
    user.role === "empleado" && !allowedForEmpleado.includes(active)
      ? "Ventas"
      : active;

  return (
    <Layout
      active={page}
      onSelect={setActive}
      role={user.role}
      onLogout={handleLogout}
    >
      {page === "Ventas" && <Ventas user={user} />}
      {page === "Panel" && (
        <Panel onNewSale={() => setActive("Ventas")} user={user} />
      )}
      {page === "Inventario" && <Inventario />}
      {page === "Clientes" && <Clientes />}
      {page === "Reportes" && <Reportes />}
    </Layout>
  );
}

export default App;
