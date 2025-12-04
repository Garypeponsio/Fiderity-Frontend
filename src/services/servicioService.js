import { getAuthHeader } from "./authServiceApi";

const API_URL = "http://localhost:8080/api/servicios";

export const getServiciosPorEmpleado = async (empleadoId) => {
  try {
    const response = await fetch(`${API_URL}/empleado/${empleadoId}`);
    if (!response.ok) throw new Error("Error cargando servicios");
    return await response.json();
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const getMisServicios = async () => {
  const response = await fetch(`${API_URL}/mis-servicios`, {
    method: "GET",
    headers: { "Content-Type": "application/json", ...getAuthHeader() }
  });
  return await response.json();
};

// ACTUALIZADO: AHORA RECIBE PUNTOS
export const crearServicio = async (nombre, precio, duracion, puntos) => {
  const response = await fetch(`${API_URL}/crear`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getAuthHeader() },
    body: JSON.stringify({ 
        nombre: nombre, 
        precio: parseInt(precio), 
        duracionMin: parseInt(duracion),
        puntosRecompensa: parseInt(puntos) // <--- NUEVO
    })
  });
  if (!response.ok) throw new Error("Error al crear servicio");
  return await response.json();
};

export const eliminarServicio = async (id) => {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: { ...getAuthHeader() }
  });
};