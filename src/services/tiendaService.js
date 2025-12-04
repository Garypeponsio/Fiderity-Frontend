import { getAuthHeader } from "./authServiceApi";

const API_URL = "http://localhost:8080/api/tiendas";

// 1. PÚBLICO: Obtener todas las tiendas (Para el Cliente)
export const getTiendas = async () => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error("Error al cargar tiendas");
    }
    return await response.json();
  } catch (error) {
    console.error(error);
    return []; // Si falla, devuelve lista vacía para no romper la UI
  }
};

// 2. PÚBLICO: Obtener una tienda por ID (Para ver el detalle y productos)
export const getTiendaById = async (id) => {
  try {
    const response = await fetch(`${API_URL}/${id}`);
    if (!response.ok) {
      throw new Error("Tienda no encontrada");
    }
    return await response.json();
  } catch (error) {
    console.error(error);
    return null;
  }
};

// 3. PRIVADO (ADMIN): Obtener datos de MI propia tienda
export const getMiTienda = async () => {
  const response = await fetch(`${API_URL}/mi-tienda`, {
    method: "GET",
    headers: { 
      "Content-Type": "application/json", 
      ...getAuthHeader() // Enviamos el Token del Admin
    }
  });

  // Si el backend devuelve 204 (No Content), significa que el admin existe pero no tiene tienda
  if (response.status === 204) return null; 

  if (!response.ok) throw new Error("Error al obtener mi tienda");
  
  return await response.json();
};

// 4. PRIVADO (ADMIN): Crear o Guardar cambios en MI tienda
export const guardarMiTienda = async (datosTienda) => {
  const response = await fetch(`${API_URL}/mi-tienda`, {
    method: "POST",
    headers: { 
      "Content-Type": "application/json", 
      ...getAuthHeader() 
    },
    body: JSON.stringify(datosTienda)
  });

  if (!response.ok) {
    throw new Error("Error al guardar la tienda");
  }
  return await response.json();
};