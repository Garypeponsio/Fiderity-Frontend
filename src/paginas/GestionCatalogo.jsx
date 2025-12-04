import React, { useEffect, useState } from "react";
// Importamos las funciones que acabamos de arreglar en el servicio
import { getMisProductos, crearProducto, eliminarProducto } from "../services/catalogoService";

export default function GestionCatalogo() {
  const [productos, setProductos] = useState([]);
  const [form, setForm] = useState({ nombre: "", precio: "", descripcion: "", imagenUrl: "" });
  const [msg, setMsg] = useState("");

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      const data = await getMisProductos();
      setProductos(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      await crearProducto(form.nombre, form.precio, form.descripcion, form.imagenUrl);
      setMsg("✅ Producto agregado correctamente a tu tienda");
      setForm({ nombre: "", precio: "", descripcion: "", imagenUrl: "" }); // Limpiar formulario
      cargarDatos(); // Recargar la lista para ver el nuevo
    } catch (error) {
      setMsg("❌ Error. Asegúrate de haber creado tu tienda primero en 'Datos Tienda'.");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Seguro que quieres eliminar este producto?")) {
      await eliminarProducto(id);
      cargarDatos();
    }
  };

  return (
    <div className="container p-4">
      <h2 className="fw-bold mb-4">📦 Gestión de Mi Catálogo</h2>
      <p className="text-muted">Agrega los productos físicos que vendes en tu local (Ceras, Shampoos, etc).</p>

      <div className="row">
        {/* COLUMNA IZQUIERDA: FORMULARIO */}
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-dark text-white fw-bold">Nuevo Producto</div>
            <div className="card-body">
              {msg && <div className={`alert small ${msg.includes("Error") ? "alert-danger" : "alert-success"}`}>{msg}</div>}
              
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label small fw-bold">Nombre del Producto</label>
                  <input type="text" className="form-control" placeholder="Ej: Cera Mate" required 
                    value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} />
                </div>
                <div className="mb-3">
                  <label className="form-label small fw-bold">Precio ($)</label>
                  <input type="number" className="form-control" placeholder="5000" required 
                    value={form.precio} onChange={e => setForm({...form, precio: e.target.value})} />
                </div>
                <div className="mb-3">
                  <label className="form-label small fw-bold">Descripción</label>
                  <textarea className="form-control" rows="2" placeholder="Detalles del producto..." required 
                    value={form.descripcion} onChange={e => setForm({...form, descripcion: e.target.value})} />
                </div>
                <div className="mb-3">
                  <label className="form-label small fw-bold">Imagen (URL)</label>
                  <input type="text" className="form-control" placeholder="https://..." 
                    value={form.imagenUrl} onChange={e => setForm({...form, imagenUrl: e.target.value})} />
                </div>
                <button className="btn btn-primary w-100">Agregar al Catálogo</button>
              </form>
            </div>
          </div>
        </div>

        {/* COLUMNA DERECHA: LISTA DE PRODUCTOS */}
        <div className="col-md-8">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-white fw-bold">Inventario de la Tienda</div>
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th style={{width: "60px"}}>Img</th>
                    <th>Producto</th>
                    <th>Precio</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {productos.length === 0 && (
                    <tr><td colSpan="4" className="text-center p-4 text-muted">Aún no hay productos en venta.</td></tr>
                  )}
                  {productos.map(p => (
                    <tr key={p.id}>
                      <td>
                        <img src={p.imagenUrl || "https://via.placeholder.com/50"} alt="" 
                             style={{width:"40px", height:"40px", objectFit:"cover", borderRadius:"5px"}} />
                      </td>
                      <td>
                        <div className="fw-bold">{p.nombre}</div>
                        <small className="text-muted">{p.descripcion}</small>
                      </td>
                      <td className="text-success fw-bold">${p.precio.toLocaleString("es-CL")}</td>
                      <td>
                        <button onClick={() => handleDelete(p.id)} className="btn btn-sm btn-outline-danger" title="Eliminar">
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