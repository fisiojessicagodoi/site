import React, { useEffect } from "react";
import profileImg from '../assets/profile.webp';
import confortoLarImg from '../assets/fisioterapia-idoso-1.webp';
import { Home, UserCheck, ShieldCheck, Activity, ThumbsUp, Users, ClipboardList, Target, Footprints, Lightbulb, Repeat, AlertTriangle, Accessibility, Stethoscope, Clock, FileWarning, Wind, HeartPulse, MapPin, MessageCircle } from 'lucide-react';

/*
  Identidade visual – Fisioterapia Domiciliar para Idosos
  petróleo #1F4E5F (principal) · sálvia #5E7D69 (ícones) · sálvia clara #E3EBE4 (fundos)
  creme #F7F3EC (fundo) · grafite #1E2A30 (texto) · vinho #7A2E3A (SÓ detalhes pequenos)
  Títulos: Source Serif 4 · Texto: Atkinson Hyperlegible (mín. 18px)
*/

const WHATSAPP = "https://wa.link/32p5y9";
const SERIF = { fontFamily: "'Source Serif 4', Georgia, serif" };

const ListItemWithIcon = ({ icon: Icon, text, boldText }) => (
  <li className="flex items-start gap-3">
    <Icon className="flex-shrink-0 h-6 w-6 mt-0.5 text-[#5E7D69]" aria-hidden="true" />
    <span>{boldText && <strong className="text-[#1F4E5F]">{boldText}:</strong>} {text}</span>
  </li>
);

const SectionTitle = ({ children }) => (
  <div className="mb-6">
    <h2 style={SERIF} className="text-3xl font-bold text-[#1F4E5F] leading-tight">{children}</h2>
  </div>
);

