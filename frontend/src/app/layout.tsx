import type { Metadata } from 'next';
import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata: Metadata = {
  title: 'KMT Solutions | Software Consulting & Recruiting',
  description: 'KMT Solutions is a global company specializing in software products and technology. We offer customized software products, recruiting, and IT services.',
  keywords: 'Software Development, IT Staffing, Recruitment, Strategy Consulting, Hybrid Cloud Services, KMT Solutions, kmtechsolutions',
  icons: {
    icon: '/images/kmtlogo.png',
    apple: '/images/kmtlogo.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main style={{ minHeight: 'calc(100vh - 300px)' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
