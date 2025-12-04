import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCurrentUser } from "../services/authServiceApi";
import { getMisCitas } from "../services/citaService";

export default function Menu() {
  const [user, setUser] = useState({ name: "Cliente" });
  const [proximaCita, setProximaCita] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Cargar Usuario
    const u = getCurrentUser();
    if (u) setUser(u);

    // 2. Cargar Próxima Cita para mostrarla destacada
    async function cargarDatos() {
      try {
        const citas = await getMisCitas();
        // Filtramos solo las pendientes
        const pendientes = citas.filter(c => c.estado === 'PENDIENTE');
        if (pendientes.length > 0) {
          // Tomamos la primera
          setProximaCita(pendientes[0]); 
        }
      } catch (error) {
        console.error("No se pudo cargar citas en inicio");
      } finally {
        setLoading(false);
      }
    }
    cargarDatos();
  }, []);

  return (
    <div className="container-fluid fade-in p-4">
      {/* 1. BIENVENIDA */}
      <div className="d-flex justify-content-between align-items-center mb-5">
        <div>
          <h1 className="display-6 fw-bold mb-0">Hola, {user.name.split(" ")[0]} 👋</h1>
          <p className="text-muted">Bienvenido a tu panel Fiderity.</p>
        </div>
        <Link to="/agendar" className="btn btn-primary rounded-pill px-4 py-2 shadow-sm fw-bold">
          <i className="bi bi-plus-lg me-2"></i>Nueva Cita
        </Link>
      </div>

      {/* 2. TARJETA DESTACADA (Cita o Promo) */}
      {/* Esta es la pieza central del Dashboard */}
      <div className="row">
        <div className="col-12 col-lg-10 col-xl-8">
          {loading ? (
             <div className="alert alert-light border shadow-sm">
                <div className="spinner-border spinner-border-sm text-primary me-2"></div>
                Cargando tu resumen...
             </div>
          ) : proximaCita ? (
            
            // --- OPCIÓN A: SI TIENE CITA (Tarjeta Azul) ---
            <div className="card border-0 text-white shadow-lg" 
                 style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", borderRadius: "20px", overflow: "hidden" }}>
              <div className="card-body p-5 position-relative">
                <div className="position-relative z-1">
                  <span className="badge bg-white text-primary mb-3 px-3 py-2 rounded-pill">🔔 Recordatorio</span>
                  <h2 className="fw-bold display-5 mb-2">Tienes una cita pendiente</h2>
                  <p className="lead mb-4 opacity-75">
                    Servicio de <strong>{proximaCita.servicio}</strong> <br/>
                    con el profesional <strong>{proximaCita.barbero}</strong>.
                  </p>
                  
                  <div className="d-flex gap-3 flex-wrap">
                    <Link to="/mis-citas" className="btn btn-light fw-bold text-primary px-4 py-2 rounded-pill shadow-sm">
                      Ver Detalles
                    </Link>
                    <button className="btn btn-outline-light px-4 py-2 rounded-pill">
                      Contactar Tienda
                    </button>
                  </div>
                </div>
                
                {/* Decoración de fondo */}
                <i className="bi bi-calendar-check position-absolute" 
                   style={{ fontSize: "12rem", right: "-30px", bottom: "-50px", opacity: 0.15, transform: "rotate(-15deg)" }}></i>
              </div>
            </div>

          ) : (

            // --- OPCIÓN B: SI NO TIENE CITA (Tarjeta Verde Promo) ---
            <div className="card border-0 text-white shadow-lg" 
                 style={{ background: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)", borderRadius: "20px", overflow: "hidden" }}>
              <div className="card-body p-5 position-relative">
                <div className="position-relative z-1">
                  <span className="badge bg-dark mb-3 px-3 py-2 rounded-pill">🔥 Novedad</span>
                  <h2 className="fw-bold display-5 mb-2">¡Es hora de un cambio!</h2>
                  <p className="lead mb-4">
                    Explora nuestras nuevas barberías asociadas y acumula <br/>
                    <strong>doble puntaje</strong> en tu primera reserva.
                  </p>
                  <Link to="/tiendas" className="btn btn-light fw-bold text-success px-5 py-3 rounded-pill shadow-sm">
                    Explorar Barberías
                  </Link>
                </div>

                {/* Decoración de fondo */}
                <i className="bi bi-stars position-absolute" 
                   style={{ fontSize: "12rem", right: "-20px", bottom: "-40px", opacity: 0.2, transform: "rotate(-10deg)" }}></i>
              </div>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}