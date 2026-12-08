const API_BASE = import.meta.env.VITE_API_URL
  ? import.meta.env.VITE_API_URL + '/api'
  : '/api';

async function request(path, options = {}) {
  const res = await fetch(API_BASE + path, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Error del servidor');
  }
  return data;
}

export async function getProducts(search = '', category = '') {
  const params = new URLSearchParams();
  if (search) params.set('search', search);
  if (category && category !== 'Todos') params.set('category', category);
  const q = params.toString();
  return request('/products/' + (q ? '?' + q : ''));
}

export async function createSale({ items, payment_method, received, customer_id, seller }) {
  return request('/sales/create/', {
    method: 'POST',
    body: JSON.stringify({ items, payment_method, received, customer_id: customer_id || null, seller: seller || null }),
  });
}

export async function login(username, pin) {
  return request('/login/', {
    method: 'POST',
    body: JSON.stringify({ role: username, pin }),
  });
}

export async function getDashboard() {
  return request('/dashboard/');
}

export async function getReports() {
  return request('/reports/');
}

export async function getCustomers() {
  return request('/customers/');
}

export async function getSetupStatus() {
  return request('/setup-status/');
}

export async function setup(pins) {
  return request('/setup/', {
    method: 'POST',
    body: JSON.stringify(pins),
  });
}

export async function createProduct(product) {
  return request('/products/', {
    method: 'POST',
    body: JSON.stringify(product),
  });
}

export async function deleteProduct(id) {
  return request('/products/' + id + '/', {
    method: 'DELETE',
  });
}

export async function updateProduct(id, product) {
  return request('/products/' + id + '/', {
    method: 'PUT',
    body: JSON.stringify(product),
  });
}

export async function getAccountMe() {
  return request('/account/me/');
}

export async function accountRegister(data) {
  return request('/account/register/', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function accountLogin(email, password) {
  return request('/account/login/', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export async function accountLogout() {
  return request('/account/logout/', {
    method: 'POST',
  });
}

export async function getSales(){
  return request('/sales/');
}

export async function getCajaHoy() {
  return request('/caja/hoy/');
}

export async function setFondo(fondo_inicial) {
  return request('/caja/fondo/', {
    method: 'POST',
    body: JSON.stringify({ fondo_inicial }),
  });
}

export async function hacerCorte(contado) {
  return request('/caja/corte/', {
    method: 'POST',
    body: JSON.stringify({ contado }),
  });
}

export async function createCustomer(customer) {
  return request('/customers/', {
    method: 'POST',
    body: JSON.stringify(customer),
  });
}

export async function cobrarFiado(customerId, data) {
  return request('/customers/' + customerId + '/cobrar/', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function restockProduct(id, quantity) {
  return request('/products/' + id + '/restock/', {
    method: 'POST',
    body: JSON.stringify({ quantity }),
  });
}

export async function getCustomerSales(customerId) {
  return request('/customers/' + customerId + '/sales/');
}