import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';
import posthog, { isPostHogConfigured } from '../../posthog';

export const WHATSAPP_URL = 'https://wa.link/32p5y9';
export const TELEFONE = '(19) 99622-9571';
export const TELEFONE_LINK = 'tel:+5519996229571';
export const EMAIL = 'fisiojessicagodoi@gmail.com';
export const INSTAGRAM_URL = 'https://www.instagram.com/fisiojessicagodoi/';
export const ENDERECO = 'Rua Doutor Souza Lima, 139 - Cambuí, Campinas/SP';
export const MAPA_URL = 'https://maps.google.com/?q=Rua+Doutor+Souza+Lima,+139+-+Cambu%C3%AD,+Campinas';
export const CREFITO = 'CREFITO-3/368575-F';

/** Área da marca de acordo com a rota: cada área tem sua cor de destaque. */
export type Area = 'marca' | 'pelvica' | 'domiciliar' | 'conteudo';

export const areaDaRota = (pathname: string): Area => {
  if (pathname.startsWith('/fisioterapia-idoso')) return 'domiciliar';
  if (pathname.startsWith('/fisioterapia-pelvica')) return 'pelvica';
  if (pathname.startsWith('/blog')) return 'conteudo';
  return 'marca';
};

export const useArea = (): Area => {
  const { pathname } = useLocation();
  return areaDaRota(pathname);
};

export const nomeDaArea: Record<Area, string> = {
  marca: 'Fisioterapia',
  pelvica: 'Fisioterapia Pélvica',
  domiciliar: 'Fisioterapia Geriátrica',
  conteudo: 'Fisioterapia',
};

export const captureWhatsApp = (placement: string) => {
  if (isPostHogConfigured) {
    posthog.capture('whatsapp_contact_initiated', { placement });
  }
};

export const captureAppointment = (placement: string) => {
  if (isPostHogConfigured) {
    posthog.capture('appointment_cta_clicked', { placement });
  }
};

type Tom = 'vinho' | 'oliva' | 'claro' | 'contorno' | 'contorno-claro' | 'contorno-oliva';

const tons: Record<Tom, string> = {
  vinho: 'bg-vinho text-aveia hover:bg-vinho-noite shadow-[0_8px_22px_rgba(94,31,40,0.18)]',
  oliva: 'bg-oliva text-aveia hover:bg-oliva-musgo shadow-[0_8px_22px_rgba(63,61,34,0.18)]',
  claro: 'bg-aveia text-vinho-noite hover:bg-papel',
  contorno: 'border-2 border-vinho text-vinho hover:bg-vinho hover:text-aveia',
  'contorno-claro': 'border-2 border-aveia/80 text-aveia hover:bg-aveia hover:text-vinho-noite',
  'contorno-oliva': 'border-2 border-oliva text-oliva-musgo hover:bg-oliva hover:text-aveia',
};

export const classeBotao = (tom: Tom = 'vinho', grande = false) =>
  `inline-flex items-center justify-center gap-2 rounded-full font-bold transition-colors duration-200 min-h-[52px] text-center ${
    grande ? 'px-8 py-4 text-lg' : 'px-6 py-3 text-[17px]'
  } ${tons[tom]}`;

type WhatsAppProps = {
  placement: string;
  tom?: Tom;
  grande?: boolean;
  className?: string;
  children?: React.ReactNode;
  evento?: 'whatsapp' | 'agendamento';
};

/** Botão de agendamento pelo WhatsApp (mantém o mesmo link para as conversões do Google Ads). */
export const BotaoWhatsApp: React.FC<WhatsAppProps> = ({
  placement,
  tom = 'vinho',
  grande = false,
  className = '',
  children = 'Agendar pelo WhatsApp',
  evento = 'agendamento',
}) => (
  <a
    href={WHATSAPP_URL}
    target="_blank"
    rel="noopener noreferrer"
    className={`${classeBotao(tom, grande)} ${className}`}
    onClick={() => (evento === 'agendamento' ? captureAppointment(placement) : captureWhatsApp(placement))}
  >
    {children}
  </a>
);

/** Rótulo curto em caixa alta, espaçado. */
export const Rotulo: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <p className={`rotulo rotulo-colchete ${className}`}>{children}</p>
);

/** Foto com o topo em arco, ecoando o portal do símbolo. */
export const FotoArco: React.FC<{
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  moldura?: string;
  loading?: 'eager' | 'lazy';
}> = ({ src, alt, className = '', imgClassName = '', moldura = 'bg-vinho-rose', loading = 'lazy' }) => (
  <div className={`relative ${className}`}>
    <div className={`absolute -inset-3 arco ${moldura}`} aria-hidden="true" />
    <img src={src} alt={alt} loading={loading} className={`relative arco w-full h-full object-cover ${imgClassName}`} />
  </div>
);

