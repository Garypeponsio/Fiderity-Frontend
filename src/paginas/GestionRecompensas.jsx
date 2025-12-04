import React, { useEffect, useState } from "react";
import { crearRecompensa, eliminarRecompensa, getRecompensasTienda } from "../services/recompensaService";
import { getMiTienda } from "../services/tiendaService";

export default function GestionRecompensas() {
  const [recompensas, setRecompensas] = useState([]);
  const [form, setForm] = useState({ nombre: "", descripcion: "", costoPuntos: "", tipo: "PRODUCTO" });
  const [tiendaId, setTiendaId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
        const miTienda = await getMiTienda();
        if(miTienda) {
            setTiendaId(miTienda.id);
            // Reutilizamos el servicio que ya tienes para traer las recompensas por ID de tienda
            const items = await getRecompensasTienda(miTienda.id);
            setRecompensas(items);
        }
    } catch (e) { 
        console.error(e); 
    } finally {
        setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
      e.preventDefault();
      try {
          await crearRecompensa(form);
          alert("✅ Premio agregado al catálogo de canje.");
          setForm({ nombre: "", descripcion: "", costoPuntos: "", tipo: "PRODUCTO" });
          cargarDatos();
      } catch (error) {
          alert("❌ Error: " + error.message);
      }
  };

  const handleDelete = async (id) => {
      if(window.confirm("¿Estás seguro de borrar este premio?")) {
          await eliminarRecompensa(id);
          cargarDatos();
      }
  };

  if (loading) return <div className="p-5 text-center"><div className="spinner-border text-primary"></div></div>;

  return (
    <div className="container p-4">
      <h2 className="fw-bold mb-4">🎁 Gestión de Recompensas</h2>
      <p className="text-muted">Aquí configuras qué premios pueden canjear tus clientes con sus puntos.</p>

      <div className="row">
          {/* FORMULARIO */}
          <div className="col-md-4 mb-4">
              <div className="card shadow-sm border-0">
                  <div className="card-header bg-warning text-dark fw-bold">Nuevo Premio</div>
                  <div className="card-body">
                      <form onSubmit={handleSubmit}>
                          <div className="mb-2">
                              <label className="form-label small fw-bold">Nombre del Premio</label>
                              <input className="form-control" placeholder="Ej: Cera Gratis" value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} required/>
                          </div>
                          <div className="mb-2">
                              <label className="form-label small fw-bold">Costo en Puntos</label>
                              <input type="number" className="form-control" placeholder="Ej: 500" value={form.costoPuntos} onChange={e => setForm({...form, costoPuntos: e.target.value})} required/>
                          </div>
                          <div className="mb-2">
                              <label className="form-label small fw-bold">Tipo de Canje</label>
                              <select className="form-select" value={form.tipo} onChange={e => setForm({...form, tipo: e.target.value})}>
                                  <option value="PRODUCTO">Producto Físico</option>
                                  <option value="SERVICIO">Servicio / Descuento</option>
                              </select>
                          </div>
                          <div className="mb-3">
                              <label className="form-label small fw-bold">Descripción</label>
                              <input className="form-control" placeholder="Detalles..." value={form.descripcion} onChange={e => setForm({...form, descripcion: e.target.value})} />
                          </div>
                          <button className="btn btn-dark w-100 fw-bold">Guardar</button>
                      </form>
                  </div>
              </div>
          </div>

          {/* LISTA ACTUAL */}
          <div className="col-md-8">
              <div className="card shadow-sm border-0">
                  <div className="card-body">
                      <h5 className="fw-bold mb-3">Catálogo Actual ({recompensas.length})</h5>
                      
                      {recompensas.length === 0 && (
                          <div className="alert alert-light text-center border-dashed">
                              Aún no has creado recompensas.
                          </div>
                      )}

                      <div className="list-group list-group-flush">
                          {recompensas.map(r => (
                              <div key={r.id} className="list-group-item d-flex justify-content-between align-items-center py-3">
                                  <div className="d-flex align-items-center gap-3">
                                      <div className={`rounded-circle p-2 ${r.tipo === 'SERVICIO' ? 'bg-info bg-opacity-10 text-info' : 'bg-warning bg-opacity-10 text-warning'}`}>
                                          <i className={`bi ${r.tipo === 'SERVICIO' ? 'bi-scissors' : 'bi-gift'} fs-4`}></i>
                                      </div>
                                      <div>
                                          <div className="fw-bold">{r.nombre}</div>
                                          <div className="small text-muted">{r.costoPuntos} Puntos • {r.descripcion}</div>
                                      </div>
                                  </div>
                                  <button onClick={() => handleDelete(r.id)} className="btn btn-sm btn-outline-danger" title="Eliminar">
                                      <i className="bi bi-trash"></i>
                                  </button>
                              </div>
                          ))}
                      </div>
                  </div>
              </div>
          </div>
      </div>
    </div>
  );
}