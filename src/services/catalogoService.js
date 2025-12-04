import { getAuthHeader } from "./authServiceApi";

const API_URL = "http://localhost:8080/api/productos";

// 1. PÚBLICO: Obtener productos de una tienda específica (Para que el Cliente los vea en DetalleTienda)
export const getProductosPorTienda = async (tiendaId) => {
  try {
    const response = await fetch(`${API_URL}/tienda/${tiendaId}`);
    if (!response.ok) throw new Error("Error cargando productos");
    return await response.json();
  } catch (error) {
    console.error(error);
    return [];
  }
};

// 2. PRIVADO (ADMIN): Obtener MIS productos (Para que el Admin los gestione)
export const getMisProductos = async () => {
  const response = await fetch(`${API_URL}/mis-productos`, {
    method: "GET",
    headers: { "Content-Type": "application/json", ...getAuthHeader() }
  });
  return await response.json();
};

// 3. PRIVADO (ADMIN): Crear un producto nuevo en mi tienda
export const crearProducto = async (nombre, precio, descripcion, imagenUrl) => {
  const response = await fetch(`${API_URL}/crear`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getAuthHeader() },
    body: JSON.stringify({ 
        nombre, 
        precio: parseInt(precio), 
        descripcion, 
        imagenUrl
    })
  });
  if (!response.ok) throw new Error("Error al crear producto");
  return await response.json();
};

// 4. PRIVADO (ADMIN): Eliminar un producto
export const eliminarProducto = async (id) => {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: { ...getAuthHeader() }
  });
};