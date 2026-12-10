import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, Home } from 'lucide-react';
import {
  BotaoWhatsApp,
  EMAIL,
  ENDERECO,
  MAPA_URL,
  Rotulo,
  TELEFONE,
  TELEFONE_LINK,
  usePageTitle,
} from '../components/ui/brand';

const Item: React.FC<{ icone: React.ReactNode; titulo: string; children: React.ReactNode }> = ({ icone, titulo, children }) => (
  <div className="flex items-start gap-4 bg-papel border border-linha rounded-card p-5 md:p-6">
    <span className="w-12 h-12 rounded-full bg-vinho-rose text-vinho flex items-center justify-center shrink-0">{icone}</span>
    <div>
      <h2 className="font-serif text-[21px] text-vinho-noite mb-1">{titulo}</h2>
      <div className="text-cafe-suave">{children}</div>
    </div>
  </div>
);

const Contact: React.FC = () => {
  usePageTitle(
    'Contato · Jéssica Godoi Fisioterapia',
    'Agende pelo WhatsApp (19) 99622-9571. Consultório no Cambuí, Campinas, e fisioterapia geriátrica domiciliar no Cambuí e em Sousas.'
  );

  return (
    <div>
      <section className="container mx-auto px-4 md:px-6 pt-8 pb-10 md:pt-14 md:pb-14">
        <div className="max-w-3xl">
          <Rotulo className="text-vinho mb-4">Contato</Rotulo>
          <h1 className="text-[40px] md:text-[54px] leading-[1.08] text-vinho-noite mb-5">Vamos conversar?</h1>
          <p className="text-xl text-cafe-suave mb-8">
            O jeito mais rápido de falar comigo é pelo WhatsApp. Conte o que você está sentindo ou tire suas dúvidas antes de agendar.
          </p>
          <BotaoWhatsApp placement="contact_page" grande evento="whatsapp">
            <MessageCircle size={22} aria-hidden="true" /> Conversar pelo WhatsApp
          </BotaoWhatsApp>
        </div>
      </section>

      <section className="pb-12 md:pb-16">
        <div className="container mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-6 lg:gap-10">
          <div className="grid gap-4">
            <Item icone={<Phone size={22} aria-hidden="true" />} titulo="Telefone e WhatsApp">
              <a href={TELEFONE_LINK} className="underline underline-offset-4">{TELEFONE}</a>
            </Item>
            <Item icone={<Mail size={22} aria-hidden="true" />} titulo="E-mail">
              <a href={`mailto:${EMAIL}`} className="underline underline-offset-4 break-all">{EMAIL}</a>
            </Item>
            <Item icone={<MapPin size={22} aria-hidden="true" />} titulo="Consultório (fisioterapia pélvica)">
              <a href={MAPA_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{ENDERECO}</a>
            </Item>
            <Item icone={<Home size={22} aria-hidden="true" />} titulo="Fisioterapia geriátrica domiciliar">
              Atendimento em casa no Cambuí e em Sousas.
            </Item>
            <Item icone={<Clock size={22} aria-hidden="true" />} titulo="Horário de atendimento">
              <p>Segunda a Sexta: 8h às 20h</p>
              <p>Sábado e domingo: fechado</p>
            </Item>
          </div>
          <div className="arco overflow-hidden border border-linha bg-papel min-h-[420px]">
            <iframe
              title="Mapa do consultório: Rua Doutor Souza Lima, 139, Cambuí, Campinas"
              src="https://www.google.com/maps?q=Rua%20Doutor%20Souza%20Lima,%20139,%20Campinas,%20SP&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 420 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
