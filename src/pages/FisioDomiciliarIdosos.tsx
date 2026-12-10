import React from "react";
import { BotaoWhatsApp, CREFITO, Curva, Rotulo, usePageTitle } from "../components/ui/brand";
import profileImg from '../assets/profile.webp';
import confortoLarImg from '../assets/fisioterapia-idoso-1.webp';
import { Home, ShieldCheck, Activity, Users, ClipboardList, Footprints, Lightbulb, Repeat, AlertTriangle, Accessibility, Stethoscope, Clock, FileWarning, Wind, HeartPulse, MapPin, MessageCircle, Check, UserCheck } from 'lucide-react';

/*
  Fisioterapia Domiciliar para Idosos: área em OLIVA da marca Jéssica Godoi · Fisioterapia.
  oliva #5F5B33 (principal) · musgo #3F3D22 (títulos e blocos escuros) · oliva-clara #E6E4CF (fundos)
  Vinho só em detalhes pequenos. Fontes globais: Fraunces (títulos) e Atkinson Hyperlegible (texto, mín. 18px).
*/

const Titulo = ({ children, centro = false }) => (
  <h2 className={`text-[30px] md:text-[38px] font-semibold text-oliva-musgo leading-tight mb-4 ${centro ? "text-center" : ""}`}>{children}</h2>
);

const Indicacao = ({ icon: Icon, children }) => (
  <div className="bg-papel rounded-card p-6 border border-linha flex flex-col gap-4">
    <span className="flex items-center justify-center h-12 w-12 rounded-full bg-oliva-clara">
      <Icon className="h-6 w-6 text-oliva" aria-hidden="true" />
    </span>
    <p className="text-lg leading-relaxed">{children}</p>
  </div>
);

const Beneficio = ({ icon: Icon, titulo, children }) => (
  <li className="flex gap-4">
    <Icon className="flex-shrink-0 h-7 w-7 mt-0.5 text-oliva" aria-hidden="true" />
    <div>
      <p className="font-bold text-oliva-musgo text-lg">{titulo}</p>
      <p className="text-lg leading-relaxed">{children}</p>
    </div>
  </li>
);

const Passo = ({ numero, icon: Icon, titulo, children }) => (
  <li className="relative bg-papel rounded-card p-6 border border-linha">
    <div className="flex items-center gap-3 mb-3">
      <span className="font-serif flex items-center justify-center h-11 w-11 rounded-full bg-oliva text-aveia text-xl font-semibold">{numero}</span>
      <Icon className="h-6 w-6 text-oliva" aria-hidden="true" />
    </div>
    <p className="font-bold text-oliva-musgo text-lg mb-1">{titulo}</p>
    <p className="text-lg leading-relaxed">{children}</p>
  </li>
);

const Sinal = ({ icon: Icon, children }) => (
  <li className="flex items-start gap-3 py-3 border-b border-oliva-clara last:border-b-0">
    <Icon className="flex-shrink-0 h-6 w-6 mt-0.5 text-oliva" aria-hidden="true" />
    <span className="text-lg leading-relaxed">{children}</span>
  </li>
);

