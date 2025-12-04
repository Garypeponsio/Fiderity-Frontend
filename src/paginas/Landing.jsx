import React from "react";
import { Link } from "react-router-dom";
import "../estilos/loginYRegistro.css";

export default function Landing() {
  return (
    <div className="login-gradient d-flex align-items-center justify-content-center" style={{ minHeight: "100vh", padding: "20px" }}>
      <div className="container text-center text-white fade-in">
        
        {/* LOGO Y TÍTULO */}
        <div className="mb-5">
          {/* Si no tienes el logo, usa texto */}
          <h1 className="fw-bold display-4">Fiderity</h1>
          <p className="lead" style={{ opacity: 0.9 }}>La plataforma de gestión para profesionales de la estética.</p>
        </div>

        {/* TARJETAS DE SELECCIÓN */}
        <div className="row justify-content-center g-4">
          
          {/* OPCIÓN 1: SOY CLIENTE */}
          <div className="col-md-5 col-lg-4">
            <div className="card h-100 border-0 shadow-lg" style={{ borderRadius: "20px", overflow: "hidden", transition: "transform 0.3s" }}>
              <div className="card-body p-5 text-dark">
                <div className="mb-3 display-4">💇‍♂️</div>
                <h3 className="fw-bold mb-3">Soy Cliente</h3>
                <p className="text-muted mb-4">Quiero agendar citas, descubrir barberías y ganar puntos.</p>
                <Link to="/register?role=CLIENTE" className="btn btn-primary w-100 py-2 fw-bold">
                  Crear Cuenta Gratis
                </Link>
              </div>
            </div>
          </div>

          {/* OPCIÓN 2: SOY NEGOCIO */}
          <div className="col-md-5 col-lg-4">
            <div className="card h-100 border-0 shadow-lg" style={{ borderRadius: "20px", overflow: "hidden", transition: "transform 0.3s" }}>
              <div className="card-body p-5 text-dark bg-light">
                <div className="mb-3 display-4">💼</div>
                <h3 className="fw-bold mb-3">Soy Negocio</h3>
                <p className="text-muted mb-4">Tengo una barbería o spa y quiero gestionar mi agenda y equipo.</p>
                <Link to="/register?role=ADMIN" className="btn btn-outline-dark w-100 py-2 fw-bold">
                  Registrar mi Negocio
                </Link>
              </div>
            </div>
          </div>

        </div>

        {/* LOGIN DIRECTO */}
        <div className="mt-5">
          <p className="mb-2">¿Ya tienes cuenta?</p>
          <Link to="/login" className="btn btn-light px-5 py-2 rounded-pill fw-bold shadow-sm" style={{ color: "#333", textDecoration: "none" }}>
            Iniciar Sesión
          </Link>
        </div>

      </div>
    </div>
  );
}