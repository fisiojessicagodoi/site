import React, { useEffect } from "react";
import profileImg from '../assets/profile.webp';
import confortoLarImg from '../assets/fisioterapia-idoso-1.webp';
import { Home, ShieldCheck, Activity, Users, ClipboardList, Footprints, Lightbulb, Repeat, AlertTriangle, Accessibility, Stethoscope, Clock, FileWarning, Wind, HeartPulse, MapPin, MessageCircle, Check, UserCheck } from 'lucide-react';

/*
  Identidade visual – Fisioterapia Domiciliar para Idosos
  petróleo #1F4E5F (principal) · sálvia #5E7D69 (ícones) · sálvia clara #E3EBE4 (fundos)
  creme #F7F3EC (fundo) · grafite #1E2A30 (texto) · vinho #7A2E3A (SÓ detalhes pequenos)
  Títulos: Source Serif 4 · Texto: Atkinson Hyperlegible (mín. 18px)
  Motivo gráfico: arco (porta de casa) – cantos superiores bem arredondados nas fotos
*/

const WHATSAPP = "https://wa.link/32p5y9";
const SERIF = { fontFamily: "'Source Serif 4', Georgia, serif" };
const BTN_CLARO = "inline-flex items-center justify-center gap-2 min-h-[52px] px-8 rounded-full bg-white text-[#1F4E5F] text-lg font-bold hover:bg-[#E3EBE4] transition-colors focus:outline-none focus:ring-4 focus:ring-[#CFDDE2]";

/* Ajustes do menu e dos botões fixos SÓ nesta página (somem ao sair dela) */
const ESTILO_DA_PAGINA = `
  /* logo da pélvica escondido; nome em azul petróleo */
  header a[href="/"] img { display: none !important; }
  header a[href="/"] span { margin-left: 0 !important; }
  header.bg-white a[href="/"] span { color: #1F4E5F !important; }
  /* item "Fisio Idosos" ativo: vinho (detalhe pequeno) */
  header nav a[href="/fisioterapia-idoso"] { color: #7A2E3A !important; font-weight: 700; text-decoration: underline; text-underline-offset: 8px; text-decoration-thickness: 2px; }
  header.bg-transparent nav.hidden a[href="/fisioterapia-idoso"] { color: #FFFFFF !important; }
  header.bg-white nav a:hover { color: #1F4E5F !important; }
  /* botão "Agende agora": azul petróleo */
  header a[href*="wa.link"] { background: #1F4E5F !important; color: #FFFFFF !important; }
  header.bg-transparent > div > div > div > a[href*="wa.link"] { background: #FFFFFF !important; color: #1F4E5F !important; }
  /* botão flutuante "Comece com uma avaliação" (da pélvica) escondido */
  a.fixed.bottom-5 { display: none !important; }
`;

const Titulo = ({ children, centro = false }) => (
  <h2 style={SERIF} className={`text-3xl md:text-4xl font-bold text-[#1F4E5F] leading-tight mb-4 ${centro ? "text-center" : ""}`}>{children}</h2>
);

const Indicacao = ({ icon: Icon, children }) => (
  <div className="bg-white rounded-2xl p-6 border border-[#D9D2C5] flex flex-col gap-4">
    <span className="flex items-center justify-center h-12 w-12 rounded-full bg-[#E3EBE4]">
      <Icon className="h-6 w-6 text-[#5E7D69]" aria-hidden="true" />
    </span>
    <p className="text-lg leading-relaxed">{children}</p>
  </div>
);

const Beneficio = ({ icon: Icon, titulo, children }) => (
  <li className="flex gap-4">
    <Icon className="flex-shrink-0 h-7 w-7 mt-0.5 text-[#5E7D69]" aria-hidden="true" />
    <div>
      <p className="font-bold text-[#1F4E5F] text-lg">{titulo}</p>
      <p className="text-lg leading-relaxed">{children}</p>
    </div>
  </li>
);

