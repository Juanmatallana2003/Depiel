import type {Metadata} from 'next';
import { Playfair_Display, Montserrat } from 'next/font/google';
import './globals.css'; // Global styles

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
});

export const metadata: Metadata = {
  title: 'Depiel Depilación Láser | Armenia, Quindío',
  description: 'Resultados desde la primera sesión. Tecnología de vanguardia en el corazón de Armenia. By Sammy Quiceno.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="es" className={`${playfair.variable} ${montserrat.variable} scroll-smooth`}>
      <body className="font-sans bg-white text-[#1A1A1A] antialiased" suppressHydrationWarning>{children}</body>
    </html>
  );
}