export default function FisioDomiciliarIdosos() {
  usePageTitle(
    "Fisioterapia Geriátrica Domiciliar no Cambuí e em Sousas · Jéssica Godoi Fisioterapia",
    "Fisioterapia geriátrica domiciliar no Cambuí e em Sousas, Campinas: prevenção de quedas, equilíbrio, força e recuperação após internação, no conforto de casa."
  );

  return (
    <div className="text-cafe">

      {/* 1. TOPO: texto + foto em arco */}
      <section className="tex-veludo-oliva text-aveia pt-12 pb-16 md:pt-16 md:pb-24">
        <div className="max-w-6xl mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <Rotulo className="text-oliva-clara mb-4">Fisioterapia geriátrica domiciliar · Cambuí e Sousas</Rotulo>
            <h1 className="text-4xl md:text-6xl font-semibold leading-[1.05] mb-6 text-aveia">Fisioterapia no conforto de casa</h1>
            <p className="text-xl leading-relaxed text-aveia mb-8 max-w-xl">
              Fisioterapia geriátrica em casa, com avaliação completa e um plano feito para a sua rotina e a sua casa, ou de quem você cuida.
            </p>
            <div className="flex flex-wrap gap-4 items-center">
              <BotaoWhatsApp placement="idosos_hero" tom="claro" grande evento="whatsapp" className="!text-oliva-musgo">
                <MessageCircle className="h-5 w-5" aria-hidden="true" /> Falar no WhatsApp
              </BotaoWhatsApp>
              <a href="#como-funciona" className="text-lg font-bold underline underline-offset-4 text-aveia hover:text-oliva-clara min-h-[44px] inline-flex items-center">Como funciona</a>
            </div>
            <p className="mt-10 text-base text-oliva-clara">Jéssica Godoi · Fisioterapeuta · {CREFITO}</p>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-3 arco bg-oliva-clara/25" aria-hidden="true"></div>
            <img
              src="/jessica-idosos.jpg"
              alt="Jéssica Godoi, fisioterapeuta"
              className="relative w-full aspect-[4/5] object-cover object-top arco"
              onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = profileImg; }}
            />
          </div>
        </div>
      </section>

      <Curva cor="fill-papel" className="-mt-10 md:-mt-16 relative" />
      {/* 2. FAIXA DE CONFIANÇA */}
      <section className="bg-papel">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 grid sm:grid-cols-3 gap-6">
          {[
            { icon: Home, t: "Vou até a sua casa", d: "Sem deslocamento para o idoso" },
            { icon: ClipboardList, t: "Avaliação completa", d: "Plano individual desde a 1ª visita" },
            { icon: MapPin, t: "Cambuí e Sousas", d: "Campinas" },
          ].map(({ icon: Icon, t, d }) => (
            <div key={t} className="flex items-center gap-4">
              <span className="flex items-center justify-center h-12 w-12 rounded-full bg-oliva-clara flex-shrink-0">
                <Icon className="h-6 w-6 text-oliva" aria-hidden="true" />
              </span>
              <div>
                <p className="font-bold text-oliva-musgo text-lg leading-snug">{t}</p>
                <p className="text-base text-cafe-suave">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Curva cor="fill-papel" invertida />
      {/* 3. PARA QUEM É */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 py-16 md:py-20">
        <Titulo centro>Para quem é indicado?</Titulo>
        <p className="text-lg text-center text-cafe-suave max-w-2xl mx-auto mb-10">Para quem quer continuar ativo e seguro dentro de casa.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Indicacao icon={Accessibility}>Dificuldade para andar, levantar ou manter o equilíbrio</Indicacao>
          <Indicacao icon={AlertTriangle}>Histórico de quedas ou medo de cair</Indicacao>
          <Indicacao icon={Stethoscope}>Dores ou limitações nas atividades do dia a dia</Indicacao>
          <Indicacao icon={Activity}>Perda de força após internação, cirurgia ou tempo acamado</Indicacao>
        </div>
      </section>

      {/* 4. POR QUE EM CASA */}
      <Curva cor="fill-oliva-clara" />
      <section className="bg-oliva-clara">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-16 md:py-20 grid md:grid-cols-2 gap-12 items-center">
          <img
            src={confortoLarImg}
            alt="Fisioterapeuta atendendo idoso em casa"
            className="w-full max-w-md mx-auto aspect-[4/5] object-cover arco"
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

      <Curva cor="fill-oliva-clara" invertida />

      {/* 5. COMO FUNCIONA */}
      <section id="como-funciona" className="max-w-6xl mx-auto px-4 md:px-6 py-16 md:py-20 scroll-mt-24">
        <Titulo centro>Como funciona o atendimento</Titulo>
        <p className="text-lg text-center text-cafe-suave max-w-2xl mx-auto mb-10">Cada sessão é planejada para a necessidade de cada pessoa.</p>
        <ol className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Passo numero="1" icon={ClipboardList} titulo="Avaliação completa">Converso com o paciente e a família, avalio mobilidade, força e equilíbrio e entendo os objetivos.</Passo>
          <Passo numero="2" icon={UserCheck} titulo="Plano individual">Montamos juntos um plano com metas realistas para o dia a dia.</Passo>
          <Passo numero="3" icon={Footprints} titulo="Exercícios terapêuticos">Fortalecimento, alongamento, equilíbrio, coordenação e treino de marcha.</Passo>
          <Passo numero="4" icon={Lightbulb} titulo="Orientações para a casa">Adaptações simples para mais segurança e independência.</Passo>
          <Passo numero="5" icon={Repeat} titulo="Reavaliação contínua">Acompanho a evolução de perto e ajusto o plano sempre que preciso.</Passo>
          <li className="rounded-card p-6 tex-veludo-oliva text-aveia flex flex-col justify-center">
            <Clock className="h-7 w-7 text-oliva-clara mb-3" aria-hidden="true" />
            <p className="font-serif text-2xl font-semibold mb-2">50 minutos a 1 hora</p>
            <p className="text-lg leading-relaxed text-oliva-clara">Duração de cada sessão, sempre respeitando o ritmo e a disposição do paciente.</p>
          </li>
        </ol>
      </section>

      <Curva cor="fill-papel" />
      {/* 6. SINAIS DE ALERTA */}
      <section className="bg-papel">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-16 md:py-20 grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <Titulo>Sinais de alerta: quando procurar fisioterapia?</Titulo>
            <p className="text-lg leading-relaxed text-cafe-suave">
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

      <Curva cor="fill-papel" invertida />
      {/* 7. QUEM CUIDA */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 py-16 md:py-20 grid md:grid-cols-5 gap-10 items-center">
        <div className="md:col-span-3">
          <Rotulo className="text-vinho mb-3">Quem cuida</Rotulo>
          <h2 className="text-3xl md:text-4xl font-semibold text-oliva-musgo leading-tight">Jéssica Godoi</h2>
          <div className="w-14 h-[3px] rounded bg-vinho my-5" aria-hidden="true"></div>
          <p className="text-lg leading-relaxed mb-6">
            Sou fisioterapeuta, pós-graduada em Saúde da Mulher pela Unicamp, e atuo na fisioterapia geriátrica. Faço atendimentos domiciliares com acolhimento, escuta e respeito ao tempo e às necessidades de cada pessoa.
          </p>
          <ul className="space-y-3">
            {["Atendimento humanizado e individual", "Plano de tratamento feito para a casa do paciente", "Família incluída no cuidado"].map((t) => (
              <li key={t} className="flex items-center gap-3 text-lg">
                <Check className="h-6 w-6 text-oliva flex-shrink-0" aria-hidden="true" /> {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2 bg-papel rounded-card p-8 border border-linha">
          <p className="text-base text-cafe-suave mb-1">Fisioterapeuta</p>
          <p className="font-serif text-2xl font-semibold text-oliva-musgo mb-1">Jéssica Godoi</p>
          <p className="text-base text-cafe-suave mb-6">CREFITO-3/368575-F</p>
          <p className="font-bold text-oliva-musgo text-lg mb-3">Onde atendo</p>
          <div className="flex flex-wrap gap-3">
            {["Cambuí", "Sousas"].map((b) => (
              <span key={b} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-oliva-clara text-oliva-musgo font-bold text-lg">
                <MapPin className="h-5 w-5 text-oliva" aria-hidden="true" /> {b}
              </span>
            ))}
          </div>
          <p className="text-base text-cafe-suave mt-3">Campinas – SP</p>
        </div>
      </section>

      {/* 8. CHAMADA FINAL */}
      <Curva cor="fill-oliva" />
      <section className="tex-veludo-oliva text-aveia -mt-px">
        <div className="max-w-3xl mx-auto px-4 md:px-6 py-16 md:py-20 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold leading-tight mb-4 text-aveia">Vamos conversar?</h2>
          <p className="text-xl leading-relaxed text-oliva-clara mb-8">Me conte o que está acontecendo, com você ou com alguém da sua família, e eu explico como posso ajudar.</p>
          <BotaoWhatsApp placement="idosos_cta_final" tom="claro" grande evento="whatsapp" className="!text-oliva-musgo">
            <MessageCircle className="h-5 w-5" aria-hidden="true" /> Falar no WhatsApp
          </BotaoWhatsApp>
        </div>
      </section>
    </div>
  );
}
