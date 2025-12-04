import { getAuthHeader } from "./authServiceApi";

const API_URL = "http://localhost:8080/api/recompensas";

// --- FUNCIONES PARA EL ADMIN ---

// Crear una nueva recompensa
export const crearRecompensa = async (recompensaData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getAuthHeader() },
    body: JSON.stringify(recompensaData),
  });
  if (!response.ok) throw new Error("Error creando recompensa");
  return await response.json();
};

// Eliminar recompensa
export const eliminarRecompensa = async (id) => {
    await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: { ...getAuthHeader() }
    });
};

// --- FUNCIONES PARA EL CLIENTE ---

// Ver catálogo de una tienda específica
export const getRecompensasTienda = async (tiendaId) => {
  try {
    const response = await fetch(`${API_URL}/tienda/${tiendaId}`, {
       headers: { ...getAuthHeader() }
    });
    if (!response.ok) return [];
    return await response.json();
  } catch (error) {
    console.error("Error cargando recompensas:", error);
    return [];
  }
};

// Canjear un premio
export const canjearRecompensa = async (id) => {
  const response = await fetch(`${API_URL}/${id}/canjear`, {
    method: "POST",
    headers: { ...getAuthHeader() }
  });
  
  if (!response.ok) {
      const msg = await response.text();
      throw new Error(msg || "Error al canjear");
  }
  return await response.text();
};