import { getAuthHeader } from "./authServiceApi";

const API_URL = "http://localhost:8080/api/citas";

// 1. Obtener citas del CLIENTE
export const getMisCitas = async () => {
  const response = await fetch(API_URL, {
    method: "GET",
    headers: { "Content-Type": "application/json", ...getAuthHeader() },
  });
  if (!response.ok) throw new Error("Error al cargar las citas");
  return await response.json();
};

// 2. Obtener TODAS las citas (ADMIN)
export const getTodasLasCitas = async () => {
    const response = await fetch(`${API_URL}/admin/todas`, {
      method: "GET",
      headers: { "Content-Type": "application/json", ...getAuthHeader() },
    });
    if (!response.ok) throw new Error("No autorizado");
    return await response.json();
};

// 3. Obtener agenda del EMPLEADO
export const getAgendaEmpleado = async () => {
  const response = await fetch(`${API_URL}/empleado`, {
    method: "GET",
    headers: { "Content-Type": "application/json", ...getAuthHeader() },
  });
  if (!response.ok) throw new Error("Error cargando agenda");
  return await response.json();
};

// 4. Crear Nueva Cita
export const crearCita = async (servicio, barbero, fecha) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getAuthHeader() },
    body: JSON.stringify({ servicio, barbero, fecha }),
  });

  if (!response.ok) {
    const msg = await response.text();
    throw new Error(msg || "Error al agendar");
  }
  return await response.json();
};

// 5. COMPLETAR CITA (Check Verde)
export const completarCita = async (id) => {
  const response = await fetch(`${API_URL}/${id}/completar`, {
    method: "PUT",
    headers: { ...getAuthHeader() }
  });
  if (!response.ok) throw new Error("Error al completar cita");
  return await response.text();
};

// 6. CANCELAR CITA (Botón Rojo)
export const cancelarCita = async (id) => {
  const response = await fetch(`${API_URL}/${id}/cancelar`, {
    method: "PUT",
    headers: { ...getAuthHeader() }
  });
  if (!response.ok) throw new Error("Error al cancelar cita");
  return await response.text();
};