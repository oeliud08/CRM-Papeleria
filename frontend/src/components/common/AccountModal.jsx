import { useState } from "react";
import { accountLogin, accountRegister } from "../../services/api";
import "./AccountModal.css";

const AccountModal = ({ onAccount }) => {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [papeleriaName, setPapeleriaName] = useState("");
  const [duenoPin, setDuenoPin] = useState("");
  const [empleadoPin, setEmpleadoPin] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onlyDigits4 = (v) => v.replace(/\D/g, "").slice(0, 4);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "login") {
        const result = await accountLogin(email, password);
        onAccount(result);
      } else {
        const result = await accountRegister({
          email,
          password,
          papeleria_name: papeleriaName,
          dueno_pin: duenoPin,
          empleado_pin: empleadoPin,
        });
        onAccount(result);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="account-modal-overlay">
      <div className="account-modal-card">
        <div className="login-logo">
          <span className="logo-box">P</span>
          <h1>Papelería</h1>
        </div>

        <div className="account-modal-tabs">
          <button
            type="button"
            className={mode === "login" ? "account-modal-tab activo" : "account-modal-tab"}
            onClick={() => setMode("login")}
          >
            Iniciar sesión
          </button>
          <button
            type="button"
            className={mode === "register" ? "account-modal-tab activo" : "account-modal-tab"}
            onClick={() => setMode("register")}
          >
            Registrarse
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {mode === "register" && (
            <>
              <label className="account-modal-label">Nombre de la papelería</label>
              <input
                className="account-modal-input"
                value={papeleriaName}
                onChange={(e) => setPapeleriaName(e.target.value)}
                placeholder="Mi Papelería"
                required
              />
            </>
          )}

          <label className="account-modal-label">Correo</label>
          <input
            className="account-modal-input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="dueno@papeleria.com"
            required
          />

          <label className="account-modal-label">Contraseña</label>
          <input
            className="account-modal-input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="8 caracteres o más"
            required
            minLength={8}
          />

          {mode === "register" && (
            <>
              <label className="account-modal-label">PIN del dueño</label>
              <input
                className="account-modal-input"
                type="password"
                inputMode="numeric"
                maxLength={4}
                value={duenoPin}
                onChange={(e) => setDuenoPin(onlyDigits4(e.target.value))}
                placeholder="••••"
                required
              />
              <label className="account-modal-label">PIN del empleado</label>
              <input
                className="account-modal-input"
                type="password"
                inputMode="numeric"
                maxLength={4}
                value={empleadoPin}
                onChange={(e) => setEmpleadoPin(onlyDigits4(e.target.value))}
                placeholder="••••"
                required
              />
            </>
          )}

          {error && <p className="login-error">{error}</p>}

          <button className="login-button" type="submit" disabled={loading}>
            {loading ? "Cargando..." : mode === "login" ? "Entrar" : "Crear mi papelería"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AccountModal;