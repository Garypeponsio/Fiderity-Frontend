import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import AuthBrand from "../componentes/AuthBrand";
import AuthBrandMobile from "../componentes/AuthBrandMobile";
import { register } from "../services/authServiceApi";
import "../estilos/loginYRegistro.css";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();
  
  // LEEMOS EL ROL DE LA URL (?role=ADMIN)
  const params = new URLSearchParams(location.search);
  const role = params.get("role") || "CLIENTE"; 

  const tituloRegistro = role === "ADMIN" ? "Registra tu Negocio" : "Crea tu Cuenta";

  function validate() {
    const e = {};
    if (!username) e.username = "Ingresa un nombre";
    if (!email) e.email = "Ingresa un correo";
    else if (!/^\S+@\S+\.\S+$/.test(email)) e.email = "Correo inválido";
    if (!password) e.password = "Ingresa una contraseña";
    if (password !== repeatPassword) e.repeatPassword = "Las contraseñas no coinciden";
    return e;
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    setIsLoading(true);

    try {
      // ENVIAMOS EL ROL AL BACKEND
      await register(username, email, password, role);
      
      alert("¡Registro exitoso! Ahora inicia sesión.");
      navigate("/login"); 
    } catch (error) {
      console.error(error);
      setErrors({ server: error.message });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="login-gradient d-flex align-items-center justify-content-center" style={{ minHeight: "100vh" }}>
      <div className="glass-wrap d-flex">
        <div id="authBrand" className="d-none d-md-block">
          <AuthBrand />
        </div>

        <section className="form-side p-4">
          <div id="authBrandMobile" className="d-md-none">
            <AuthBrandMobile />
          </div>

          <h2 style={{ margin: 0, fontSize: "1.8rem" }}>{tituloRegistro}</h2>
          <p className="text-muted small mt-1">
            {role === "ADMIN" ? "Gestiona tu local al instante." : "Agenda citas y gana puntos."}
          </p>

          {errors.server && (
            <div className="alert alert-danger mt-3 p-2 text-center small">
              {errors.server}
            </div>
          )}

          <form id="registerForm" className="card-form mt-3" noValidate onSubmit={handleSubmit}>
            <div className="field mb-3">
              <input type="text" placeholder={role === "ADMIN" ? "Nombre del Dueño" : "Tu Nombre"} 
                value={username} onChange={(e) => setUsername(e.target.value)} className="form-control" disabled={isLoading} />
              <small className="error-msg text-danger">{errors.username}</small>
            </div>

            <div className="field mb-3">
              <input type="email" placeholder="Correo electrónico"
                value={email} onChange={(e) => setEmail(e.target.value)} className="form-control" disabled={isLoading} />
              <small className="error-msg text-danger">{errors.email}</small>
            </div>

            <div className="field mb-3">
              <input type="password" placeholder="Crear contraseña"
                value={password} onChange={(e) => setPassword(e.target.value)} className="form-control" disabled={isLoading} />
              <small className="error-msg text-danger">{errors.password}</small>
            </div>

            <div className="field mb-3">
              <input type="password" placeholder="Repetir contraseña"
                value={repeatPassword} onChange={(e) => setRepeatPassword(e.target.value)} className="form-control" disabled={isLoading} />
              <small className="error-msg text-danger">{errors.repeatPassword}</small>
            </div>

            <div className="actions mb-2">
              <button className="btn btn-primary w-100" type="submit" disabled={isLoading}>
                {isLoading ? "REGISTRANDO..." : "REGISTRARSE"}
              </button>
            </div>

            <div className="meta mt-2">
              <span><Link to="/login" style={{ color: "#fff", textDecoration: "none" }}>¿Ya tienes cuenta? Inicia sesión</Link></span>
              <br/>
              <span className="mt-2 d-block"><Link to="/" style={{ color: "#ccc", fontSize:"0.9rem" }}>← Volver al inicio</Link></span>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}