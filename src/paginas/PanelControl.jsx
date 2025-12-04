import React, { useEffect, useState } from "react";
import { getTodasLasCitas, getAgendaEmpleado } from "../services/citaService";
import { getCurrentUser } from "../services/authServiceApi";

export default function PanelControl() {
  const [citas, setCitas] = useState([]);
  const [user, setUser] = useState({ role: "EMPLEADO" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const u = getCurrentUser();
    if (u) {
        setUser(u);
        cargarDatos(u);
    }
  }, []);

  const cargarDatos = async (usuario) => {
    try {
      let data = [];
      // Lógica de Roles:
      if (usuario.role === "ADMIN") {
        data = await getTodasLasCitas(); // Admin ve todo
      } else {
        data = await getAgendaEmpleado(); // Empleado ve solo lo suyo
      }
      setCitas(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container p-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold text-dark mb-0">
            {user.role === "ADMIN" ? "👑 Panel de Control" : "✂️ Mi Agenda"}
          </h2>
          <p className="text-muted">
            Hola <strong>{user.name}</strong>, estas son tus reservas.
          </p>
        </div>
        <div className="bg-white p-3 rounded shadow-sm text-center">
          <span className="d-block h2 fw-bold text-primary mb-0">{citas.length}</span>
          <small className="text-muted">Citas</small>
        </div>
      </div>

      {loading && <div className="alert alert-info">Cargando agenda...</div>}

      <div className="table-responsive bg-white rounded shadow-sm p-3">
        <table className="table table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>Fecha y Hora</th>
              <th>Servicio</th>
              <th>Cliente</th>
              {user.role === "ADMIN" && <th>Barbero Asignado</th>}
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {citas.map((cita) => (
              <tr key={cita.id}>
                <td className="text-muted">#{cita.id}</td>
                <td>
                  <i className="bi bi-clock me-2 text-primary"></i>
                  {new Date(cita.fecha).toLocaleString()}
                </td>
                <td className="fw-bold">{cita.servicio}</td>
                <td>{cita.usuario?.name || "Cliente"}</td>
                
                {user.role === "ADMIN" && <td>{cita.barbero}</td>}
                
                <td>
                  <span className="badge bg-warning text-dark">{cita.estado}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!loading && citas.length === 0 && (
            <div className="text-center p-5 text-muted">
                <h4>📭 Agenda Libre</h4>
                <p>No hay citas programadas por ahora.</p>
            </div>
        )}
      </div>
    </div>
  );
}