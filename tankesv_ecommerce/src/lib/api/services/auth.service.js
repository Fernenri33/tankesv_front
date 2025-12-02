// src/lib/api/services/auth.service.js
import { post } from '$lib/api/fetcher';

/**
 * Mapea la respuesta de /login al shape que usará el front
 */
function mapAuthResponse(json) {
  if (!json) {
    return {
      success: false,
      message: 'Respuesta vacía del servidor',
      auth: null
    };
  }

  if (!json.success) {
    return {
      success: false,
      message: json.message ?? 'Error al iniciar sesión',
      errors: json.errors ?? null,
      auth: null
    };
  }

  const content = json.content ?? {};

  const auth = {
    token: content.token ?? null,
    token_type: content.token_type ?? 'Bearer',
    expires_in: Number(content.expires_in ?? 0),
    rol: content.rol ?? null
  };

  return {
    success: true,
    message: json.message ?? 'Login exitoso',
    auth
  };
}

/**
 * Login contra POST /login
 * @param {{ email: string, password: string }} payload
 * @returns {Promise<{ success: boolean, message: string, auth: { rol:string, token: string|null, token_type: string, expires_in: number } | null, errors?: any }>}
 */
export async function login(payload) {
  const json = await post('/login', {
    email: payload.email,
    password: payload.password
  });

  const mapped = mapAuthResponse(json);

  // Si deseas que el servicio lance error cuando no sea success
  if (!mapped.success) {
    throw {
      message: mapped.message,
      errors: mapped.errors ?? null
    };
  }
  console.log(mapped);
  return mapped;
}

/**
 * Registro contra POST /register
 * @param {{ name: string, last_name: string, email: string, password: string, password_confirmation: string }} payload
 * @returns {Promise<{ success: boolean, message: string, auth: { rol:string, token: string|null, token_type: string, expires_in: number } | null, errors?: any }>}
 */
export async function register(payload) {
  const json = await post('/register', {
    name: payload.name,
    last_name: payload.last_name,
    email: payload.email,
    password: payload.password,
    password_confirmation: payload.password_confirmation
  });

  const mapped = mapAuthResponse(json);

  if (!mapped.success) {
    // lanzamos error para que la vista lo maneje
    throw {
      message: mapped.message,
      errors: mapped.errors ?? null
    };
  }

  return mapped;
}
