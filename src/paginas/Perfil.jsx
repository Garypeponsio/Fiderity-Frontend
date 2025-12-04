import React, { useEffect, useState } from "react";
import { getMiPerfil, updateMiPerfil } from "../services/userService";

export default function Perfil() {
  const [user, setUser] = useState({ name: "", email: "", role: "", tienda: null });
  const [form, setForm] = useState({ name: "", password: "", confirmPassword: "" });
  const [msg, setMsg] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      const data = await getMiPerfil();
      setUser(data);
      setForm(prev => ({ ...prev, name: data.name })); // Rellenar nombre actual
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg({ text: "", type: "" });

    // Validar contraseñas
    if (form.password && form.password !== form.confirmPassword) {
      setMsg({ text: "Las contraseñas no coinciden.", type: "danger" });
      return;
    }

    try {
      await updateMiPerfil(form.name, form.password);
      setMsg({ text: "✅ Datos actualizados correctamente.", type: "success" });
      setForm(prev => ({ ...prev, password: "", confirmPassword: "" })); // Limpiar pass
      cargarDatos(); // Refrescar nombre en pantalla
    } catch (error) {
      setMsg({ text: "Error al actualizar.", type: "danger" });
    }
  };

  if (loading) return <div className="p-5 text-center"><div className="spinner-border text-primary"></div></div>;

  return (
    <div className="container p-4">
      <h2 className="fw-bold mb-4">👤 Mi Perfil</h2>

      <div className="row">
        {/* TARJETA DE INFORMACIÓN */}
        <div className="col-md-4 mb-4">
          <div className="card border-0 shadow-sm text-center p-4 h-100">
            <div className="mb-3">
              <div className="bg-light rounded-circle d-inline-flex align-items-center justify-content-center" style={{width: 100, height: 100}}>
                <i className="bi bi-person-circle display-4 text-secondary"></i>
              </div>
            </div>
            <h4 className="fw-bold">{user.name}</h4>
            <p className="text-muted mb-1">{user.email}</p>
            <span className={`badge ${user.role === 'ADMIN' ? 'bg-danger' : user.role === 'EMPLEADO' ? 'bg-warning text-dark' : 'bg-success'}`}>
              {user.role}
            </span>

            {/* Si es empleado, mostramos dónde trabaja */}
            {user.tienda && (
                <div className="mt-4 pt-3 border-top">
                    <small className="text-muted d-block text-uppercase mb-1">Lugar de Trabajo</small>
                    <strong className="text-primary">{user.tienda.nombre}</strong>
                </div>
            )}
          </div>
        </div>

        {/* FORMULARIO DE EDICIÓN */}
        <div className="col-md-8">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white fw-bold py-3">Editar Mis Datos</div>
            <div className="card-body p-4">
              
              {msg.text && <div className={`alert alert-${msg.type}`}>{msg.text}</div>}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-bold small">Nombre Completo</label>
                  <input type="text" className="form-control" required
                    value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold small">Correo Electrónico</label>
                  <input type="email" className="form-control bg-light" value={user.email} disabled readOnly />
                  <div className="form-text">El correo no se puede cambiar por seguridad.</div>
                </div>

                <hr className="my-4"/>
                <h6 className="fw-bold mb-3">Cambiar Contraseña (Opcional)</h6>

                <div className="row">
                    <div className="col-md-6 mb-3">
                        <label className="form-label small">Nueva Contraseña</label>
                        <input type="password" class="form-control" placeholder="******"
                            value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label className="form-label small">Confirmar Contraseña</label>
                        <input type="password" class="form-control" placeholder="******"
                            value={form.confirmPassword} onChange={e => setForm({...form, confirmPassword: e.target.value})} />
                    </div>
                </div>

                <div className="text-end">
                    <button type="submit" className="btn btn-dark px-4">Guardar Cambios</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}