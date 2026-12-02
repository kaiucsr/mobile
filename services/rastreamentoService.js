import { apiRequest } from "./api";

export function buscarRastreamento(pedidoId) {
  return apiRequest(`/api/rastreamento/${encodeURIComponent(pedidoId)}`, {
    method: "GET",
  });
}

export function atualizarRastreamento(pedidoId, dadosAtualizacao) {
  return apiRequest(`/api/rastreamento/${encodeURIComponent(pedidoId)}`, {
    method: "PATCH",
    body: JSON.stringify(dadosAtualizacao),
  });
}
