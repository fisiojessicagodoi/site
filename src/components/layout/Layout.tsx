import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppButton from '../ui/WhatsAppButton';
import { useRevelar } from '../ui/brand';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useRevelar(pathname);
  const semRecuo = pathname === '/' || pathname.startsWith('/fisioterapia-pelvica') || pathname.startsWith('/fisioterapia-idoso');

  return (
    <div className="flex flex-col min-h-screen tex-linho">
      <Navbar />
      <main className={`flex-grow ${semRecuo ? '' : 'pt-[96px] md:pt-[112px]'}`}>{children}</main>
      <WhatsAppButton />
      <Footer />
    </div>
  );
};

export default Layout;
