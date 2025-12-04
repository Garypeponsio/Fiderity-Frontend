import React, { useEffect, useState } from "react";
import { getMisCitas, cancelarCita } from "../services/citaService";

export default function MisCitas() {
  const [citas, setCitas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarCitas();
  }, []);

  const cargarCitas = async () => {
    try {
      setLoading(true);
      const data = await getMisCitas();
      // Ordenar: Las más nuevas primero
      data.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
      setCitas(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelar = async (id) => {
    if (window.confirm("¿Seguro que deseas cancelar esta cita?")) {
      try {
        await cancelarCita(id);
        alert("Cita cancelada correctamente.");
        cargarCitas(); // Recargar para ver el cambio de color
      } catch (error) {
        alert("No se pudo cancelar.");
      }
    }
  };

  return (
    <div className="container p-4 fade-in">
      <h2 className="fw-bold mb-4">📅 Mis Reservas</h2>

      {loading && <div className="spinner-border text-primary"></div>}

      {!loading && citas.length === 0 && (
        <div className="text-center p-5 bg-white rounded shadow-sm">
          <h3>No tienes citas agendadas</h3>
          <p className="text-muted">Explora las tiendas y reserva tu hora.</p>
        </div>
      )}

      <div className="row">
        {citas.map((cita) => (
          <div key={cita.id} className="col-md-6 col-lg-4 mb-3">
            <div className={`card h-100 border-0 shadow-sm ${cita.estado === 'CANCELADA' ? 'opacity-75 bg-light' : ''}`}>
              <div className="card-body">
                
                {/* AQUÍ ESTÁ EL ARREGLO: Agregamos 'gap-2' para forzar espacio */}
                <div className="d-flex justify-content-between align-items-start mb-2 gap-2">
                  <span className="badge bg-primary text-wrap text-start" style={{lineHeight: "1.4"}}>
                    {cita.servicio}
                  </span>
                  
                  <span className={`badge ${
                      cita.estado === 'PENDIENTE' ? 'bg-warning text-dark' : 
                      cita.estado === 'COMPLETADA' ? 'bg-success' : 'bg-danger'
                  }`}>
                    {cita.estado}
                  </span>
                </div>
                
                <h5 className="card-title fw-bold mb-1">{cita.barbero}</h5>
                <p className="text-muted mb-3">
                  <i className="bi bi-calendar-event me-2"></i>
                  {new Date(cita.fecha).toLocaleString()}
                </p>
                
                {/* BOTÓN CANCELAR (Solo si está pendiente) */}
                {cita.estado === 'PENDIENTE' && (
                    <button 
                        onClick={() => handleCancelar(cita.id)} 
                        className="btn btn-outline-danger w-100 btn-sm"
                    >
                        Cancelar Cita
                    </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}