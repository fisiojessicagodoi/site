import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Assinatura, WHATSAPP_URL, captureWhatsApp, classeBotao, useArea } from '../ui/brand';

const navLinks = [
  { name: 'Início', path: '/' },
  { name: 'Fisioterapia Pélvica', path: '/fisioterapia-pelvica' },
  { name: 'Fisioterapia Domiciliar', path: '/fisioterapia-idoso' },
  { name: 'Blog', path: '/blog' },
  { name: 'Sobre', path: '/sobre' },
  { name: 'Contato', path: '/contato' },
];

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const area = useArea();
  const domiciliar = area === 'domiciliar';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const corAtiva = domiciliar ? 'text-oliva-musgo decoration-oliva' : 'text-vinho decoration-vinho';
  const corHover = domiciliar ? 'hover:text-oliva-musgo' : 'hover:text-vinho';

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 tex-linho transition-all duration-300 ${
        isScrolled ? 'py-2 border-b border-linha shadow-[0_6px_18px_rgba(43,29,24,0.06)]' : 'py-4'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" aria-label="Página inicial" className="shrink-0 min-h-[44px] flex items-center">
            <Assinatura area={area} tamanho={isScrolled ? 38 : 44} />
          </Link>

          <nav className="hidden xl:flex items-center gap-6" aria-label="Principal">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `text-[16px] font-bold whitespace-nowrap transition-colors underline-offset-[10px] decoration-2 ${
                    isActive ? `${corAtiva} underline` : `text-cafe-suave ${corHover}`
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          <div className="hidden xl:block shrink-0">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={classeBotao(domiciliar ? 'oliva' : 'vinho')}
              onClick={() => captureWhatsApp('navbar_desktop')}
            >
              Agendar pelo WhatsApp
            </a>
          </div>

          <button
            className={`xl:hidden w-12 h-12 rounded-full flex items-center justify-center ${
              domiciliar ? 'text-oliva-musgo' : 'text-vinho'
            } hover:bg-papel`}
            onClick={() => setIsMenuOpen((v) => !v)}
            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="xl:hidden mt-3 mb-2 rounded-card bg-papel border border-linha shadow-[0_8px_22px_rgba(43,29,24,0.12)] animate-fadeIn">
            <nav className="flex flex-col p-3" aria-label="Menu">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-2xl text-lg font-bold ${
                      isActive ? (domiciliar ? 'bg-oliva-clara text-oliva-musgo' : 'bg-vinho-rose text-vinho-noite') : 'text-cafe'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${classeBotao(domiciliar ? 'oliva' : 'vinho')} mt-3`}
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
