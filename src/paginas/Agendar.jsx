import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { getTiendas } from "../services/tiendaService";
import { getEmpleadosPorTienda } from "../services/userService"; 
import { getServiciosPorEmpleado } from "../services/servicioService";
import { crearCita } from "../services/citaService";
import { getHorasDisponiblesReales } from "../services/bloqueService"; 

export default function Agendar() {
  const navigate = useNavigate();
  const location = useLocation(); 
  
  // Datos desde el Backend
  const [tiendas, setTiendas] = useState([]);
  const [empleados, setEmpleados] = useState([]);
  const [servicios, setServicios] = useState([]);
  const [horasDisponibles, setHorasDisponibles] = useState([]);

  // Selecciones del Usuario
  const [selectedTienda, setSelectedTienda] = useState("");
  const [selectedEmpleado, setSelectedEmpleado] = useState("");
  const [selectedServicio, setSelectedServicio] = useState("");
  const [selectedDia, setSelectedDia] = useState(""); 
  const [selectedHora, setSelectedHora] = useState(""); 
  
  const [loading, setLoading] = useState(false);

  // 1. Cargar Tiendas y verificar Auto-Selección
  useEffect(() => {
    getTiendas().then(data => {
        setTiendas(data);
        if (location.state?.tiendaId) {
            setSelectedTienda(location.state.tiendaId);
        }
    });
  }, []);

  // 2. Cargar Empleados cuando cambia la tienda
  useEffect(() => {
    setEmpleados([]); 
    setServicios([]); 
    if (!location.state?.empleadoId) setSelectedEmpleado(""); 
    setSelectedServicio("");

    if (selectedTienda) {
      getEmpleadosPorTienda(selectedTienda).then(data => {
          setEmpleados(data);
          if (location.state?.empleadoId) {
              const existe = data.find(e => e.id == location.state.empleadoId);
              if (existe) setSelectedEmpleado(location.state.empleadoId);
          }
      });
    }
  }, [selectedTienda]);

  // 3. Cargar Servicios cuando cambia el empleado
  useEffect(() => {
    setServicios([]); setSelectedServicio("");
    if (selectedEmpleado) {
        getServiciosPorEmpleado(selectedEmpleado).then(data => setServicios(data));
    }
  }, [selectedEmpleado]);

  // 4. Buscar Horas Disponibles
  useEffect(() => {
    setHorasDisponibles([]); setSelectedHora("");
    if (selectedEmpleado && selectedDia) {
        setLoading(true);
        getHorasDisponiblesReales(selectedEmpleado, selectedDia)
            .then(data => setHorasDisponibles(data))
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }
  }, [selectedDia, selectedEmpleado]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
        const empleadoObj = empleados.find(e => e.id == selectedEmpleado);
        const servicioObj = servicios.find(s => s.id == selectedServicio);

        if (empleadoObj && servicioObj && selectedDia && selectedHora) {
            const fechaFinal = `${selectedDia}T${selectedHora}`;
            await crearCita(servicioObj.nombre, empleadoObj.name, fechaFinal);
            alert("✅ ¡Cita reservada con éxito!");
            navigate("/mis-citas");
        }
    } catch (error) {
        alert("Error: " + error.message);
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="container p-4 d-flex justify-content-center" style={{minHeight: "80vh"}}>
      <div className="card shadow-lg border-0 p-4" style={{maxWidth: "600px", width: "100%", borderRadius: "20px"}}>
        <h2 className="text-center mb-3 fw-bold text-primary">📅 Nueva Reserva</h2>

        <form onSubmit={handleSubmit}>
          
          {/* PASO 1: LOCAL */}
          <div className="mb-3">
            <label className="form-label fw-bold small text-muted">1. LOCAL</label>
            <select className="form-select" value={selectedTienda} onChange={e => setSelectedTienda(e.target.value)} required>
              <option value="">-- Selecciona --</option>
              {tiendas.map(t => <option key={t.id} value={t.id}>{t.nombre}</option>)}
            </select>
          </div>

          {/* PASO 2: PROFESIONAL */}
          <div className="mb-3">
            <label className="form-label fw-bold small text-muted">2. PROFESIONAL</label>
            <select className="form-select" value={selectedEmpleado} onChange={e => setSelectedEmpleado(e.target.value)} disabled={!selectedTienda} required>
              <option value="">-- Selecciona --</option>
              {empleados.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
            </select>
          </div>

          {/* PASO 3: SERVICIO */}
          <div className="mb-3">
            <label className="form-label fw-bold small text-muted">3. SERVICIO</label>
            <select className="form-select" value={selectedServicio} onChange={e => setSelectedServicio(e.target.value)} disabled={!selectedEmpleado} required>
              <option value="">-- Selecciona --</option>
              {servicios.map(s => <option key={s.id} value={s.id}>{s.nombre} - ${s.precio.toLocaleString("es-CL")}</option>)}
            </select>
          </div>

          {/* PASO 4: SOLO FECHA */}
          <div className="mb-3">
             <label className="form-label fw-bold small text-muted">4. FECHA DE ATENCIÓN</label>
             <input 
                type="date" 
                className="form-control"
                value={selectedDia}
                onChange={(e) => setSelectedDia(e.target.value)}
                disabled={!selectedServicio}
                min={new Date().toISOString().split("T")[0]} 
                required
             />
          </div>

          {/* PASO 5: HORAS DISPONIBLES */}
          {selectedDia && (
              <div className="mb-4 fade-in">
                  <label className="form-label fw-bold small text-muted">5. HORARIOS DISPONIBLES</label>
                  {!loading && horasDisponibles.length === 0 ? (
                      <div className="alert alert-warning small py-2">Sin disponibilidad para este día.</div>
                  ) : (
                      <div className="d-flex flex-wrap gap-2 mt-2">
                          {horasDisponibles.map(hora => (
                              <button type="button" key={hora} className={`btn btn-sm px-3 ${selectedHora === hora ? 'btn-primary' : 'btn-outline-secondary'}`} onClick={() => setSelectedHora(hora)}>
                                {hora}
                              </button>
                          ))}
                      </div>
                  )}
              </div>
          )}

          <div className="d-grid mt-4">
            <button type="submit" className="btn btn-dark btn-lg fw-bold" disabled={loading || !selectedHora}>
              {loading ? "PROCESANDO..." : "CONFIRMAR RESERVA"}
            </button>
          </div>
          
        </form>
      </div>
    </div>
  );
}