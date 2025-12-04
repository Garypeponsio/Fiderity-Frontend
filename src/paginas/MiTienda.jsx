import React, { useEffect, useState } from "react";
import { getMiTienda, guardarMiTienda } from "../services/tiendaService";

export default function MiTienda() {
  const [form, setForm] = useState({
    nombre: "",
    direccion: "",
    descripcion: "",
    imagenUrl: "https://via.placeholder.com/500"
  });
  
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      const tienda = await getMiTienda();
      if (tienda) {
        setForm(tienda);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      await guardarMiTienda(form);
      setMsg("✅ Tienda guardada correctamente. ¡Ya puedes contratar empleados!");
    } catch (error) {
      setMsg("❌ Error al guardar.");
    }
  };

  return (
    <div className="container p-4">
      <h2 className="fw-bold mb-4">🏪 Configuración de Mi Tienda</h2>

      <div className="row">
        {/* VISTA PREVIA (Tarjeta) */}
        <div className="col-md-4 mb-4">
          <h5 className="text-muted mb-3">Vista Previa</h5>
          <div className="card shadow border-0 overflow-hidden">
            <div style={{height: "200px", background: "#eee"}}>
                <img src={form.imagenUrl} alt="Portada" style={{width:"100%", height:"100%", objectFit:"cover"}} />
            </div>
            <div className="card-body">
              <h5 className="fw-bold">{form.nombre || "Nombre de tu Barbería"}</h5>
              <p className="text-muted small"><i className="bi bi-geo-alt-fill text-danger"></i> {form.direccion || "Dirección"}</p>
              <p className="small">{form.descripcion || "Descripción breve del negocio..."}</p>
            </div>
          </div>
        </div>

        {/* FORMULARIO */}
        <div className="col-md-8">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              {msg && <div className={`alert ${msg.includes("Error") ? "alert-danger" : "alert-success"}`}>{msg}</div>}
              
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-bold">Nombre del Negocio</label>
                  <input type="text" className="form-control" required 
                    value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold">Dirección</label>
                  <input type="text" className="form-control" required 
                    value={form.direccion} onChange={e => setForm({...form, direccion: e.target.value})} />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold">Descripción</label>
                  <textarea className="form-control" rows="3" 
                    value={form.descripcion} onChange={e => setForm({...form, descripcion: e.target.value})} />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold">URL de Imagen (Portada)</label>
                  <input type="text" className="form-control" placeholder="https://..."
                    value={form.imagenUrl} onChange={e => setForm({...form, imagenUrl: e.target.value})} />
                  <div className="form-text">Pega un link de imagen de Unsplash o Google.</div>
                </div>

                <div className="d-grid">
                  <button type="submit" className="btn btn-dark btn-lg">
                    💾 Guardar y Vincular
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}