import { Space_Grotesk, Instrument_Serif, Anton } from 'next/font/google';
import './globals.css';
import SmoothScroll from '@/components/providers/SmoothScroll';
import Nav from '@/components/layout/Nav';
import Footer from '@/components/layout/Footer';
import CursorLens from '@/components/ui/CursorLens';
import { profile } from '@/data/site';

const grotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-grotesk', display: 'swap', weight: ['300', '400', '500', '600', '700'] });
// Condensed poster face, used only for the giant hero words.
const poster = Anton({ subsets: ['latin'], variable: '--font-poster', display: 'swap', weight: '400' });
const serif = Instrument_Serif({ subsets: ['latin'], variable: '--font-serif-ed', display: 'swap', weight: '400', style: ['normal', 'italic'] });

export const metadata = {
  metadataBase: new URL('https://miyenseigha.com'), // TODO: set the production domain
  title: { default: `${profile.brand} — ${profile.name}`, template: `%s — ${profile.brand}` },
  description: 'Founder, product designer, software engineer and tech educator. Designing, engineering and building what’s next.',
  openGraph: {
    title: `${profile.brand} — ${profile.name}`,
    description: 'Designing. Engineering. Building what’s next.',
    images: ['/assets/personal/portrait-studio.webp'],
  },
};

export const viewport = { themeColor: '#050506', colorScheme: 'dark' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${grotesk.variable} ${serif.variable} ${poster.variable}`}>
      <head>
        <noscript>
          <style>{`[data-loader]{display:none!important}[data-hide]{visibility:visible!important}`}</style>
        </noscript>
      </head>
      <body>
        <SmoothScroll>
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </SmoothScroll>
        <CursorLens />
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
