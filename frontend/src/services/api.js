const API_URL = process.env.NEXT_PUBLIC_API_URL || "/api";
async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      headers: { "Content-Type": "application/json", ...options.headers },
      ...options,
    });
  } catch {
    throw new Error(
      "Não foi possível conectar à API. Inicie o banco e o backend e tente novamente.",
    );
  }
  if (!response.ok) {
    let message = "Não foi possível concluir a operação.";
    try {
      const body = await response.json();
      message = body.mensagem || body.message || message;
    } catch {}
    throw new Error(message);
  }
  if (response.status === 204) return null;
  return response.json();
}
export const api = {
  produtos: () => request("/produtos"),
  clientes: () => request("/clientes"),
  pedidos: () => request("/pedidos"),
  criarCliente: (data) => request("/clientes", { method: "POST", body: JSON.stringify(data) }),
  atualizarCliente: (id, data) =>
    request(`/clientes/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  excluirCliente: (id) => request(`/clientes/${id}`, { method: "DELETE" }),
  criarProduto: (data) => request("/produtos", { method: "POST", body: JSON.stringify(data) }),
  atualizarProduto: (id, data) =>
    request(`/produtos/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  excluirProduto: (id) => request(`/produtos/${id}`, { method: "DELETE" }),
  criarPedido: (data) => request("/pedidos", { method: "POST", body: JSON.stringify(data) }),
  cancelarPedido: (id) =>
    request(`/pedidos/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status: "CANCELADO" }),
    }),
};
