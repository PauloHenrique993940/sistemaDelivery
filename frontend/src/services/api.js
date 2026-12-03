const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';
async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, { headers: { 'Content-Type': 'application/json', ...options.headers }, ...options });
  if (!response.ok) {
    let message = 'Não foi possível concluir a operação.';
    try { const body = await response.json(); message = body.mensagem || body.message || message; } catch {}
    throw new Error(message);
  }
  if (response.status === 204) return null;
  return response.json();
}
export const api = {
  produtos: () => request('/produtos'), clientes: () => request('/clientes'), pedidos: () => request('/pedidos'),
  criarCliente: data => request('/clientes', { method: 'POST', body: JSON.stringify(data) }),
  criarPedido: data => request('/pedidos', { method: 'POST', body: JSON.stringify(data) }),
  cancelarPedido: id => request(`/pedidos/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status: 'CANCELADO' }) }),
};
