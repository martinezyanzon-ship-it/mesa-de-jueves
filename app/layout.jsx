import './globals.css';

export const metadata = {
  title: 'Mesa de Jueves · Crítica gastronómica de San Juan',
  description:
    'Crítica de restaurantes de San Juan, Argentina. Cada jueves, dos paladares emiten su veredicto.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es-AR">
      <body>{children}</body>
    </html>
  );
}
