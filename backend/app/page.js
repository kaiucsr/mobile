export default function HomePage() {
  return (
    <main style={{ maxWidth: "680px", margin: "0 auto" }}>
      <h1 style={{ color: "#FF6B35" }}>ComeAí — Backend API</h1>
      <p>Servidor Next.js ativo para as APIs de Pedidos e Rastreamento.</p>
      <h2>Endpoints disponíveis</h2>
      <ul>
        <li><code>POST /api/pedidos</code> — Cadastrar novo pedido</li>
        <li><code>GET /api/pedidos</code> — Listar pedidos cadastrados</li>
        <li><code>GET /api/pedidos/[id]</code> — Consultar pedido específico</li>
        <li><code>PATCH /api/pedidos/[id]</code> — Atualizar status ou cancelar pedido</li>
        <li><code>GET /api/rastreamento/[pedidoId]</code> — Consultar rastreamento do pedido</li>
        <li><code>PATCH /api/rastreamento/[pedidoId]</code> — Atualizar etapa e localização</li>
        <li><code>GET / PATCH /api/pedidos/[id]/rastreamento</code> — Alias de rastreamento</li>
      </ul>
    </main>
  );
}
