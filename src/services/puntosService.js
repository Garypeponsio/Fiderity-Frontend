import { getAuthHeader } from "./authServiceApi";

const API_URL = "http://localhost:8080/api/billeteras"; 

// Obtener todas las billeteras del usuario logueado
export const getMisPuntos = async () => {
  try {
    const response = await fetch(`${API_URL}/mis-puntos`, {
      method: "GET",
      headers: { "Content-Type": "application/json", ...getAuthHeader() }
    });
    
    // Si no hay contenido o da error, retornamos array vacío para no romper la UI
    if (!response.ok) return [];
    
    return await response.json();
  } catch (error) {
    console.error("Error obteniendo puntos:", error);
    return [];
  }
};