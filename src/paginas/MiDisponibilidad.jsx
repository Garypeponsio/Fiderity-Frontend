import React, { useState, useEffect } from "react";
import { getMisBloques, crearBloque, eliminarBloque } from "../services/bloqueService";

export default function MiDisponibilidad() {
  const [fecha, setFecha] = useState(new Date().toISOString().split("T")[0]); // Fecha de hoy
  const [bloques, setBloques] = useState([]);
  const [nuevaHora, setNuevaHora] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    cargarBloques();
  }, [fecha]);

  const cargarBloques = async () => {
    try {
        const data = await getMisBloques(fecha);
        setBloques(data);
    } catch (err) { console.error(err); }
  };

  const handleAgregar = async (e) => {
    e.preventDefault();
    if(!nuevaHora) return;
    setMsg("");
    try {
        await crearBloque(fecha, nuevaHora);
        setNuevaHora(""); // Limpiar
        cargarBloques();  // Recargar
    } catch (error) {
        setMsg("❌ " + error.message);
    }
  };

  const handleEliminar = async (id) => {
    if(window.confirm("¿Borrar este horario?")) {
        await eliminarBloque(id);
        cargarBloques();
    }
  };

  return (
    <div className="container p-4">
      <h2 className="fw-bold mb-4">📅 Configurar Mi Horario</h2>
      
      <div className="row">
        {/* PANEL IZQUIERDO: AGREGAR */}
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-dark text-white fw-bold">Nuevo Cupo</div>
            <div className="card-body">
              <div className="mb-3">
                <label className="form-label fw-bold">Día</label>
                <input type="date" className="form-control" value={fecha} onChange={e => setFecha(e.target.value)} />
              </div>
              
              <form onSubmit={handleAgregar}>
                <div className="mb-3">
                  <label className="form-label fw-bold">Hora Inicio</label>
                  <input type="time" className="form-control" value={nuevaHora} onChange={e => setNuevaHora(e.target.value)} required />
                </div>
                {msg && <div className="alert alert-danger small">{msg}</div>}
                <button className="btn btn-primary w-100">Abrir Horario</button>
              </form>
            </div>
          </div>
        </div>

        {/* PANEL DERECHO: LISTA */}
        <div className="col-md-8">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-white fw-bold">Disponibilidad para el {fecha}</div>
            <div className="card-body">
                {bloques.length === 0 ? (
                    <div className="text-muted text-center py-4">No has abierto agenda para este día.</div>
                ) : (
                    <div className="d-flex flex-wrap gap-2">
                        {bloques.map(b => (
                            <div key={b.id} className="badge bg-success p-2 fs-6 shadow-sm d-flex align-items-center">
                                <span className="me-2">{b.horaInicio}</span>
                                <button onClick={() => handleEliminar(b.id)} className="btn-close btn-close-white" style={{fontSize: "0.5rem"}}></button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}