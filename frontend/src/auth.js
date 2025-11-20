import api from './api';

export async function getCsrfCookie() {
  return api.get('/sanctum/csrf-cookie'); // call before login/register
}

export async function login(credentials) {
  // credentials: {email, password}
  return api.post('/api/login', credentials);
}

export async function register(payload) {
  return api.post('/api/register', payload);
}

export async function logout() {
  return api.post('/api/logout');
}

export async function fetchUser() {
  return api.get('/api/user');
}