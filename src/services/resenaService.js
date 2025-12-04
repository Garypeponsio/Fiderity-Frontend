import { getAuthHeader } from "./authServiceApi";

const API_URL = "http://localhost:8080/api/resenas";

// Obtener reseñas de una tienda
export const getResenasTienda = async (tiendaId) => {
  try {
    const response = await fetch(`${API_URL}/tienda/${tiendaId}`);
    if (!response.ok) return [];
    return await response.json();
  } catch (error) {
    console.error("Error al cargar reseñas:", error);
    return [];
  }
};

// Crear una nueva reseña
export const crearResena = async (tiendaId, calificacion, comentario) => {
  const response = await fetch(`${API_URL}/crear?tiendaId=${tiendaId}`, {
    method: "POST",
    headers: { 
      "Content-Type": "application/json", 
      ...getAuthHeader() 
    },
    body: JSON.stringify({ calificacion, comentario })
  });

  if (!response.ok) {
    throw new Error("Error al publicar reseña");
  }
  return await response.json();
};