export default function FisioDomiciliarIdosos() {
  // Esconde o botão flutuante de avaliação da pélvica nesta página
  useEffect(() => {
    const botaoFlutuante = document.querySelector("#botao-avaliacao-flutuante");
    if (botaoFlutuante) botaoFlutuante.style.display = "none";
    return () => { if (botaoFlutuante) botaoFlutuante.style.display = ""; };
  }, []);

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
    <div
      className="bg-[#F7F3EC] text-[#1E2A30] text-lg leading-relaxed"
      style={{ fontFamily: "'Atkinson Hyperlegible', system-ui, sans-serif" }}
    >
      {/* Topo */}
      <section className="pt-32 pb-16 bg-[#1F4E5F] text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm font-bold tracking-[0.12em] uppercase text-[#CFDDE2] mb-4">Cambuí e Sousas · Campinas</p>
            <h1 style={SERIF} className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Fisioterapia Domiciliar para Idosos</h1>
            <p className="text-xl text-white leading-relaxed mb-8">
              Mais segurança e autonomia para quem você ama, no conforto de casa.
            </p>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[52px] px-8 rounded-full bg-white text-[#1F4E5F] text-lg font-bold hover:bg-[#E3EBE4] focus:outline-none focus:ring-4 focus:ring-[#CFDDE2]"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" /> Falar no WhatsApp
            </a>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
        {/* Coluna de texto */}
        <div className="md:col-span-2">
          <p className="text-xl mb-12 text-center md:text-left">
            Atendimento de fisioterapia em domicílio para idosos, com avaliação completa e um plano feito para a rotina e a casa de cada pessoa.
          </p>

          {/* Para quem é indicado */}
          <div className="bg-[#E3EBE4] rounded-2xl p-6 md:p-8 mb-12">
            <SectionTitle>Para quem é indicado?</SectionTitle>
            <ul className="space-y-4">
              <ListItemWithIcon icon={Accessibility} text="Idosos com dificuldade para andar, levantar ou manter o equilíbrio" />
              <ListItemWithIcon icon={AlertTriangle} text="Histórico de quedas ou medo de cair" />
              <ListItemWithIcon icon={Stethoscope} text="Dores ou limitações nas atividades do dia a dia" />
              <ListItemWithIcon icon={Activity} text="Perda de força depois de uma internação, cirurgia ou período acamado" />
            </ul>
          </div>

          {/* Por que é importante */}
          <div className="mb-12">
            <SectionTitle>Por que é importante?</SectionTitle>
            <p>
              Com o envelhecimento, é comum perder força, equilíbrio e agilidade. A fisioterapia domiciliar ajuda a prevenir quedas, melhorar a mobilidade e manter o idoso mais independente dentro da própria casa, com toda a atenção que ele merece.
            </p>
          </div>

          {/* Benefícios */}
          <div className="mb-12">
            <SectionTitle>Os benefícios do atendimento em casa</SectionTitle>
            <div className="md:flex md:gap-8 items-start">
              <ul className="md:w-2/3 space-y-5">
                <ListItemWithIcon icon={Home} boldText="Conforto e segurança" text="Tratamento no ambiente conhecido, sem o desgaste e os riscos do deslocamento." />
                <ListItemWithIcon icon={UserCheck} boldText="Atendimento individual" text="Atenção total a uma pessoa, com plano de tratamento próprio." />
                <ListItemWithIcon icon={ShieldCheck} boldText="Prevenção de quedas" text="Exercícios de força e equilíbrio pensados para os cômodos e móveis da casa." />
                <ListItemWithIcon icon={Activity} boldText="Reabilitação após internação ou cirurgia" text="Retomada gradual dos movimentos e da rotina, no ritmo de cada um." />
                <ListItemWithIcon icon={ThumbsUp} boldText="Mais constância" text="Sem precisar sair de casa, fica mais fácil manter o tratamento." />
                <ListItemWithIcon icon={Users} boldText="Família por perto" text="Quem cuida acompanha as sessões e aprende como ajudar no dia a dia." />
              </ul>
              <figure className="md:w-1/3 mt-8 md:mt-0">
                <img
                  src={confortoLarImg}
                  alt="Fisioterapeuta atendendo idoso em casa"
                  className="rounded-2xl w-full h-auto object-cover"
                />
                <figcaption className="text-base text-[#4A5A62] mt-3 text-center">Fisioterapia no conforto e na segurança do lar.</figcaption>
              </figure>
            </div>
          </div>

          {/* Como funciona */}
          <div className="mb-12">
            <SectionTitle>Como funciona o atendimento?</SectionTitle>
            <p className="mb-6">Cada sessão é planejada para a necessidade de cada pessoa, seguindo estes passos:</p>
            <ol className="space-y-5">
              <ListItemWithIcon icon={ClipboardList} boldText="Avaliação completa" text="Na primeira visita, converso com o paciente e a família, avalio mobilidade, força e equilíbrio e entendo as principais queixas e objetivos." />
              <ListItemWithIcon icon={Target} boldText="Plano individual" text="Com base na avaliação, montamos juntos um plano com metas realistas para o dia a dia." />
              <ListItemWithIcon icon={Footprints} boldText="Exercícios terapêuticos" text="Fortalecimento, alongamento, equilíbrio, coordenação e treino de marcha." />
              <ListItemWithIcon icon={Lightbulb} boldText="Orientações para a casa" text="Sugestões de adaptações simples para mais segurança e independência." />
              <ListItemWithIcon icon={Repeat} boldText="Reavaliação contínua" text="Acompanho a evolução de perto e ajusto o plano sempre que necessário." />
            </ol>
            <p className="mt-8 bg-white rounded-2xl p-5 border border-[#D9D2C5]">
              As sessões duram cerca de <strong className="text-[#1F4E5F]">50 minutos a 1 hora</strong>, sempre respeitando o ritmo e a disposição do paciente.
            </p>
          </div>

          {/* Sinais de alerta */}
          <div className="bg-white rounded-2xl p-6 md:p-8 mb-12 border border-[#D9D2C5]">
            <SectionTitle>Sinais de alerta: quando procurar fisioterapia?</SectionTitle>
            <p className="mb-6">Fique atento a estes sinais no seu familiar idoso:</p>
            <ul className="space-y-4">
              <ListItemWithIcon icon={Accessibility} text="Dificuldade crescente para levantar da cama ou da cadeira." />
              <ListItemWithIcon icon={Wind} text="Perda de equilíbrio frequente ou tontura ao caminhar." />
              <ListItemWithIcon icon={AlertTriangle} text="Medo de cair, deixando de fazer atividades e saindo menos." />
              <ListItemWithIcon icon={Stethoscope} text="Dores persistentes nas articulações, costas ou músculos." />
              <ListItemWithIcon icon={Clock} text="Lentidão para tarefas simples do dia a dia." />
              <ListItemWithIcon icon={FileWarning} text="Depois de uma queda, cirurgia, AVC ou período de imobilização." />
              <ListItemWithIcon icon={Footprints} text="Passos mais curtos ou pés arrastando ao andar." />
              <ListItemWithIcon icon={HeartPulse} text="Cansaço fácil em pequenas caminhadas ou tarefas de casa." />
            </ul>
            <p className="mt-6">Perceber esses sinais cedo e procurar ajuda faz diferença para manter a independência e a qualidade de vida.</p>
          </div>

          {/* Quem cuida */}
          <div className="mb-12 text-center md:text-left">
            <SectionTitle>Quem cuida?</SectionTitle>
            <p>
              Sou a Jéssica Godoi, fisioterapeuta pós-graduada em Saúde da Mulher pela Unicamp. Tenho experiência com idosos e faço atendimentos domiciliares com acolhimento, escuta e respeito ao tempo e às necessidades de cada pessoa.
            </p>
          </div>

          {/* Região */}
          <div className="mb-12 text-center md:text-left">
            <SectionTitle>Onde atendo</SectionTitle>
            <p className="text-xl font-bold flex items-center justify-center md:justify-start gap-3">
              <MapPin className="h-7 w-7 text-[#5E7D69]" aria-hidden="true" /> Campinas: Cambuí e Sousas
            </p>
          </div>

          {/* Chamada final */}
          <div className="text-center mt-10 bg-[#1F4E5F] rounded-2xl p-8 md:p-10 text-white">
            <h2 style={SERIF} className="text-3xl font-bold mb-4 leading-tight">Vamos conversar sobre o seu familiar?</h2>
            <p className="text-lg mb-8 text-[#E3EBE4]">Me conte o que está acontecendo e eu explico como posso ajudar.</p>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[52px] px-8 rounded-full bg-white text-[#1F4E5F] text-lg font-bold hover:bg-[#E3EBE4] focus:outline-none focus:ring-4 focus:ring-[#CFDDE2]"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" /> Falar no WhatsApp
            </a>
          </div>
        </div>

        {/* Coluna da foto */}
        <aside className="space-y-6 md:sticky md:top-24">
          <img
            src={profileImg}
            alt="Jéssica Godoi, fisioterapeuta"
            className="object-cover w-full h-auto rounded-2xl"
          />
          <div className="bg-white p-6 rounded-2xl border border-[#D9D2C5]">
            <p className="text-sm font-bold tracking-[0.1em] uppercase text-[#7A2E3A] mb-2">Fisioterapeuta</p>
            <h3 style={SERIF} className="text-2xl font-bold text-[#1F4E5F] mb-1">Jéssica Godoi</h3>
            <p className="text-base text-[#4A5A62] mb-4">CREFITO-3/368575-F</p>
            <ul className="space-y-2 text-base">
              <li><strong className="text-[#1F4E5F]">Formação:</strong> Pós-graduada em Saúde da Mulher (Unicamp)</li>
              <li><strong className="text-[#1F4E5F]">Foco:</strong> Reabilitação e qualidade de vida para idosos</li>
              <li><strong className="text-[#1F4E5F]">Abordagem:</strong> Humanizada, individual e em casa</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
