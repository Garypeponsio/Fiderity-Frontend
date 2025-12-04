import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthBrand from "../componentes/AuthBrand";
import AuthBrandMobile from "../componentes/AuthBrandMobile";
import { login } from "../services/authServiceApi"; 
import "../estilos/loginYRegistro.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  function validate() {
    const e = {};
    if (!email) e.email = "Ingresa un correo";
    if (!password) e.password = "Ingresa la contraseña";
    return e;
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    setIsLoading(true);

    try {
      const userData = await login(email, password);
      
      // --- REDIRECCIÓN INTELIGENTE ---
      if (userData.role === 'ADMIN') {
          navigate("/admin-dashboard"); // Casa del Dueño
      } else if (userData.role === 'EMPLEADO') {
          navigate("/employee-dashboard"); // Casa del Empleado
      } else {
          navigate("/menu"); // Casa del Cliente
      }
      
    } catch (error) {
      console.error("Error de login:", error);
      setErrors({ 
        server: "Credenciales incorrectas o usuario no encontrado." 
      });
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

          <h1 style={{ margin: 0 }}>Iniciar sesión</h1>

          {errors.server && (
            <div className="alert alert-danger mt-3 p-2 text-center" style={{ fontSize: "0.9rem" }}>
              {errors.server}
            </div>
          )}

          <form id="loginForm" className="card-form mt-3" noValidate onSubmit={handleSubmit}>
            <div className="field mb-3">
              <input type="email" placeholder="Correo electrónico" autoComplete="email"
                value={email} onChange={(e) => setEmail(e.target.value)} className="form-control" disabled={isLoading} />
              <small className="error-msg text-danger">{errors.email}</small>
            </div>

            <div className="field mb-3">
              <input type="password" placeholder="Contraseña" autoComplete="current-password"
                value={password} onChange={(e) => setPassword(e.target.value)} className="form-control" disabled={isLoading} />
              <small className="error-msg text-danger">{errors.password}</small>
            </div>

            <div className="actions mb-2">
              <button className="btn btn-primary w-100" type="submit" disabled={isLoading}>
                {isLoading ? "CARGANDO..." : "INICIAR"}
              </button>
            </div>

            <div className="meta mt-2">
              <span><Link to="/" style={{ color: "#fff", textDecoration: "none" }}>¿No tienes cuenta? Regístrate aquí</Link></span>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}