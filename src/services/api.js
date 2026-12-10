
// src/services/api.js
// Servicio para comunicarse con el backend.
// Guarda el token de la sesión y lo agrega a cada pedido en el header Authorization.

let token = "";

// Se llama al iniciar sesión (con el token) y al cerrarla (con "").
export function setToken(nuevoToken) {
  token = nuevoToken || "";
}

// Igual que fetch(), pero con el token de la sesión incluido.
export function apiFetch(url, options = {}) {
  const headers = { ...(options.headers || {}) };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return fetch(url, { ...options, headers });
}