/** Transição curva entre seções (em vez de uma borda reta). `cor` é a cor da seção de baixo. */
export const Curva: React.FC<{ cor: string; className?: string; invertida?: boolean }> = ({
  cor,
  className = '',
  invertida = false,
}) => (
  <div className={`w-full overflow-hidden leading-[0] ${className}`} aria-hidden="true">
    <svg
      viewBox="0 0 1440 64"
      preserveAspectRatio="none"
      className={`block w-full h-10 md:h-16 ${invertida ? 'rotate-180' : ''}`}
    >
      <path d="M0 64 C320 8 520 0 720 0 C920 0 1120 8 1440 64 Z" className={cor} />
    </svg>
  </div>
);

/** Assinatura: símbolo + nome + área. */
export const Assinatura: React.FC<{
  area?: Area;
  claro?: boolean;
  tamanho?: number;
  className?: string;
}> = ({ area = 'marca', claro = false, tamanho = 44, className = '' }) => {
  const corSimbolo = claro ? 'text-aveia' : area === 'domiciliar' ? 'text-oliva' : 'text-vinho';
  const corNome = claro ? 'text-aveia' : area === 'domiciliar' ? 'text-oliva-musgo' : 'text-vinho-noite';
  const corArea = claro ? 'text-aveia/80' : area === 'domiciliar' ? 'text-oliva' : 'text-vinho';
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Logo size={tamanho} className={corSimbolo} />
      <span className="flex flex-col leading-none">
        <span className={`font-serif font-semibold text-[22px] md:text-2xl ${corNome}`}>Jéssica Godoi</span>
        <span className={`rotulo !text-[11px] !leading-[1.1] !tracking-[0.06em] -mt-[1px] ${corArea}`}>{nomeDaArea[area]}</span>
      </span>
    </span>
  );
};

/** Título de seção com rótulo opcional. */
export const TituloSecao: React.FC<{
  rotulo?: string;
  titulo: React.ReactNode;
  texto?: string;
  centro?: boolean;
  corRotulo?: string;
  corTitulo?: string;
  className?: string;
}> = ({ rotulo, titulo, texto, centro = false, corRotulo = 'text-vinho', corTitulo = 'text-cafe', className = '' }) => (
  <div className={`mb-12 md:mb-16 ${centro ? 'text-center mx-auto' : ''} max-w-3xl ${className}`}>
    {rotulo && <Rotulo className={`${corRotulo} mb-5`}>{rotulo}</Rotulo>}
    <h2 className={`text-[36px] md:text-[54px] leading-[1.04] ${corTitulo}`}>{titulo}</h2>
    {texto && <p className="mt-6 text-lg md:text-xl text-cafe-suave max-w-2xl">{texto}</p>}
  </div>
);

export const LinkTexto: React.FC<{ to: string; children: React.ReactNode; className?: string }> = ({
  to,
  children,
  className = '',
}) => (
  <Link
    to={to}
    className={`inline-flex items-center gap-2 font-bold underline decoration-2 underline-offset-[6px] min-h-[44px] ${className}`}
  >
    {children}
    <span aria-hidden="true">→</span>
  </Link>
);

export const usePageTitle = (titulo: string, descricao?: string) => {
  React.useEffect(() => {
    document.title = titulo;
    if (descricao) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', descricao);
    }
  }, [titulo, descricao]);
};

/** Revela blocos ao rolar a página. Roda só no navegador; sem JS, tudo aparece normalmente. */
export const useRevelar = (chave: string) => {
  React.useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const seletor = [
      'main section:not(:first-child) h2',
      'main section:not(:first-child) .rotulo',
      'main section:not(:first-child) h2 + p',
      'main [data-revelar]',
      'main section:not(:first-child) .grid > *',
      'main section:not(:first-child) ol > li',
    ].join(',');
    const els = Array.from(document.querySelectorAll<HTMLElement>(seletor)).filter(
      (el) => !el.closest('[data-sem-revelar]') && el.getBoundingClientRect().top > window.innerHeight * 0.9
    );
    els.forEach((el) => {
      const irmaos = el.parentElement ? Array.from(el.parentElement.children) : [];
      const i = Math.min(irmaos.indexOf(el), 5);
      el.style.transitionDelay = i > 0 ? `${i * 90}ms` : '';
      el.classList.add('revelar');
    });
    const obs = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visivel');
            obs.unobserve(e.target);
          }
        }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [chave]);
};
