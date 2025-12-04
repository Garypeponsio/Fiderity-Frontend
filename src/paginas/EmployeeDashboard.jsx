import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAgendaEmpleado, completarCita, cancelarCita } from "../services/citaService";
import { getMisBloques } from "../services/bloqueService";
import { getCurrentUser } from "../services/authServiceApi";

export default function EmployeeDashboard() {
  const [citasSemana, setCitasSemana] = useState([]); 
  const [bloques, setBloques] = useState([]);
  const [user, setUser] = useState({});
  
  // Estado para el filtro de fecha (Bloques)
  // Usamos toLocaleDateString para respetar la zona horaria local
  const hoyStr = new Date().toLocaleDateString('en-CA'); // Formato YYYY-MM-DD local
  const [fechaBloques, setFechaBloques] = useState(hoyStr);

  useEffect(() => {
    setUser(getCurrentUser());
    cargarAgendaSemanal();
  }, []);

  useEffect(() => {
    cargarBloquesDelDia();
  }, [fechaBloques]);

  // --- LÓGICA DE FECHAS MEJORADA ---
  const getEtiquetaFecha = (fechaStr) => {
    // Convertimos la fecha de la cita (que viene con hora) a objeto Date
    const fechaCita = new Date(fechaStr);
    const hoy = new Date();
    const manana = new Date();
    manana.setDate(hoy.getDate() + 1);

    // Normalizamos a medianoche para comparar solo días
    const resetHora = (d) => d.setHours(0,0,0,0);

    if (resetHora(new Date(fechaCita)) === resetHora(new Date(hoy))) {
        return { texto: "HOY", color: "bg-danger" };
    }
    if (resetHora(new Date(fechaCita)) === resetHora(new Date(manana))) {
        return { texto: "MAÑANA", color: "bg-warning text-dark" };
    }
    // Si es otro día, devolvemos null para mostrar la fecha normal
    return null;
  };

  // 1. CARGAR AGENDA SEMANAL
  const cargarAgendaSemanal = async () => {
    try {
      const todasLasCitas = await getAgendaEmpleado();
      
      const hoy = new Date();
      hoy.setHours(0,0,0,0);
      
      const enSieteDias = new Date();
      enSieteDias.setDate(hoy.getDate() + 7);

      const citasFiltradas = todasLasCitas.filter(c => {
          const f = new Date(c.fecha);
          return f >= hoy && f <= enSieteDias;
      });

      citasFiltradas.sort((a, b) => new Date(a.fecha) - new Date(b.fecha));
      setCitasSemana(citasFiltradas);
    } catch (error) {
      console.error(error);
    }
  };

  // 2. CARGAR BLOQUES
  const cargarBloquesDelDia = async () => {
    try {
      const [todasLasCitas, dataBloques] = await Promise.all([
        getAgendaEmpleado(),
        getMisBloques(fechaBloques)
      ]);

      // Filtramos citas que coincidan con la fecha seleccionada (YYYY-MM-DD)
      const citasEseDia = todasLasCitas.filter(c => c.fecha.startsWith(fechaBloques));

      const horasOcupadas = citasEseDia
        .filter(c => c.estado !== 'CANCELADA')
        .map(c => c.fecha.split('T')[1]); 

      const bloquesLibres = dataBloques.filter(bloque => {
          return !horasOcupadas.some(h => h.startsWith(bloque.horaInicio));
      });

      setBloques(bloquesLibres);
    } catch (error) {
      console.error(error);
    }
  };

  // --- ACCIONES ---
  const handleCompletar = async (id) => {
    if(window.confirm("¿Confirmar servicio realizado?")) {
        await completarCita(id);
        cargarAgendaSemanal();
        cargarBloquesDelDia();
    }
  };

  const handleCancelar = async (id) => {
    if(window.confirm("¿Cancelar cita?")) {
        await cancelarCita(id);
        cargarAgendaSemanal();
        cargarBloquesDelDia();
    }
  };

  return (
    <div className="container p-4">
      {/* CABECERA */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold text-dark mb-0">✂️ Hola, {user.name}</h2>
          <p className="text-muted mb-0">Bienvenido a tu panel de gestión.</p>
        </div>
        <Link to="/mi-disponibilidad" className="btn btn-primary shadow-sm fw-bold px-4">
          <i className="bi bi-calendar-plus me-2"></i>Editar Horarios
        </Link>
      </div>

      <div className="row g-4">
        
        {/* COLUMNA 1: AGENDA SEMANAL */}
        <div className="col-lg-7">
          <div className="card shadow-sm border-0 h-100">
            {/* ENCABEZADO ARREGLADO CON ESPACIO */}
            <div className="card-header bg-white fw-bold text-primary border-bottom py-3 d-flex justify-content-between align-items-center">
              <span><i className="bi bi-journal-bookmark-fill me-2"></i> Próximos 7 Días / </span>
              <span className="badge bg-primary rounded-pill px-3">{citasSemana.length} Citas</span>
            </div>
            
            <div className="card-body p-0">
              {citasSemana.length === 0 ? (
                <div className="p-5 text-center text-muted">
                  <i className="bi bi-calendar-check fs-1 mb-3 d-block opacity-25"></i>
                  <h5>Agenda libre</h5>
                  <p>No tienes citas para esta semana.</p>
                </div>
              ) : (
                <div className="list-group list-group-flush">
                  {citasSemana.map((cita) => {
                    const etiqueta = getEtiquetaFecha(cita.fecha);
                    const fechaObj = new Date(cita.fecha);

                    return (
                      <div key={cita.id} className={`list-group-item py-3 ${etiqueta?.texto === 'HOY' ? 'bg-light border-start border-4 border-danger' : ''}`}>
                        <div className="row align-items-center">
                          
                          {/* INFO IZQUIERDA */}
                          <div className="col-md-7 mb-2 mb-md-0">
                            <div className="d-flex align-items-center gap-2 mb-1">
                                {/* ETIQUETA HOY / MAÑANA */}
                                {etiqueta  ? (
                                    <span className={`badge ${etiqueta.color}`}>{etiqueta.texto}</span>
                                ) : (
                                    <span className="badge bg-secondary">{fechaObj.toLocaleDateString()}</span>
                                )}
                                
                                {/* HORA GRANDE */}
                                <span className="fs-5 fw-bold text-dark">
                                    {fechaObj.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                </span>
                            </div>
                            
                            <div className="fw-bold text-primary">{cita.usuario?.name || "Cliente Anónimo"}</div>
                            <div className="text-muted small"><i className="bi bi-scissors me-1"></i> {cita.servicio}</div>
                          </div>
                          
                          {/* BOTONES DERECHA */}
                          <div className="col-md-5 text-end">
                            {cita.estado === 'PENDIENTE' ? (
                                <div className="d-flex gap-2 justify-content-end">
                                    {/* BOTONES GRANDES */}
                                    <button onClick={() => handleCompletar(cita.id)} className="btn btn-success fw-bold btn-sm px-3 py-2 d-flex align-items-center">
                                        <i className="bi bi-check-lg me-1"></i> Listo
                                    </button>
                                    <button onClick={() => handleCancelar(cita.id)} className="btn btn-outline-danger fw-bold btn-sm px-3 py-2 d-flex align-items-center">
                                        <i className="bi bi-x-lg me-1"></i> Cancelar
                                    </button>
                                </div>
                            ) : (
                                <span className={`badge px-3 py-2 ${
                                    cita.estado === 'COMPLETADA' ? 'bg-success' : 'bg-secondary'
                                }`}>
                                  {cita.estado}
                                </span>
                            )}
                          </div>

                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* COLUMNA 2: VISOR DE DISPONIBILIDAD */}
        <div className="col-lg-5">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-header bg-white fw-bold text-success border-bottom py-3">
              <i className="bi bi-clock-history me-2"></i>
              Revisar Disponibilidad
            </div>
            
            <div className="card-body">
              <div className="mb-3">
                <label className="form-label small text-muted fw-bold">VER BLOQUES DEL DÍA:</label>
                <input 
                    type="date" 
                    className="form-control" 
                    value={fechaBloques} 
                    onChange={e => setFechaBloques(e.target.value)} 
                />
              </div>

              <hr className="text-muted opacity-25 my-4" />

              <p className="text-muted small mb-3">Horarios libres (sin reserva) para esta fecha:</p>
              
              {bloques.length === 0 ? (
                <div className="alert alert-light text-center small border border-dashed py-4">
                  No hay cupos disponibles/abiertos para esta fecha.
                </div>
              ) : (
                <div className="d-flex flex-wrap gap-2">
                  {bloques.map((b) => (
                    <div key={b.id} className="badge bg-success p-2 fs-6 shadow-sm border border-success bg-opacity-75 text-white">
                      {b.horaInicio}
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            <div className="card-footer bg-light p-3 text-center">
               <Link to="/mi-disponibilidad" className="btn btn-link text-decoration-none small fw-bold text-muted">
                 Ir a Gestión de Horarios Completa →
               </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}