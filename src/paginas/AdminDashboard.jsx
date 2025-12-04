import React, { useEffect, useState } from "react";
import { getTodasLasCitas } from "../services/citaService";
import { getCurrentUser } from "../services/authServiceApi";

export default function AdminDashboard() {
  const [citas, setCitas] = useState([]);
  const [user, setUser] = useState({});

  useEffect(() => {
    setUser(getCurrentUser());
    getTodasLasCitas().then(data => setCitas(data));
  }, []);

  return (
    <div className="container p-4">
      <h2 className="fw-bold mb-4">👑 Panel de Administración</h2>
      
      {/* TARJETAS DE RESUMEN */}
      <div className="row mb-4">
        <div className="col-md-4">
          <div className="card bg-primary text-white shadow-sm border-0">
            <div className="card-body">
              <h5>Total Citas</h5>
              <h2 className="fw-bold">{citas.length}</h2>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card bg-success text-white shadow-sm border-0">
            <div className="card-body">
              <h5>Ingresos Estimados</h5>
              <h2 className="fw-bold">$0</h2> {/* Aquí sumaríamos precios a futuro */}
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card bg-warning text-dark shadow-sm border-0">
            <div className="card-body">
              <h5>Pendientes</h5>
              <h2 className="fw-bold">{citas.filter(c => c.estado === 'PENDIENTE').length}</h2>
            </div>
          </div>
        </div>
      </div>

      {/* TABLA GLOBAL DE CITAS */}
      <div className="card shadow-sm border-0">
        <div className="card-header bg-white fw-bold">Historial Global de Citas</div>
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th>Fecha</th>
                <th>Servicio</th>
                <th>Cliente</th>
                <th>Atendido por</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {citas.map((cita) => (
                <tr key={cita.id}>
                  <td>{new Date(cita.fecha).toLocaleString()}</td>
                  <td>{cita.servicio}</td>
                  <td>{cita.usuario?.name}</td>
                  <td className="text-primary fw-bold">{cita.barbero}</td>
                  <td><span className="badge bg-secondary">{cita.estado}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}