const CART_KEY = "fiderity_cart_v1";

// 1. Obtener carrito (si no existe, devuelve array vacío)
export const getCart = () => {
  const storedCart = localStorage.getItem(CART_KEY);
  return storedCart ? JSON.parse(storedCart) : [];
};

// 2. Agregar producto
export const addToCart = (product) => {
  const cart = getCart();
  // Verificar si ya existe para no repetirlo (opcional)
  const existingItem = cart.find((item) => item.id === product.id);
  
  if (!existingItem) {
    cart.push({ ...product, cantidad: 1 });
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    return true; // Se agregó
  }
  return false; // Ya estaba
};

// 3. Eliminar producto
export const removeFromCart = (productId) => {
  let cart = getCart();
  cart = cart.filter((item) => item.id !== productId);
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  return cart;
};

// 4. Calcular total
export const getTotalPrice = () => {
  const cart = getCart();
  return cart.reduce((total, item) => total + item.precio, 0);
};

// 5. Vaciar carrito (al pagar)
export const clearCart = () => {
  localStorage.removeItem(CART_KEY);
};