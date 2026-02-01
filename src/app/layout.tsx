import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Nordic Sphere Solution | Innovative Nordic Tech Solutions',
  description: 'Innovative Nordic Tech Solutions',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
