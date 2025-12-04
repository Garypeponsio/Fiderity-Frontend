import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom"; // <--- IMPORTANTE: Esto nos permite navegar
import { getTiendas } from "../services/tiendaService";

export default function Tiendas() {
  const [tiendas, setTiendas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarTiendas();
  }, []);

  const cargarTiendas = async () => {
    try {
      const data = await getTiendas();
      setTiendas(data);
    } catch (error) {
      console.error("Error cargando tiendas:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container p-4">
      <h2 className="mb-4 fw-bold text-center">💈 Explorar Barberías Top</h2>
      
      {loading && <div className="text-center alert alert-info">Cargando locales...</div>}

      {!loading && tiendas.length === 0 && (
        <div className="alert alert-warning text-center">
          No se encontraron tiendas. (Revisa que el Backend Java esté corriendo)
        </div>
      )}

      <div className="row">
        {tiendas.map((tienda) => (
          <div key={tienda.id} className="col-md-6 col-lg-4 mb-4">
            <div className="card h-100 shadow border-0 overflow-hidden">
              {/* Imagen de la tienda */}
              <div style={{ height: "200px", overflow: "hidden", backgroundColor: "#333" }}>
                <img 
                  src={tienda.imagenUrl || "https://via.placeholder.com/500x300?text=Sin+Imagen"} 
                  className="card-img-top" 
                  alt={tienda.nombre} 
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              
              <div className="card-body d-flex flex-column">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <h5 className="card-title fw-bold text-dark">{tienda.nombre}</h5>
                  <span className="badge bg-warning text-dark">⭐ {tienda.calificacion}</span>
                </div>
                
                <p className="text-muted small mb-3">
                  <i className="bi bi-geo-alt-fill text-danger me-1"></i>
                  {tienda.direccion}
                </p>
                
                <p className="card-text text-secondary flex-grow-1" style={{ fontSize: "0.9rem" }}>
                  {tienda.descripcion}
                </p>
                
                {/* BOTÓN CONECTADO: Lleva al catálogo de ESA tienda */}
                <Link to={`/tiendas/${tienda.id}`} className="btn btn-dark w-100 mt-3 fw-bold">
                  Ver Catálogo y Servicios
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}