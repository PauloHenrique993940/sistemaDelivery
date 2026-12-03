import "../styles.css";

export const metadata = {
  title: "Raiz — Cozinha artesanal",
  description: "Peça comida artesanal com praticidade.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
