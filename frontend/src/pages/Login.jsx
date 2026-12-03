import { useState, useEffect } from "react";
import { login as apiLogin, getSetupStatus, setup as apiSetup } from "../services/api";
import './login.css'

const Login = ({ onLogin }) => {
  const [user, setUser] = useState("dueno");
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [setupNeeded, setSetupNeeded] = useState(null);
  const [duenoPin, setDuenoPin] = useState("");
  const [empleadoPin, setEmpleadoPin] = useState("");
  const [setupError, setSetupError] = useState("");
  const [settingUp, setSettingUp] = useState(false);

  useEffect(() => {
    getSetupStatus()
      .then((result) => setSetupNeeded(result.setup_needed))
      .catch(() => setSetupNeeded(false));
  }, []);

  const handlePinChange = (e) => {
    const inputPin = e.target.value.replace(/\D/g, "").slice(0, 4); // Remove non-numeric characters and limit to 4 digits
    setPin(inputPin);
  };

  const handleSetupPinChange = (setter) => (e) => {
    setter(e.target.value.replace(/\D/g, "").slice(0, 4));
  };

  const handleLogin = async () => {
    setError("");
    try {
      const result = await apiLogin(user, pin);
      onLogin(result);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSetup = async () => {
    setSetupError("");
    setSettingUp(true);
    try {
      const result = await apiSetup({ dueno_pin: duenoPin, empleado_pin: empleadoPin });
      onLogin(result);
    } catch (err) {
      setSetupError(err.message);
    } finally {
      setSettingUp(false);
    }
  };

  if (setupNeeded === null) {
    return (
      <div className="login-page">
        <p>Cargando...</p>
      </div>
    );
  }

  if (setupNeeded) {
    return (
      <div className="login-page">
        <div className="login-card">
          <div className="login-logo">
            <span className="logo-box">P</span>
            <h1>Papelería</h1>
          </div>

          <h2 className="setup-title">Configura tu papelería</h2>
          <p className="setup-subtitle">Es la primera vez: elige los PINs del dueño y del empleado</p>

          <label className="setup-pin-label" htmlFor="pin-dueno">PIN del dueño</label>
          <input
            id="pin-dueno"
            className="login-pin"
            type="password"
            inputMode="numeric"
            maxLength={4}
            placeholder="••••"
            value={duenoPin}
            onChange={handleSetupPinChange(setDuenoPin)}
          />

          <label className="setup-pin-label" htmlFor="pin-empleado">PIN del empleado</label>
          <input
            id="pin-empleado"
            className="login-pin"
            type="password"
            inputMode="numeric"
            maxLength={4}
            placeholder="••••"
            value={empleadoPin}
            onChange={handleSetupPinChange(setEmpleadoPin)}
          />

          {setupError && <p className="login-error">{setupError}</p>}

          <button
            className="login-button"
            disabled={duenoPin.length !== 4 || empleadoPin.length !== 4 || settingUp}
            onClick={handleSetup}
          >
            Crear mi papelería
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <span className="logo-box">P</span>
          <h1>Papelería</h1>
        </div>

        <div className="login-users">
          <button
            className={user === "dueno" ? "user-pill activo" : "user-pill"}
            onClick={() => setUser("dueno")}
          >
            Dueño — Master
            <span>Todo el acceso</span>
          </button>
          <button
            className={
              user === "empleado" ? "user-pill activo" : "user-pill"
            }
            onClick={() => setUser("empleado")}
          >
            Empleado — Ventas
            <span>Solo ventas</span>
          </button>
        </div>

        <input
          className="login-pin"
          type="password"
          inputMode="numeric"
          maxLength={4}
          placeholder="••••"
          value={pin}
          onChange={handlePinChange}
        />

        {error && <p className="login-error">{error}</p>}

        <button
          className="login-button"
          disabled={pin.length !== 4}
          onClick={handleLogin}
        >
          Entrar
        </button>

        <p className="login-help">¿Olvidaste tu PIN? Pregúntale al dueño.</p>
      </div>

      <div className="login-roles">
        <div className="role-card">
          <h3>Master</h3>
          <p>✓ Cambiar precios y costos</p>
          <p>✓ Inventario y reportes</p>
          <p>✓ Dinero en caja</p>
          <p>✓ Crear usuarios y PINs</p>
        </div>
        <div className="role-card">
          <h3>Empleado</h3>
          <p>✓ Vender en el POS</p>
          <p>✕ Cambiar precios y costos</p>
          <p>✕ Ver reportes y caja</p>
          <p>✕ Ver inventario</p>
        </div>
      </div>
    </div>
  );
};
export default Login;
