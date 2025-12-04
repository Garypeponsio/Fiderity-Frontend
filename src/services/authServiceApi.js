const API_URL = "http://localhost:8080/api/auth"; 

// 1. LOGIN
export const login = async (email, password) => {
  try {
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) throw new Error("Credenciales inválidas");

    const data = await response.json();
    if (data.token) {
      localStorage.setItem("user_token", JSON.stringify(data));
    }
    return data;
  } catch (error) {
    console.error("Error en login:", error);
    throw error;
  }
};

// 2. REGISTRO (Actualizado para recibir 'role')
export const register = async (username, email, password, role) => {
  try {
    const response = await fetch(`${API_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
          name: username, 
          email: email, 
          password: password, 
          role: role // Enviamos ADMIN o CLIENTE
      }),
    });

    if (!response.ok) {
      const errorText = await response.text(); 
      throw new Error(errorText || "Error al registrar usuario");
    }

    return await response.text();
  } catch (error) {
    console.error("Error en registro:", error);
    throw error;
  }
};

// 3. LOGOUT & UTILS
export const logout = () => {
  localStorage.removeItem("user_token");
};

export const getCurrentUser = () => {
  const tokenStr = localStorage.getItem("user_token");
  if (tokenStr) return JSON.parse(tokenStr);
  return null;
};

export const getAuthHeader = () => {
  const user = getCurrentUser();
  if (user && user.token) {
    return { Authorization: 'Bearer ' + user.token };
  } else {
    return {};
  }
};