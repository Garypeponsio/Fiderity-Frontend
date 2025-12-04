import React, { useEffect, useState } from "react";
import { getMisServicios, crearServicio, eliminarServicio } from "../services/servicioService";

export default function MisServicios() {
  const [servicios, setServicios] = useState([]);
  // Agregamos 'puntos' al estado del formulario
  const [form, setForm] = useState({ nombre: "", precio: "", duracion: "", puntos: "" });
  const [msg, setMsg] = useState("");

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      const data = await getMisServicios();
      setServicios(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      // Enviamos también los puntos
      await crearServicio(form.nombre, form.precio, form.duracion, form.puntos);
      setMsg("✅ Servicio agregado exitosamente");
      setForm({ nombre: "", precio: "", duracion: "", puntos: "" });
      cargarDatos();
    } catch (error) {
      setMsg("❌ Error al guardar");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Seguro que quieres borrar este servicio?")) {
      await eliminarServicio(id);
      cargarDatos();
    }
  };

  return (
    <div className="container p-4">
      <h2 className="fw-bold mb-4">✂️ Mis Servicios y Tarifas</h2>

      <div className="row">
        {/* FORMULARIO */}
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-dark text-white fw-bold">Nuevo Servicio</div>
            <div className="card-body">
              {msg && <div className="alert alert-info small">{msg}</div>}
              
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label small fw-bold">Nombre del Servicio</label>
                  <input type="text" className="form-control" placeholder="Ej: Corte Fade" required 
                    value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} />
                </div>
                
                <div className="row">
                    <div className="col-6 mb-3">
                        <label className="form-label small fw-bold">Precio ($)</label>
                        <input type="number" className="form-control" placeholder="12000" required 
                            value={form.precio} onChange={e => setForm({...form, precio: e.target.value})} />
                    </div>
                    <div className="col-6 mb-3">
                        <label className="form-label small fw-bold">Duración (min)</label>
                        <input type="number" className="form-control" placeholder="45" required 
                            value={form.duracion} onChange={e => setForm({...form, duracion: e.target.value})} />
                    </div>
                </div>

                {/* CAMPO DE PUNTOS */}
                <div className="mb-3">
                  <label className="form-label small fw-bold text-primary">🎁 Puntos Recompensa</label>
                  <input type="number" className="form-control border-primary" placeholder="Ej: 100" required 
                    value={form.puntos} onChange={e => setForm({...form, puntos: e.target.value})} />
                  <div className="form-text">Puntos que gana el cliente al atenderse.</div>
                </div>

                <button className="btn btn-primary w-100">Guardar Servicio</button>
              </form>
            </div>
          </div>
        </div>

        {/* LISTA */}
        <div className="col-md-8">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-white fw-bold">Mi Catálogo Actual</div>
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Servicio</th>
                    <th>Tiempo</th>
                    <th>Puntos</th>
                    <th>Precio</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {servicios.length === 0 && (
                    <tr><td colSpan="5" className="text-center p-3 text-muted">Aún no has creado servicios.</td></tr>
                  )}
                  {servicios.map(s => (
                    <tr key={s.id}>
                      <td className="fw-bold">{s.nombre}</td>
                      <td>{s.duracionMin} min</td>
                      <td><span className="badge bg-warning text-dark">{s.puntosRecompensa} pts</span></td>
                      <td className="text-success fw-bold">${s.precio.toLocaleString("es-CL")}</td>
                      <td>
                        <button onClick={() => handleDelete(s.id)} className="btn btn-sm btn-outline-danger">
                          <i className="bi bi-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}