import './globals.css';

export const metadata = {
  title: 'Knowledge Base',
  description: 'Minha base de conhecimento autoral',
  manifest: '/manifest.json',
};

// Configuração correta no Next.js recente
export const viewport = {
  themeColor: '#09090b',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="apple-touch-icon" href="/icon-96.png" />
      </head>
      <body className="bg-[#09090b] text-zinc-100 min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}