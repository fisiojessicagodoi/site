import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Assinatura, WHATSAPP_URL, captureWhatsApp, useArea } from '../ui/brand';

const navLinks = [
  { name: 'Fisioterapia Pélvica', path: '/fisioterapia-pelvica' },
  { name: 'Fisioterapia Geriátrica', path: '/fisioterapia-idoso' },
  { name: 'Blog', path: '/blog' },
  { name: 'Sobre', path: '/sobre' },
  { name: 'Contato', path: '/contato' },
];

/** Texto que "rola" para cima ao passar o mouse (duas cópias empilhadas). */
const TextoRola: React.FC<{ children: string }> = ({ children }) => (
  <span className="link-rola">
    <span>{children}</span>
    <span aria-hidden="true">{children}</span>
  </span>
);

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const area = useArea();
  const domiciliar = area === 'domiciliar';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const fundo = domiciliar ? 'tex-veludo-oliva' : 'tex-veludo';

  return (
    <header className={`fixed inset-x-0 z-50 px-3 md:px-5 transition-all duration-500 ${isScrolled ? 'top-2' : 'top-3 md:top-5'}`}>
      <div
        className={`mx-auto max-w-[1320px] rounded-[30px] ring-1 ring-aveia/15 ${fundo} text-aveia transition-shadow duration-500 ${
          isScrolled ? 'shadow-[0_14px_36px_rgba(43,29,24,0.22)]' : 'shadow-[0_8px_24px_rgba(43,29,24,0.12)]'
        }`}
      >
        <div className="flex items-center justify-between gap-4 pl-4 pr-2 md:pl-6 py-2">
          <Link to="/" aria-label="Página inicial" className="shrink-0 min-h-[48px] flex items-center">
            <Assinatura area={area} claro tamanho={38} />
          </Link>

          <nav className="hidden xl:flex items-center gap-7" aria-label="Principal">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-[16px] font-bold whitespace-nowrap transition-colors ${
                    isActive ? 'text-aveia underline decoration-1 underline-offset-[10px]' : 'text-aveia/75 hover:text-aveia'
                  }`
                }
              >
                <TextoRola>{link.name}</TextoRola>
              </NavLink>
            ))}
          </nav>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden xl:inline-flex items-center gap-3 rounded-full bg-aveia text-cafe font-bold pl-6 pr-2 min-h-[48px] hover:bg-papel transition-colors"
            onClick={() => captureWhatsApp('navbar_desktop')}
          >
            <TextoRola>Agendar consulta</TextoRola>
            <span
              className={`w-9 h-9 rounded-full flex items-center justify-center text-aveia ${domiciliar ? 'bg-oliva' : 'bg-vinho'}`}
              aria-hidden="true"
            >
              →
            </span>
          </a>

          <button
            className="xl:hidden w-12 h-12 rounded-full flex items-center justify-center text-aveia hover:bg-aveia/10"
            onClick={() => setIsMenuOpen((v) => !v)}
            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="xl:hidden px-3 pb-4 animate-fadeIn">
            <nav className="flex flex-col border-t border-aveia/15 pt-3" aria-label="Menu">
              <NavLink
                to="/"
                end
                className={({ isActive }) => `px-4 py-3 rounded-2xl text-lg font-bold ${isActive ? 'bg-aveia/10 text-aveia' : 'text-aveia/85'}`}
              >
                Início
              </NavLink>
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-2xl text-lg font-bold ${isActive ? 'bg-aveia/10 text-aveia' : 'text-aveia/85'}`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center justify-center rounded-full bg-aveia text-cafe font-bold min-h-[52px] px-6"
                onClick={() => captureWhatsApp('navbar_mobile')}
              >
                Agendar pelo WhatsApp
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
