import { apiRequest } from "./api";

export function criarPedido(dadosPedido) {
  return apiRequest("/api/pedidos", {
    method: "POST",
    body: JSON.stringify(dadosPedido),
  });
}

export function listarPedidos(filtros = {}) {
  const params = new URLSearchParams();

  if (filtros.status) params.append("status", filtros.status);
  if (filtros.cliente_id) params.append("cliente_id", String(filtros.cliente_id));

  const query = params.toString();
  const caminho = query ? `/api/pedidos?${query}` : "/api/pedidos";

  return apiRequest(caminho, { method: "GET" });
}

export function buscarPedidoPorId(id) {
  return apiRequest(`/api/pedidos/${encodeURIComponent(id)}`, {
    method: "GET",
  });
}

export function atualizarPedido(id, dadosAtualizacao) {
  return apiRequest(`/api/pedidos/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(dadosAtualizacao),
  });
}
