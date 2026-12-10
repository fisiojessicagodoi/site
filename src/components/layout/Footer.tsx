import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Linkedin, MessageCircle } from 'lucide-react';
import {
  Assinatura,
  CREFITO,
  EMAIL,
  ENDERECO,
  INSTAGRAM_URL,
  MAPA_URL,
  TELEFONE,
  TELEFONE_LINK,
  WHATSAPP_URL,
  captureWhatsApp,
} from '../ui/brand';

const linkClasse = 'text-aveia/85 hover:text-aveia underline-offset-4 hover:underline transition-colors';

const Footer: React.FC = () => {
  return (
    <footer className="relative mt-auto">
      <div className="w-full overflow-hidden leading-[0]" aria-hidden="true">
        <svg viewBox="0 0 1440 64" preserveAspectRatio="none" className="block w-full h-10 md:h-16">
          <path d="M0 64 C320 8 520 0 720 0 C920 0 1120 8 1440 64 Z" fill="#5E1F28" />
        </svg>
      </div>
      <div className="tex-veludo text-aveia -mt-px">
        <div className="container mx-auto px-4 md:px-6 pt-8 pb-10 md:pb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-5">
              <Assinatura claro tamanho={52} />
              <p className="text-aveia/85 text-[17px] max-w-sm">
                Fisioterapia pélvica no consultório e fisioterapia geriátrica domiciliar, em Campinas.
              </p>
              <div className="flex gap-2">
                {[
                  { href: INSTAGRAM_URL, label: 'Instagram', Icon: Instagram },
                  { href: 'https://www.facebook.com/fisiojessicagodoi/', label: 'Facebook', Icon: Facebook },
                  { href: 'https://linkedin.com/in/jéssicaggodoi', label: 'LinkedIn', Icon: Linkedin },
                ].map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-full border border-aveia/30 flex items-center justify-center hover:bg-aveia hover:text-vinho-noite transition-colors"
                    aria-label={`Jéssica Godoi no ${label}`}
                  >
                    <Icon size={20} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-3">
              <h3 className="font-serif text-xl text-aveia mb-4">Atendimentos</h3>
              <ul className="space-y-3 text-[17px]">
                <li><Link to="/fisioterapia-pelvica" className={linkClasse}>Fisioterapia Pélvica</Link></li>
                <li><Link to="/fisioterapia-idoso" className={linkClasse}>Fisioterapia Geriátrica Domiciliar</Link></li>
                <li><Link to="/blog" className={linkClasse}>Blog</Link></li>
                <li><Link to="/sobre" className={linkClasse}>Sobre mim</Link></li>
                <li><Link to="/contato" className={linkClasse}>Contato</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-5">
              <h3 className="font-serif text-xl text-aveia mb-4">Contato</h3>
              <ul className="space-y-4 text-[17px]">
                <li className="flex items-start gap-3">
                  <MessageCircle size={20} className="mt-1 shrink-0" aria-hidden="true" />
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={linkClasse} onClick={() => captureWhatsApp('footer')}>
                    WhatsApp {TELEFONE}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Phone size={20} className="mt-1 shrink-0" aria-hidden="true" />
                  <a href={TELEFONE_LINK} className={linkClasse}>{TELEFONE}</a>
                </li>
                <li className="flex items-start gap-3">
                  <Mail size={20} className="mt-1 shrink-0" aria-hidden="true" />
                  <a href={`mailto:${EMAIL}`} className={`${linkClasse} break-all`}>{EMAIL}</a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin size={20} className="mt-1 shrink-0" aria-hidden="true" />
                  <span>
                    <a href={MAPA_URL} target="_blank" rel="noopener noreferrer" className={linkClasse}>{ENDERECO}</a>
                    <span className="block text-aveia/75 text-[16px] mt-1">Fisioterapia geriátrica em casa no Cambuí e em Sousas</span>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock size={20} className="mt-1 shrink-0" aria-hidden="true" />
                  <span className="text-aveia/85">Segunda a Sexta: 8h às 20h</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-aveia/20 mt-10 pt-6 text-[15px] text-aveia/75 flex flex-col md:flex-row gap-2 md:justify-between">
            <p>© {new Date().getFullYear()} Jéssica Godoi · Fisioterapeuta · {CREFITO}</p>
            <p>Fisioterapeuta pós-graduada em saúde da mulher</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
