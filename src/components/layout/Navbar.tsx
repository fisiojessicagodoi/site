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

  // Topo escuro (veludo) nessas páginas: no início o menu usa texto claro.
  const topoEscuro = location.pathname.startsWith('/fisioterapia-pelvica') || location.pathname.startsWith('/fisioterapia-idoso');
  const claro = topoEscuro && !isScrolled && !isMenuOpen;
  const corTexto = claro ? 'text-aveia' : 'text-cafe';
  const corLink = claro ? 'text-aveia/80 hover:text-aveia' : 'text-cafe-suave hover:text-cafe';
  const corAtivo = claro ? 'text-aveia' : domiciliar ? 'text-oliva-musgo' : 'text-vinho';
  const botao = claro
    ? 'bg-aveia text-cafe hover:bg-papel'
    : domiciliar
      ? 'bg-oliva text-aveia hover:bg-oliva-musgo'
      : 'bg-vinho text-aveia hover:bg-vinho-noite';
  const solido = isScrolled || isMenuOpen;

  return (
    <header className={`fixed inset-x-0 z-50 px-3 md:px-5 transition-all duration-500 ${solido ? 'top-2' : 'top-2 md:top-4'}`}>
      <div
        className={`mx-auto max-w-[1320px] rounded-[26px] ${corTexto} transition-all duration-500 ${
          solido
            ? 'bg-azul-nevoa/85 backdrop-blur-md shadow-[0_10px_30px_rgba(47,74,94,0.14)] ring-1 ring-azul-sereno/50'
            : 'bg-transparent'
        }`}
      >
        <div className="flex items-center justify-between gap-4 pl-4 pr-2 md:pl-6 py-2">
          <Link to="/" aria-label="Página inicial" className="shrink-0 min-h-[48px] flex items-center">
            <Assinatura area={area} claro={claro} tamanho={38} />
          </Link>

          <nav className="hidden xl:flex items-center gap-7" aria-label="Principal">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-[12.5px] font-bold uppercase tracking-[0.18em] whitespace-nowrap transition-colors ${
                    isActive ? `${corAtivo} underline decoration-1 underline-offset-[10px]` : corLink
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
            className={`hidden xl:inline-flex items-center gap-3 rounded-full font-bold text-[12.5px] uppercase tracking-[0.18em] pl-6 pr-2 min-h-[46px] transition-colors ${botao}`}
            onClick={() => captureWhatsApp('navbar_desktop')}
          >
            <TextoRola>Agendar consulta</TextoRola>
            <span
              className={`w-9 h-9 rounded-full flex items-center justify-center ${claro ? 'bg-vinho text-aveia' : 'bg-aveia/15 text-aveia'}`}
              aria-hidden="true"
            >
              →
            </span>
          </a>

          <button
            className={`xl:hidden w-12 h-12 rounded-full flex items-center justify-center ${claro ? 'text-aveia hover:bg-aveia/10' : 'text-vinho hover:bg-cafe/5'}`}
            onClick={() => setIsMenuOpen((v) => !v)}
            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="xl:hidden px-3 pb-4 animate-fadeIn">
            <nav className="flex flex-col border-t border-azul-sereno/60 pt-3" aria-label="Menu">
              <NavLink
                to="/"
                end
                className={({ isActive }) => `px-4 py-3 rounded-2xl text-lg font-bold ${isActive ? 'bg-papel/70 text-vinho' : 'text-cafe'}`}
              >
                Início
              </NavLink>
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-2xl text-lg font-bold ${isActive ? 'bg-papel/70 text-vinho' : 'text-cafe'}`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-3 inline-flex items-center justify-center rounded-full font-bold min-h-[52px] px-6 ${domiciliar ? 'bg-oliva text-aveia' : 'bg-vinho text-aveia'}`}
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
