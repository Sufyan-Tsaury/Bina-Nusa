import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'BINA NUSA — Belajar Interaktif Nusantara',
  description:
    'Platform belajar interaktif Nusantara untuk Teknologi, Sains, Literasi Digital, Matematika, dan Literasi Nusantara.',
  icons: {
    icon: '/icon-notext.webp',
    shortcut: '/icon-notext.webp',
    apple: '/icon-notext.webp',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased">{children}</body>
    </html>
  );
}