const Passo = ({ numero, icon: Icon, titulo, children }) => (
  <li className="relative bg-white rounded-2xl p-6 border border-[#D9D2C5]">
    <div className="flex items-center gap-3 mb-3">
      <span style={SERIF} className="flex items-center justify-center h-11 w-11 rounded-full bg-[#1F4E5F] text-white text-xl font-bold">{numero}</span>
      <Icon className="h-6 w-6 text-[#5E7D69]" aria-hidden="true" />
    </div>
    <p className="font-bold text-[#1F4E5F] text-lg mb-1">{titulo}</p>
    <p className="text-lg leading-relaxed">{children}</p>
  </li>
);

const Sinal = ({ icon: Icon, children }) => (
  <li className="flex items-start gap-3 py-3 border-b border-[#E3EBE4] last:border-b-0">
    <Icon className="flex-shrink-0 h-6 w-6 mt-0.5 text-[#5E7D69]" aria-hidden="true" />
    <span className="text-lg leading-relaxed">{children}</span>
  </li>
);

export default function FisioDomiciliarIdosos() {
  // Carrega as fontes da identidade só nesta página
  useEffect(() => {
    const id = "fontes-idosos";
    if (!document.getElementById(id)) {
      const link = document.createElement("link");
      link.id = id;
      link.rel = "stylesheet";
      link.href = "https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Source+Serif+4:opsz,wght@8..60,600;8..60,700&display=swap";
      document.head.appendChild(link);
    }
  }, []);

  return (
    <div className="bg-[#F7F3EC] text-[#1E2A30]" style={{ fontFamily: "'Atkinson Hyperlegible', system-ui, sans-serif" }}>
      <style>{ESTILO_DA_PAGINA}</style>

      {/* 1. TOPO: texto + foto em arco */}
      <section className="bg-[#1F4E5F] text-white pt-32 pb-16 md:pb-24">
        <div className="max-w-6xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm font-bold tracking-[0.12em] uppercase text-[#CFDDE2] mb-4">Cambuí e Sousas · Campinas</p>
            <h1 style={SERIF} className="text-4xl md:text-6xl font-bold leading-[1.05] mb-6">Fisioterapia no conforto de casa</h1>
            <p className="text-xl leading-relaxed text-white mb-8 max-w-xl">
              Atendimento domiciliar para idosos, com avaliação completa e um plano feito para a sua rotina e a sua casa, ou de quem você cuida.
            </p>
            <div className="flex flex-wrap gap-4 items-center">
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={BTN_CLARO}>
                <MessageCircle className="h-5 w-5" aria-hidden="true" /> Falar no WhatsApp
              </a>
              <a href="#como-funciona" className="text-lg font-bold underline underline-offset-4 text-white hover:text-[#CFDDE2]">Como funciona</a>
            </div>
            <p className="mt-10 text-base text-[#CFDDE2]">Jéssica Godoi · Fisioterapeuta · CREFITO-3/368575-F</p>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute -bottom-4 -right-4 w-full h-full rounded-t-full rounded-b-3xl bg-[#5E7D69]" aria-hidden="true"></div>
            <img
              src="/jessica-idosos.jpg"
              alt="Jéssica Godoi, fisioterapeuta"
              className="relative w-full aspect-[4/5] object-cover object-top rounded-t-full rounded-b-3xl"
              onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = profileImg; }}
            />
          </div>
        </div>
      </section>

      {/* 2. FAIXA DE CONFIANÇA */}
      <section className="bg-white border-b border-[#D9D2C5]">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 grid sm:grid-cols-3 gap-6">
          {[
            { icon: Home, t: "Vou até a sua casa", d: "Sem deslocamento para o idoso" },
            { icon: ClipboardList, t: "Avaliação completa", d: "Plano individual desde a 1ª visita" },
            { icon: MapPin, t: "Cambuí e Sousas", d: "Campinas" },
          ].map(({ icon: Icon, t, d }) => (
            <div key={t} className="flex items-center gap-4">
              <span className="flex items-center justify-center h-12 w-12 rounded-full bg-[#E3EBE4] flex-shrink-0">
                <Icon className="h-6 w-6 text-[#5E7D69]" aria-hidden="true" />
              </span>
              <div>
                <p className="font-bold text-[#1F4E5F] text-lg leading-snug">{t}</p>
                <p className="text-base text-[#4A5A62]">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. PARA QUEM É */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 py-16 md:py-20">
        <Titulo centro>Para quem é indicado?</Titulo>
        <p className="text-lg text-center text-[#4A5A62] max-w-2xl mx-auto mb-10">Para quem quer continuar ativo e seguro dentro de casa.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Indicacao icon={Accessibility}>Dificuldade para andar, levantar ou manter o equilíbrio</Indicacao>
          <Indicacao icon={AlertTriangle}>Histórico de quedas ou medo de cair</Indicacao>
          <Indicacao icon={Stethoscope}>Dores ou limitações nas atividades do dia a dia</Indicacao>
          <Indicacao icon={Activity}>Perda de força após internação, cirurgia ou tempo acamado</Indicacao>
        </div>
      </section>

      {/* 4. POR QUE EM CASA */}
      <section className="bg-[#E3EBE4]">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-16 md:py-20 grid md:grid-cols-2 gap-12 items-center">
          <img
            src={confortoLarImg}
            alt="Fisioterapeuta atendendo idoso em casa"
            className="w-full max-w-md mx-auto aspect-[4/5] object-cover rounded-t-full rounded-b-3xl"
          />
          <div>
            <Titulo>Por que fazer fisioterapia em casa?</Titulo>
            <p className="text-lg leading-relaxed mb-8">
              Com o envelhecimento, é comum perder força, equilíbrio e agilidade. Tratar em casa ajuda a prevenir quedas e a manter a independência justamente onde o idoso vive o dia a dia.
            </p>
            <ul className="space-y-6">
              <Beneficio icon={ShieldCheck} titulo="Segurança onde mais importa">Exercícios pensados para os cômodos, a escada e os móveis da própria casa.</Beneficio>
              <Beneficio icon={UserCheck} titulo="Atenção individual">A sessão inteira dedicada a uma pessoa, no ritmo dela.</Beneficio>
              <Beneficio icon={Home} titulo="Sem desgaste de deslocamento">Nada de trânsito, escadas de clínica ou espera.</Beneficio>
              <Beneficio icon={Users} titulo="Família por perto">Quem cuida acompanha e aprende como ajudar no dia a dia.</Beneficio>
            </ul>
          </div>
        </div>
      </section>

      {/* 5. COMO FUNCIONA */}
      <section id="como-funciona" className="max-w-6xl mx-auto px-4 md:px-6 py-16 md:py-20 scroll-mt-24">
        <Titulo centro>Como funciona o atendimento</Titulo>
        <p className="text-lg text-center text-[#4A5A62] max-w-2xl mx-auto mb-10">Cada sessão é planejada para a necessidade de cada pessoa.</p>
        <ol className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Passo numero="1" icon={ClipboardList} titulo="Avaliação completa">Converso com o paciente e a família, avalio mobilidade, força e equilíbrio e entendo os objetivos.</Passo>
          <Passo numero="2" icon={UserCheck} titulo="Plano individual">Montamos juntos um plano com metas realistas para o dia a dia.</Passo>
          <Passo numero="3" icon={Footprints} titulo="Exercícios terapêuticos">Fortalecimento, alongamento, equilíbrio, coordenação e treino de marcha.</Passo>
          <Passo numero="4" icon={Lightbulb} titulo="Orientações para a casa">Adaptações simples para mais segurança e independência.</Passo>
          <Passo numero="5" icon={Repeat} titulo="Reavaliação contínua">Acompanho a evolução de perto e ajusto o plano sempre que preciso.</Passo>
          <li className="rounded-2xl p-6 bg-[#1F4E5F] text-white flex flex-col justify-center">
            <Clock className="h-7 w-7 text-[#CFDDE2] mb-3" aria-hidden="true" />
            <p style={SERIF} className="text-2xl font-bold mb-2">50 minutos a 1 hora</p>
            <p className="text-lg leading-relaxed text-[#E3EBE4]">Duração de cada sessão, sempre respeitando o ritmo e a disposição do paciente.</p>
          </li>
        </ol>
      </section>

      {/* 6. SINAIS DE ALERTA */}
      <section className="bg-white border-y border-[#D9D2C5]">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-16 md:py-20 grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <Titulo>Sinais de alerta: quando procurar fisioterapia?</Titulo>
            <p className="text-lg leading-relaxed text-[#4A5A62]">
              Percebeu algum desses sinais em você ou em alguém da família? Procurar ajuda cedo faz diferença para manter a independência e a qualidade de vida.
            </p>
          </div>
          <ul className="lg:col-span-3 grid sm:grid-cols-2 gap-x-8">
            <Sinal icon={Accessibility}>Dificuldade para levantar da cama ou da cadeira</Sinal>
            <Sinal icon={Wind}>Perda de equilíbrio ou tontura ao caminhar</Sinal>
            <Sinal icon={AlertTriangle}>Medo de cair e menos atividades</Sinal>
            <Sinal icon={Stethoscope}>Dores persistentes nas articulações ou costas</Sinal>
            <Sinal icon={Clock}>Lentidão em tarefas simples do dia a dia</Sinal>
            <Sinal icon={FileWarning}>Depois de queda, cirurgia, AVC ou imobilização</Sinal>
            <Sinal icon={Footprints}>Passos mais curtos ou pés arrastando</Sinal>
            <Sinal icon={HeartPulse}>Cansaço fácil em pequenas caminhadas</Sinal>
          </ul>
        </div>
      </section>

      {/* 7. QUEM CUIDA */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 py-16 md:py-20 grid md:grid-cols-5 gap-10 items-center">
        <div className="md:col-span-3">
          <p className="text-sm font-bold tracking-[0.12em] uppercase text-[#7A2E3A] mb-3">Quem cuida</p>
          <h2 style={SERIF} className="text-3xl md:text-4xl font-bold text-[#1F4E5F] leading-tight">Jéssica Godoi</h2>
          <div className="w-14 h-[3px] rounded bg-[#7A2E3A] my-5" aria-hidden="true"></div>
          <p className="text-lg leading-relaxed mb-6">
            Sou fisioterapeuta, pós-graduada em Saúde da Mulher pela Unicamp, e tenho experiência com idosos. Faço atendimentos domiciliares com acolhimento, escuta e respeito ao tempo e às necessidades de cada pessoa.
          </p>
          <ul className="space-y-3">
            {["Atendimento humanizado e individual", "Plano de tratamento feito para a casa do paciente", "Família incluída no cuidado"].map((t) => (
              <li key={t} className="flex items-center gap-3 text-lg">
                <Check className="h-6 w-6 text-[#5E7D69] flex-shrink-0" aria-hidden="true" /> {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2 bg-white rounded-3xl p-8 border border-[#D9D2C5]">
          <p className="text-base text-[#4A5A62] mb-1">Fisioterapeuta</p>
          <p style={SERIF} className="text-2xl font-bold text-[#1F4E5F] mb-1">Jéssica Godoi</p>
          <p className="text-base text-[#4A5A62] mb-6">CREFITO-3/368575-F</p>
          <p className="font-bold text-[#1F4E5F] text-lg mb-3">Onde atendo</p>
          <div className="flex flex-wrap gap-3">
            {["Cambuí", "Sousas"].map((b) => (
              <span key={b} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E3EBE4] text-[#1F4E5F] font-bold text-lg">
                <MapPin className="h-5 w-5 text-[#5E7D69]" aria-hidden="true" /> {b}
              </span>
            ))}
          </div>
          <p className="text-base text-[#4A5A62] mt-3">Campinas – SP</p>
        </div>
      </section>

      {/* 8. CHAMADA FINAL */}
      <section className="bg-[#1F4E5F] text-white">
        <div className="max-w-3xl mx-auto px-4 md:px-6 py-16 md:py-20 text-center">
          <h2 style={SERIF} className="text-3xl md:text-4xl font-bold leading-tight mb-4">Vamos conversar?</h2>
          <p className="text-xl leading-relaxed text-[#E3EBE4] mb-8">Me conte o que está acontecendo, com você ou com alguém da sua família, e eu explico como posso ajudar.</p>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={BTN_CLARO}>
            <MessageCircle className="h-5 w-5" aria-hidden="true" /> Falar no WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
