import { getAuthHeader } from "./authServiceApi";

const API_URL = "http://localhost:8080/api/bloques";

// EMPLEADO: Obtener MIS bloques de un día específico
export const getMisBloques = async (fecha) => {
  try {
    const response = await fetch(`${API_URL}/mis-bloques?fecha=${fecha}`, {
      method: "GET",
      headers: { ...getAuthHeader() }
    });
    return await response.json();
  } catch (error) {
    console.error("Error al cargar bloques:", error);
    return [];
  }
};

// EMPLEADO: Crear un bloque nuevo
export const crearBloque = async (fecha, hora) => {
  const response = await fetch(`${API_URL}/crear`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getAuthHeader() },
    body: JSON.stringify({ fecha, horaInicio: hora })
  });
  
  if(!response.ok) {
      const msg = await response.text();
      throw new Error(msg);
  }
  return await response.json();
};

// EMPLEADO: Eliminar un bloque
export const eliminarBloque = async (id) => {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: { ...getAuthHeader() }
  });
};

// CLIENTE: Ver disponibilidad real (filtrada por reservas)
export const getHorasDisponiblesReales = async (empleadoId, fecha) => {
  const response = await fetch(`${API_URL}/disponibles?empleadoId=${empleadoId}&fecha=${fecha}`, {
    method: "GET",
    // No requiere auth header obligatorio si es público en SecurityConfig
  });
  return await response.json();
};