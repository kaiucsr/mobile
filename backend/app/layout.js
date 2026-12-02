export const metadata = {
  title: "ComeAí Backend API",
  description: "APIs de Pedidos e Rastreamento do projeto ComeAí",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body style={{ fontFamily: "sans-serif", padding: "24px", backgroundColor: "#FFF8F1", color: "#1B1C1C" }}>
        {children}
      </body>
    </html>
  );
}
