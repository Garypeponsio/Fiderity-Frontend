import React, { useEffect, useState } from "react";
import { getMisEmpleados, crearEmpleado } from "../services/userService";

export default function GestionEmpleados() {
  const [empleados, setEmpleados] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  useEffect(() => {
    cargarEmpleados();
  }, []);

  const cargarEmpleados = async () => {
    try {
      const data = await getMisEmpleados();
      setEmpleados(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await crearEmpleado(form.name, form.email, form.password);
      setMessage("✅ Empleado creado correctamente");
      setForm({ name: "", email: "", password: "" }); // Limpiar form
      cargarEmpleados(); // Recargar lista
    } catch (error) {
      setMessage("❌ Error: " + error.message);
    }
  };

  return (
    <div className="container p-4">
      <h2 className="fw-bold mb-4">👥 Gestión de Personal</h2>

      <div className="row">
        {/* FORMULARIO DE CREACIÓN */}
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-primary text-white fw-bold">Nuevo Empleado</div>
            <div className="card-body">
              {message && <div className="alert alert-info small">{message}</div>}
              
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label small fw-bold">Nombre Completo</label>
                  <input type="text" className="form-control" required 
                    value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                </div>
                <div className="mb-3">
                  <label className="form-label small fw-bold">Email Corporativo</label>
                  <input type="email" className="form-control" required 
                    value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
                </div>
                <div className="mb-3">
                  <label className="form-label small fw-bold">Contraseña Inicial</label>
                  <input type="password" className="form-control" required 
                    value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
                </div>
                <button className="btn btn-dark w-100">Contratar</button>
              </form>
            </div>
          </div>
        </div>

        {/* LISTA DE EMPLEADOS */}
        <div className="col-md-8">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-white fw-bold">Equipo Actual</div>
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Nombre</th>
                    <th>Email</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {empleados.length === 0 && (
                    <tr><td colSpan="4" className="text-center p-3 text-muted">No tienes empleados registrados.</td></tr>
                  )}
                  {empleados.map(emp => (
                    <tr key={emp.id}>
                      <td className="fw-bold">
                        <div className="d-flex align-items-center">
                          <div className="bg-light rounded-circle me-2 d-flex justify-content-center align-items-center" style={{width:32, height:32}}>
                            <i className="bi bi-person text-secondary"></i>
                          </div>
                          {emp.name}
                        </div>
                      </td>
                      <td>{emp.email}</td>
                      <td><span className="badge bg-success">Activo</span></td>
                      <td>
                        <button className="btn btn-sm btn-outline-danger"><i className="bi bi-trash"></i></button>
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