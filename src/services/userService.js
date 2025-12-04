import { getAuthHeader } from "./authServiceApi";

const API_URL = "http://localhost:8080/api/users";

// PÚBLICO
export const getEmpleadosPorTienda = async (tiendaId) => {
  try {
    const response = await fetch(`${API_URL}/empleados/tienda/${tiendaId}`);
    if (!response.ok) throw new Error("Error cargando empleados");
    return await response.json();
  } catch (error) {
    console.error(error);
    return [];
  }
};

// ADMIN
export const getMisEmpleados = async () => {
  const response = await fetch(`${API_URL}/mis-empleados`, {
    method: "GET",
    headers: { "Content-Type": "application/json", ...getAuthHeader() }
  });
  return await response.json();
};

export const crearEmpleado = async (nombre, email, password) => {
  const response = await fetch(`${API_URL}/crear-empleado`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getAuthHeader() },
    body: JSON.stringify({ name: nombre, email, password })
  });

  if (!response.ok) {
    const msg = await response.text();
    throw new Error(msg);
  }
  return await response.text();
};

// --- NUEVO: PERFIL ---

// Ver mi perfil
export const getMiPerfil = async () => {
  const response = await fetch(`${API_URL}/mi-perfil`, {
    method: "GET",
    headers: { ...getAuthHeader() }
  });
  return await response.json();
};

// Actualizar perfil
export const updateMiPerfil = async (name, password) => {
  const response = await fetch(`${API_URL}/mi-perfil`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...getAuthHeader() },
    body: JSON.stringify({ name, password })
  });
  
  if (!response.ok) throw new Error("Error al actualizar perfil");
  return await response.text();
};