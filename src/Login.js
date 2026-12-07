// Login.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:8080/robiotics/usuarios/validar";

function Login(props) {
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [verPassword, setVerPassword] = useState(false);
  const [ingresando, setIngresando] = useState(false);

  const navigate = useNavigate();

  async function handleLogin() {
    if (!user.trim() || !password) {
      setMessage("Ingrese usuario y contraseña");
      return;
    }

    setIngresando(true);
    setMessage("");

    try {
      const params = new URLSearchParams();


      params.append("user", user.trim());
      params.append("password", password.trim());

    
     fetch(`${API}?${params}`)
      .then((response) => response.json())
      .then((data) => {
            // Usuario válido
            if (data.data) {
              props.newToken(data.token);
              props.getProfile(data.profile);
              navigate("/");
            } else {
              setMessage(data.message || "Usuario o contraseña incorrectos");
            }
      })
      .catch((error) => console.error("No se pudo conectar con el servidor. Verifique que el backend esté funcionando.", error));


    } catch (error) {
      // El backend no responde (apagado o con error)
      console.error(error);
      setMessage("No se pudo conectar con el servidor. Verifique que el backend esté funcionando.");
    } finally {
      setIngresando(false);
    }
  }

  function cambiar(setter) {
    return (e) => {
      setter(e.target.value);
      if (message) setMessage("");
    };
  }

  const labelClass = "form-label text-uppercase text-secondary fw-bold small";
  const labelStyle = { fontSize: "0.75rem" };

  return (
    <div className="bg-light min-vh-100 d-flex flex-column">

      {/* Barra superior con la marca */}
      <header className="bg-white border-bottom py-3 px-4">
        <span className="fs-4 text-info" style={{ letterSpacing: "0.3em" }}>ROBIOTICS</span>
      </header>

      <main className="flex-grow-1 d-flex align-items-center justify-content-center px-3 py-5">
        <div className="card border-0 shadow-sm rounded-3 bg-white w-100" style={{ maxWidth: "420px" }}>

          <div className="card-header border-0 bg-white pt-4 px-4 pb-0">
            <div className="d-flex align-items-center">
              <div className="rounded-3 p-2 me-3 text-white d-flex align-items-center justify-content-center"
                style={{ backgroundColor: "#0284c7", width: "42px", height: "42px" }}>
                <i className="bi bi-shield-lock fs-5"></i>
              </div>
              <div>
                <h5 className="fw-bold mb-0 text-dark">Ingreso al sistema</h5>
                <small className="text-muted">Ingrese sus datos para continuar</small>
              </div>
            </div>
          </div>

          <div className="card-body p-4">
            <form onSubmit={(e) => { e.preventDefault(); handleLogin(); }} noValidate>

              <div className="mb-3">
                <label htmlFor="inpUser" className={labelClass} style={labelStyle}>Usuario</label>
                <div className="input-group">
                  <span className="input-group-text bg-light text-muted"><i className="bi bi-person"></i></span>
                  <input type="text" id="inpUser" className="form-control py-2"
                    placeholder="Ingrese su usuario" autoComplete="username" autoFocus
                    value={user} onChange={cambiar(setUser)} />
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="inpPwd" className={labelClass} style={labelStyle}>Contraseña</label>
                <div className="input-group">
                  <span className="input-group-text bg-light text-muted"><i className="bi bi-key"></i></span>
                  <input type={verPassword ? "text" : "password"} id="inpPwd" className="form-control py-2"
                    placeholder="Ingrese su contraseña" autoComplete="current-password"
                    value={password} onChange={cambiar(setPassword)} />
                  <button type="button" className="btn btn-outline-secondary"
                    aria-label={verPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                    title={verPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                    onClick={() => setVerPassword(!verPassword)}>
                    <i className={verPassword ? "bi bi-eye-slash" : "bi bi-eye"}></i>
                  </button>
                </div>
              </div>

              {message && (
                <div className="alert alert-danger py-2 small" role="alert">
                  <i className="bi bi-exclamation-triangle me-1"></i>{message}
                </div>
              )}

              <button type="submit" className="btn btn-primary w-100 py-2 fw-semibold mt-2"
                style={{ backgroundColor: "#0284c7", borderColor: "#0284c7" }} disabled={ingresando}>
                {ingresando
                  ? <><span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Ingresando...</>
                  : <><i className="bi bi-box-arrow-in-right me-2"></i>Ingresar</>}
              </button>

            </form>
          </div>

        </div>
      </main>

    </div>
  );
}

export default Login;




