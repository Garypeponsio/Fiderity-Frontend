const KEY = "fiderity_user";

export function loginDemo(email, name) {
  const user = { email, name };
  localStorage.setItem(KEY, JSON.stringify(user));
  return user;
}

export function logout() {
  localStorage.removeItem(KEY);
}

export function getCurrentUser() {
  const raw = localStorage.getItem(KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export default { loginDemo, logout, getCurrentUser };
