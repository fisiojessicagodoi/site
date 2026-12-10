import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Assinatura, WHATSAPP_URL, captureWhatsApp, useArea } from '../ui/brand';

const atendimentos = [
  { name: 'Fisioterapia Pélvica', detalhe: 'Consultório no Cambuí', path: '/fisioterapia-pelvica', cor: 'text-vinho' },
  { name: 'Fisioterapia Geriátrica (domiciliar)', detalhe: 'Em casa, no Cambuí e em Sousas', path: '/fisioterapia-idoso', cor: 'text-oliva-musgo' },
];

/** Texto que "rola" para cima ao passar o mouse (duas cópias empilhadas). */
const TextoRola: React.FC<{ children: string }> = ({ children }) => (
  <span className="link-rola">
    <span>{children}</span>
    <span aria-hidden="true">{children}</span>
  </span>
);

const estiloLink = 'inline-flex items-center leading-none text-[12.5px] font-bold uppercase tracking-[0.18em] whitespace-nowrap transition-colors';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [submenu, setSubmenu] = useState(false);
  const fechar = useRef<number | undefined>(undefined);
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
    setSubmenu(false);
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
  const emAtendimento = topoEscuro;

  const classeLink = ({ isActive }: { isActive: boolean }) =>
    `${estiloLink} ${isActive ? `${corAtivo} underline decoration-1 underline-offset-[10px]` : corLink}`;

  const abrirSub = () => {
    window.clearTimeout(fechar.current);
    setSubmenu(true);
  };
  const fecharSub = () => {
    fechar.current = window.setTimeout(() => setSubmenu(false), 160);
  };

  return (
    <header className={`fixed inset-x-0 z-50 px-3 md:px-5 transition-all duration-500 ${solido ? 'top-2' : 'top-2 md:top-4'}`}>
      <div
        className={`mx-auto max-w-[1320px] rounded-[26px] ${corTexto} transition-all duration-500 ${
          solido ? 'bg-azul-nevoa/85 backdrop-blur-md shadow-[0_10px_30px_rgba(47,74,94,0.14)] ring-1 ring-azul-sereno/50' : 'bg-transparent'
        }`}
      >
        {/* Computador: assinatura à esquerda, links no centro, agendar à direita */}
        <div className="hidden xl:grid grid-cols-[1fr_auto_1fr] items-center gap-6 pl-6 pr-2 py-2">
          <Link to="/" aria-label="Página inicial" className="min-h-[48px] flex items-center justify-self-start">
            <Assinatura area={area} claro={claro} tamanho={36} />
          </Link>

          <nav className="flex items-center gap-9" aria-label="Principal">
            <NavLink to="/" end className={classeLink}>
              <TextoRola>Início</TextoRola>
            </NavLink>
            <div className="relative flex items-center" onMouseEnter={abrirSub} onMouseLeave={fecharSub}>
              <button
                type="button"
                className={`${estiloLink} inline-flex items-center gap-2 ${
                  emAtendimento ? `${corAtivo} underline decoration-1 underline-offset-[10px]` : corLink
                }`}
                aria-expanded={submenu}
                aria-haspopup="true"
                onClick={() => setSubmenu((v) => !v)}
              >
                <TextoRola>Atendimentos</TextoRola>
                <span className={`text-[10px] transition-transform duration-300 ${submenu ? 'rotate-180' : ''}`} aria-hidden="true">
                  ▾
                </span>
              </button>
              {submenu && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-5">
                  <div className="w-[340px] rounded-[20px] bg-papel text-cafe ring-1 ring-linha shadow-[0_18px_40px_rgba(43,29,24,0.16)] p-2">
                    {atendimentos.map((a) => (
                      <Link
                        key={a.path}
                        to={a.path}
                        className="group flex items-center justify-between gap-4 rounded-[14px] px-4 py-3.5 hover:bg-aveia transition-colors"
                      >
                        <span>
                          <span className={`block font-serif text-[19px] leading-tight ${a.cor}`} style={{ fontWeight: 420 }}>
                            {a.name}
                          </span>
                          <span className="block text-[14px] text-cafe-suave mt-1">{a.detalhe}</span>
                        </span>
                        <span className={`transition-transform group-hover:translate-x-1 ${a.cor}`} aria-hidden="true">
                          →
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <NavLink to="/sobre" className={classeLink}>
              <TextoRola>Sobre</TextoRola>
            </NavLink>
            <NavLink to="/blog" className={classeLink}>
              <TextoRola>Blog</TextoRola>
            </NavLink>
            <NavLink to="/contato" className={classeLink}>
              <TextoRola>Contato</TextoRola>
            </NavLink>
          </nav>

          <div className="flex items-center justify-end">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-3 rounded-full ${estiloLink} pl-6 pr-2 min-h-[46px] ${botao}`}
              onClick={() => captureWhatsApp('navbar_desktop')}
            >
              <TextoRola>Agendar</TextoRola>
              <span
                className={`w-9 h-9 rounded-full flex items-center justify-center tracking-normal ${claro ? 'bg-vinho text-aveia' : 'bg-aveia/15 text-aveia'}`}
                aria-hidden="true"
              >
                →
              </span>
            </a>
          </div>
        </div>

        {/* Celular e tablet */}
        <div className="xl:hidden flex items-center justify-between gap-4 pl-4 pr-2 py-2">
          <Link to="/" aria-label="Página inicial" className="shrink-0 min-h-[48px] flex items-center">
            <Assinatura area={area} claro={claro} tamanho={36} />
          </Link>
          <button
            className={`w-12 h-12 rounded-full flex items-center justify-center ${claro ? 'text-aveia hover:bg-aveia/10' : 'text-vinho hover:bg-cafe/5'}`}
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
              {[
                { name: 'Início', path: '/' },
                { name: 'Fisioterapia Pélvica', path: '/fisioterapia-pelvica' },
                { name: 'Fisioterapia Geriátrica (domiciliar)', path: '/fisioterapia-idoso' },
                { name: 'Sobre', path: '/sobre' },
                { name: 'Blog', path: '/blog' },
                { name: 'Contato', path: '/contato' },
              ].map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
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
                className={`mt-3 inline-flex items-center justify-center rounded-full font-bold min-h-[52px] px-6 ${
                  domiciliar ? 'bg-oliva text-aveia' : 'bg-vinho text-aveia'
                }`}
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
