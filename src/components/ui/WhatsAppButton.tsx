import React from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_URL, captureWhatsApp, useArea } from './brand';

/** Botão flutuante do WhatsApp: vinho na marca e na pélvica, oliva na área domiciliar. */
const WhatsAppButton: React.FC = () => {
  const area = useArea();
  const cor =
    area === 'domiciliar' ? 'bg-oliva hover:bg-oliva-musgo' : 'bg-vinho hover:bg-vinho-noite';
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-5 right-5 md:bottom-6 md:right-6 z-40 w-16 h-16 rounded-full flex items-center justify-center text-aveia shadow-[0_10px_26px_rgba(43,29,24,0.28)] transition-transform hover:scale-105 ${cor}`}
      aria-label="Conversar pelo WhatsApp"
      onClick={() => captureWhatsApp('floating_whatsapp_button')}
    >
      <MessageCircle size={28} />
    </a>
  );
};

export default WhatsAppButton;
