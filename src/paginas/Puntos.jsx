import React, { useEffect, useState } from "react";
import { getAuthHeader } from "../services/authServiceApi"; 
import { getRecompensasTienda, canjearRecompensa } from "../services/recompensaService";

export default function Puntos() {
  const [billeteras, setBilleteras] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Estados para el modal/desplegable de canje
  const [tiendaSeleccionada, setTiendaSeleccionada] = useState(null);
  const [catalogo, setCatalogo] = useState([]);
  const [loadingCatalogo, setLoadingCatalogo] = useState(false);

  useEffect(() => {
    cargarPuntos();
  }, []);

  const cargarPuntos = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/billeteras/mis-puntos", {
        headers: { ...getAuthHeader() }
      });
      if(response.ok) {
          const data = await response.json();
          setBilleteras(data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleVerCatalogo = async (billetera) => {
      // Si ya está abierta, la cerramos
      if (tiendaSeleccionada?.id === billetera.tienda.id) {
          setTiendaSeleccionada(null);
          return;
      }

      setTiendaSeleccionada(billetera.tienda);
      setLoadingCatalogo(true);
      try {
          const data = await getRecompensasTienda(billetera.tienda.id);
          setCatalogo(data);
      } catch (e) { console.error(e); }
      setLoadingCatalogo(false);
  };

  const handleCanjear = async (recompensa) => {
      if(!window.confirm(`¿Canjear "${recompensa.nombre}" por ${recompensa.costoPuntos} puntos?`)) return;

      try {
          await canjearRecompensa(recompensa.id);
          alert("✅ ¡Canje exitoso! Disfruta tu recompensa.");
          cargarPuntos(); // Actualizar saldo visual
          setTiendaSeleccionada(null); // Cerrar catálogo
      } catch (error) {
          alert("❌ " + error.message);
      }
  };

  return (
    <div className="container p-4 fade-in">
      <h2 className="fw-bold mb-4">🏆 Mis Puntos y Recompensas</h2>

      {loading && <div className="spinner-border text-primary"></div>}

      {!loading && billeteras.length === 0 && (
          <div className="alert alert-light text-center p-5 border border-dashed">
              <h1 className="mb-3">😢</h1>
              <h4>Aún no tienes puntos</h4>
              <p className="text-muted">Completa citas para que aparezcan aquí tus tarjetas.</p>
          </div>
      )}

      {/* LISTA DE BILLETERAS */}
      <div className="row g-4">
        {billeteras.map(b => (
            <div key={b.id} className="col-md-6 col-lg-4">
                <div 
                    className={`card shadow-sm border-0 h-100 text-white cursor-pointer ${tiendaSeleccionada?.id === b.tienda.id ? 'ring-4' : ''}`}
                    onClick={() => handleVerCatalogo(b)}
                    style={{
                        background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
                        cursor: "pointer",
                        transform: "scale(1)",
                        transition: "transform 0.2s"
                    }}
                    onMouseOver={e => e.currentTarget.style.transform = "scale(1.02)"}
                    onMouseOut={e => e.currentTarget.style.transform = "scale(1)"}
                >
                    <div className="card-body p-4 position-relative overflow-hidden">
                        <div className="d-flex justify-content-between align-items-start">
                             <div>
                                <h5 className="mb-0 text-white-50 text-uppercase small ls-1">Tienda</h5>
                                <h4 className="fw-bold">{b.tienda.nombre}</h4>
                             </div>
                             <i className="bi bi-hand-index-thumb fs-4 text-white-50"></i>
                        </div>
                        
                        <div className="mt-4">
                            <h1 className="display-4 fw-bold mb-0">{b.puntosActuales}</h1>
                            <span className="badge bg-warning text-dark shadow-sm">PUNTOS</span>
                        </div>
                        <div className="mt-3 small text-white-50">Clic para ver recompensas ▼</div>
                    </div>
                </div>
            </div>
        ))}
      </div>

      {/* ZONA DE CATÁLOGO DESPLEGABLE */}
      {tiendaSeleccionada && (
          <div className="mt-5 bg-white rounded shadow p-4 border fade-in">
              <div className="d-flex justify-content-between align-items-center mb-4">
                  <h3 className="fw-bold text-dark">🎁 Catálogo de {tiendaSeleccionada.nombre}</h3>
                  <button className="btn btn-outline-danger btn-sm" onClick={() => setTiendaSeleccionada(null)}>Cerrar</button>
              </div>

              {loadingCatalogo ? (
                  <div className="text-center"><div className="spinner-border text-secondary"></div></div>
              ) : catalogo.length === 0 ? (
                  <p className="text-muted text-center">Esta tienda aún no tiene recompensas configuradas.</p>
              ) : (
                  <div className="row g-3">
                      {catalogo.map(item => (
                          <div key={item.id} className="col-md-4">
                              <div className="card h-100 border bg-light">
                                  <div className="card-body text-center">
                                      <div className="mb-2 text-primary">
                                          <i className={`bi ${item.tipo === 'SERVICIO' ? 'bi-scissors' : 'bi-gift'} fs-1`}></i>
                                      </div>
                                      <h5 className="fw-bold">{item.nombre}</h5>
                                      <p className="small text-muted">{item.descripcion}</p>
                                      <h4 className="text-dark fw-bold">{item.costoPuntos} pts</h4>
                                      
                                      {/* Validar si alcanza */}
                                      <button 
                                          className="btn btn-dark w-100 mt-2"
                                          onClick={() => handleCanjear(item)}
                                      >
                                          Canjear
                                      </button>
                                  </div>
                              </div>
                          </div>
                      ))}
                  </div>
              )}
          </div>
      )}
    </div>
  );
}