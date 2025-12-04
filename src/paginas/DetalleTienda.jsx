import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getTiendaById } from "../services/tiendaService";
import { getProductosPorTienda } from "../services/catalogoService";
import { getEmpleadosPorTienda } from "../services/userService"; 
import { getResenasTienda, crearResena } from "../services/resenaService";
import { addToCart } from "../services/cartService";
import { getCurrentUser } from "../services/authServiceApi";
// NUEVOS IMPORTS
import { getRecompensasTienda, canjearRecompensa } from "../services/recompensaService";
import { getMisPuntos } from "../services/puntosService"; 

export default function DetalleTienda() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Estados de Datos
  const [tienda, setTienda] = useState(null);
  const [productos, setProductos] = useState([]);
  const [empleados, setEmpleados] = useState([]);
  const [resenas, setResenas] = useState([]);
  // NUEVOS ESTADOS PARA PUNTOS
  const [recompensas, setRecompensas] = useState([]);
  const [misPuntos, setMisPuntos] = useState(0);
  
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("servicios"); // 'servicios' | 'productos' | 'resenas' | 'puntos'

  // Estado Formulario Reseña
  const [rating, setRating] = useState(0);
  const [comentario, setComentario] = useState("");
  const [user, setUser] = useState(null);

  useEffect(() => {
    const u = getCurrentUser();
    if(u) setUser(u);
    cargarTodo();
  }, [id]);

  const cargarTodo = async () => {
    setLoading(true);
    try {
      const [tData, pData, eData, rData, recompData, puntosData] = await Promise.all([
        getTiendaById(id),
        getProductosPorTienda(id),
        getEmpleadosPorTienda(id),
        getResenasTienda(id),
        getRecompensasTienda(id), // Carga catálogo de premios
        getMisPuntos() // Carga todas mis billeteras
      ]);

      setTienda(tData);
      setProductos(pData);
      setEmpleados(eData);
      setResenas(rData);
      setRecompensas(recompData || []);

      // Filtrar los puntos específicos de ESTA tienda
      if (puntosData && Array.isArray(puntosData)) {
          const miWallet = puntosData.find(w => w.tienda.id === parseInt(id));
          setMisPuntos(miWallet ? miWallet.puntosActuales : 0);
      }

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (producto) => {
    const agregado = addToCart(producto);
    if (agregado) {
      if (window.confirm(`✅ ¡${producto.nombre} agregado!\n¿Ir a pagar?`)) {
        navigate("/carrito");
      }
    } else {
        alert("Ya está en tu carrito.");
    }
  };

  const handleReservarCon = (empleadoId) => {
    navigate("/agendar", { state: { tiendaId: id, empleadoId: empleadoId } });
  };

  // NUEVA FUNCIÓN: CANJEAR PUNTOS
  const handleCanjear = async (premio) => {
      if (misPuntos < premio.costoPuntos) {
          alert("❌ Puntos insuficientes.");
          return;
      }

      if (window.confirm(`¿Canjear "${premio.nombre}" por ${premio.costoPuntos} puntos?`)) {
          try {
              await canjearRecompensa(premio.id);
              // MENSAJE SOLICITADO
              alert(`✅ ¡CANJE EXITOSO!\n\nToma una captura de pantalla de este mensaje y preséntalo en la tienda para reclamar tu: ${premio.nombre}.`);
              cargarTodo(); // Recargar para actualizar saldo
          } catch (error) {
              alert("Error al canjear: " + error.message);
          }
      }
  };

  const handleResena = async (e) => {
    e.preventDefault();
    if (rating === 0) { alert("Elige estrellas ⭐"); return; }
    try {
      await crearResena(id, rating, comentario);
      alert("¡Gracias por tu opinión!");
      setComentario(""); setRating(0); cargarTodo();
    } catch (error) { alert("Error enviando reseña"); }
  };

  if (loading) return <div className="text-center p-5 mt-5"><div className="spinner-border text-primary"></div></div>;
  if (!tienda) return <div className="text-center p-5 mt-5">Tienda no encontrada</div>;

  return (
    <div className="container p-4 fade-in">
      <Link to="/tiendas" className="btn btn-outline-secondary mb-3 btn-sm">⬅ Volver a Tiendas</Link>

      {/* PORTADA (Igual que antes) */}
      <div className="card border-0 shadow-sm mb-4 overflow-hidden">
        <div style={{height: "250px", background: "#333"}}>
             <img src={tienda.imagenUrl} style={{width:"100%", height:"100%", objectFit:"cover", opacity: 0.8}} alt="Portada"/>
        </div>
        <div className="card-body p-4 position-relative">
            <div className="d-flex justify-content-between align-items-end" style={{marginTop: "-60px"}}>
                <div>
                    <h1 className="fw-bold text-white mb-0 text-shadow">{tienda.nombre}</h1>
                    <p className="text-white mb-3 text-shadow"><i className="bi bi-geo-alt-fill text-danger"></i> {tienda.direccion}</p>
                </div>
                <div className="badge bg-warning text-dark fs-5 shadow px-3 py-2">
                    ⭐ {tienda.calificacion}
                </div>
            </div>
            <p className="lead mt-3">{tienda.descripcion}</p>
        </div>
      </div>

      {/* PESTAÑAS DE NAVEGACIÓN */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-header bg-white p-1">
            <ul className="nav nav-pills nav-fill">
                <li className="nav-item">
                    <button className={`nav-link fw-bold py-3 ${activeTab === 'servicios' ? 'active bg-dark' : 'text-muted'}`} onClick={() => setActiveTab('servicios')}>
                        <i className="bi bi-scissors me-2"></i>Profesionales
                    </button>
                </li>
                <li className="nav-item">
                    <button className={`nav-link fw-bold py-3 ${activeTab === 'productos' ? 'active bg-dark' : 'text-muted'}`} onClick={() => setActiveTab('productos')}>
                        <i className="bi bi-bag me-2"></i>Tienda
                    </button>
                </li>
                {/* NUEVA PESTAÑA PUNTOS */}
                <li className="nav-item">
                    <button className={`nav-link fw-bold py-3 ${activeTab === 'puntos' ? 'active bg-warning text-dark' : 'text-muted'}`} onClick={() => setActiveTab('puntos')}>
                        <i className="bi bi-trophy-fill me-2"></i>Premios & Puntos
                    </button>
                </li>
                <li className="nav-item">
                    <button className={`nav-link fw-bold py-3 ${activeTab === 'resenas' ? 'active bg-dark' : 'text-muted'}`} onClick={() => setActiveTab('resenas')}>
                        <i className="bi bi-chat-quote me-2"></i>Opiniones
                    </button>
                </li>
            </ul>
        </div>
      </div>

      {/* CONTENIDO PESTAÑAS */}
      
      {/* TAB A: PROFESIONALES */}
      {activeTab === 'servicios' && (
        <div className="row g-4">
            {empleados.map(emp => (
                <div key={emp.id} className="col-md-6 col-lg-4">
                    <div className="card h-100 border-0 shadow-sm p-3 text-center">
                        <div className="bg-light rounded-circle mx-auto d-flex align-items-center justify-content-center mb-3" style={{width:80, height:80}}>
                            <span className="fs-1">👨‍🎨</span>
                        </div>
                        <h4 className="fw-bold">{emp.name}</h4>
                        <button onClick={() => handleReservarCon(emp.id)} className="btn btn-primary w-100 fw-bold rounded-pill mt-3">📅 Reservar</button>
                    </div>
                </div>
            ))}
        </div>
      )}

      {/* TAB B: PRODUCTOS */}
      {activeTab === 'productos' && (
        <div className="row g-4">
            {productos.length === 0 && <p className="text-center text-muted py-5">No hay productos en venta.</p>}
            {productos.map(prod => (
                <div key={prod.id} className="col-6 col-md-4 col-lg-3">
                    <div className="card h-100 border-0 shadow-sm">
                        <img src={prod.imagenUrl} className="card-img-top" style={{height:"150px", objectFit:"cover"}} alt={prod.nombre}/>
                        <div className="card-body">
                            <h6 className="fw-bold">{prod.nombre}</h6>
                            <h5 className="text-primary fw-bold">${prod.precio}</h5>
                            <button onClick={() => handleAddToCart(prod)} className="btn btn-outline-dark btn-sm w-100 mt-2">Añadir al Carrito</button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      )}

      {/* TAB C: PUNTOS Y RECOMPENSAS (NUEVO) */}
      {activeTab === 'puntos' && (
          <div className="animate-in fade-in">
              {/* TARJETA DE SALDO */}
              <div className="card bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-0 shadow mb-4" 
                   style={{background: "linear-gradient(45deg, #ffc107, #ff9800)"}}>
                  <div className="card-body p-4 d-flex justify-content-between align-items-center">
                      <div>
                          <h5 className="text-white-50 text-uppercase fw-bold ls-1 mb-1">Tu Saldo Disponible</h5>
                          <h1 className="display-3 fw-bold mb-0 text-white">{misPuntos}</h1>
                          <p className="mb-0">Puntos acumulados en {tienda.nombre}</p>
                      </div>
                      <i className="bi bi-trophy-fill" style={{fontSize: "5rem", opacity: 0.3}}></i>
                  </div>
              </div>

              <h4 className="fw-bold mb-3">🎁 Catálogo de Canje</h4>
              
              {recompensas.length === 0 ? (
                  <div className="alert alert-light text-center border-dashed p-4">
                      Esta tienda aún no ha configurado premios para canjear.
                  </div>
              ) : (
                  <div className="row g-3">
                      {recompensas.map(premio => (
                          <div key={premio.id} className="col-md-4">
                              <div className={`card h-100 border-0 shadow-sm ${misPuntos >= premio.costoPuntos ? 'border-success' : 'opacity-75'}`}>
                                  <div className="card-body text-center">
                                      <div className="mb-2 text-warning display-4">
                                          <i className={`bi ${premio.tipo === 'SERVICIO' ? 'bi-scissors' : 'bi-gift'}`}></i>
                                      </div>
                                      <h5 className="fw-bold">{premio.nombre}</h5>
                                      <p className="text-muted small">{premio.descripcion}</p>
                                      <h3 className="fw-bold text-dark">{premio.costoPuntos} pts</h3>
                                      
                                      <button 
                                          className={`btn w-100 mt-2 fw-bold ${misPuntos >= premio.costoPuntos ? 'btn-success' : 'btn-secondary'}`}
                                          disabled={misPuntos < premio.costoPuntos}
                                          onClick={() => handleCanjear(premio)}
                                      >
                                          {misPuntos >= premio.costoPuntos ? 'CANJEAR AHORA' : `Faltan ${premio.costoPuntos - misPuntos}`}
                                      </button>
                                  </div>
                              </div>
                          </div>
                      ))}
                  </div>
              )}
          </div>
      )}

      {/* TAB D: RESEÑAS */}
      {activeTab === 'resenas' && (
         <div className="row justify-content-center">
             <div className="col-md-8">
                 {/* ... (Mismo código de reseñas que ya tenías) ... */}
                 <form onSubmit={handleResena} className="card p-4 border-0 shadow-sm mb-4">
                    {/* ... Inputs reseña ... */}
                    <button className="btn btn-dark w-100">Publicar Reseña</button>
                 </form>
                 {/* ... Lista reseñas ... */}
             </div>
         </div>
      )}

    </div>
  );
}