import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, MapPin } from 'lucide-react';
import incontinenciaImg from '../assets/incontinencia-servico.webp';
import dorPelvicaImg from '../assets/dor-pelvica.webp';
import disfuncaoServicoImg from '../assets/disfunçao-servico.webp';
import prolapsoImg from '../assets/prolapso-servico.webp';
import domicilioImg from '../assets/domicilio-servico.webp';
import Logo from '../components/ui/Logo';
import {
  BotaoWhatsApp,
  Curva,
  ENDERECO,
  MAPA_URL,
  Rotulo,
  TituloSecao,
  usePageTitle,
} from '../components/ui/brand';
import posthog, { isPostHogConfigured } from '../posthog';

export const servicosPelvicos = [
  {
    id: 'dor-pelvica',
    title: 'Dor pélvica crônica e aguda',
    description:
      'Tratamento para dor pélvica crônica, dor na relação (dispareunia) e vulvodinia, com terapia manual, exercícios e educação, baseado em evidências.',
    image: dorPelvicaImg,
  },
  {
    id: 'incontinencia',
    title: 'Incontinência urinária e fecal',
    description:
      'Fisioterapia pélvica, o tratamento de primeira escolha para incontinência segundo diretrizes internacionais. Tratamento para incontinência urinária de esforço, urgência, mista e incontinência fecal, com exercícios, biofeedback e orientações personalizadas.',
    image: incontinenciaImg,
  },
  {
    id: 'prolapso-pelvico',
    title: 'Prolapso de órgãos pélvicos',
    description:
      'Fisioterapia para prolapso de bexiga, útero ou reto, com foco na redução dos sintomas por meio de treino do assoalho pélvico, educação e acompanhamento individualizado.',
    image: prolapsoImg,
  },
  {
    id: 'disfuncao-sexual',
    title: 'Disfunções sexuais femininas',
    description:
      'Abordagem fisioterapêutica para dor na relação (dispareunia), vaginismo, dificuldade de orgasmo, desejo sexual baixo e outras disfunções sexuais femininas. Tratamento humanizado, sigiloso e baseado em ciência.',
    image: disfuncaoServicoImg,
  },
  {
    id: 'atendimento-domiciliar',
    title: 'Fisioterapia pélvica em casa',
    description:
      'Fisioterapia pélvica no conforto da sua casa, em Campinas. Ideal para quem busca comodidade, privacidade e acompanhamento personalizado.',
    image: domicilioImg,
  },
];

const etapas = [
  {
    titulo: 'Avaliação inicial',
    texto:
      'Sua primeira consulta inclui uma conversa detalhada sobre seu histórico de saúde e o que você sente, seguida por uma avaliação física completa. Isso me ajuda a entender as causas dos seus sintomas e a montar um plano de tratamento personalizado.',
  },
  {
    titulo: 'Plano de tratamento personalizado',
    texto:
      'Com base na sua avaliação, monto um plano que combina técnicas como terapia manual, exercícios direcionados, biofeedback e educação, de acordo com as suas necessidades e objetivos.',
  },
  {
    titulo: 'Sessões de tratamento',
    texto:
      'As sessões colocam o plano em prática com terapia manual, exercícios guiados e acompanhamento do progresso. Ajusto as técnicas conforme a sua resposta.',
  },
  {
    titulo: 'Exercícios para casa e educação',
    texto:
      'Uma parte essencial do tratamento é aprender estratégias e exercícios para praticar em casa. Você recebe orientações claras para apoiar seu progresso entre as sessões.',
  },
  {
    titulo: 'Reavaliação e cuidado a longo prazo',
    texto:
      'Reavalio sua evolução regularmente e ajusto o plano. Conforme você progride, seguimos para uma fase de manutenção, com foco em prevenir que os sintomas voltem.',
  },
];

const perguntas = [
  {
    p: 'O que devo esperar durante minha primeira consulta?',
    r: 'Sua primeira consulta inclui uma conversa detalhada sobre seus sintomas e histórico, seguida por uma avaliação física. Explico o que encontrei e o plano de tratamento recomendado.',
  },
  {
    p: 'De quantas sessões precisarei?',
    r: 'O número de sessões varia conforme a sua condição, a gravidade e como seu corpo responde ao tratamento. Para incontinência e prolapso, as diretrizes recomendam pelo menos 3 meses de treino supervisionado. Depois da avaliação, explico a estimativa para o seu caso.',
  },
  {
    p: 'A fisioterapia pélvica é dolorosa?',
    r: 'O objetivo é reduzir a dor, não causá-la. Algumas técnicas podem causar um desconforto passageiro, especialmente em áreas sensíveis, mas o tratamento nunca deve ser excessivamente doloroso. Trabalho dentro do seu nível de conforto e ajusto a abordagem conforme o que você sente.',
  },
  {
    p: 'Preciso de encaminhamento para marcar uma consulta?',
    r: 'Não, o encaminhamento médico não é necessário para marcar uma consulta comigo. O atendimento é particular, com recibo. Para pedir reembolso, alguns planos de saúde exigem pedido médico: vale confirmar com o seu antes.',
  },
  {
    p: 'O que devo vestir para a consulta?',
    r: 'Use roupas confortáveis. A avaliação é sempre explicada antes e feita com o seu consentimento, respeitando seu conforto e privacidade.',
  },
];

const Pergunta: React.FC<{ p: string; r: string }> = ({ p, r }) => {
  const [aberta, setAberta] = useState(false);
  return (
    <div className="bg-papel border border-linha rounded-card">
      <button
        className="w-full flex items-center justify-between gap-4 text-left px-6 py-5 min-h-[56px]"
        onClick={() => setAberta((v) => !v)}
        aria-expanded={aberta}
      >
        <span className="font-serif text-[21px] leading-snug text-vinho-noite">{p}</span>
        <ChevronDown className={`shrink-0 text-vinho transition-transform ${aberta ? 'rotate-180' : ''}`} />
      </button>
      {aberta && <p className="px-6 pb-6 text-cafe-suave">{r}</p>}
    </div>
  );
};

const Services: React.FC = () => {
  usePageTitle(
    'Fisioterapia Pélvica no Cambuí · Jéssica Godoi Fisioterapia',
    'Fisioterapia pélvica para mulheres no Cambuí, Campinas: incontinência urinária, dor pélvica, dor na relação, prolapso. Atendimento particular, individualizado e baseado em evidências.'
  );

  const captureServiceDetailsOpened = () => {
    if (isPostHogConfigured) {
      posthog.capture('service_details_opened', { placement: 'services_page' });
    }
  };

  return (
    <div>
      {/* Topo */}
      <section className="tex-veludo text-aveia relative overflow-hidden pt-[96px] md:pt-[112px]">
        <Logo
          size={520}
          strokeWidth={1.2}
          className="absolute -right-24 -bottom-24 text-aveia/10 hidden md:block"
          title=""
        />
        <div className="container mx-auto px-4 md:px-6 py-20 md:py-32 relative">
          <div className="max-w-3xl">
            <Rotulo className="text-vinho-rose mb-4">Fisioterapia pélvica · Consultório no Cambuí</Rotulo>
            <h1 className="text-[42px] md:text-[72px] leading-[1.0] text-aveia mb-6">
              Fisioterapia pélvica para mulheres, com acolhimento e ciência
            </h1>
            <p className="text-xl text-aveia/90 mb-8 max-w-2xl">
              Atendimento particular e individualizado para escape de urina, dor pélvica, dor na relação, prolapso e outras
              questões que muitas vezes não se fala. Tudo explicado com calma, no seu tempo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <BotaoWhatsApp placement="pelvica_hero" tom="claro" grande />
              <a href="#tratamentos" className="inline-flex items-center justify-center rounded-full font-bold min-h-[52px] px-8 py-4 text-lg border-2 border-aveia/80 text-aveia hover:bg-aveia hover:text-vinho-noite transition-colors">
                Ver tratamentos
              </a>
            </div>
          </div>
        </div>
      </section>
      <Curva cor="fill-aveia" className="-mt-10 md:-mt-16 relative" />

      {/* Tratamentos */}
      <section id="tratamentos" className="py-20 md:py-28 scroll-mt-28">
        <div className="container mx-auto px-4 md:px-6">
          <TituloSecao
            rotulo="Cuidado individualizado"
            titulo="O que eu trato na fisioterapia pélvica"
            texto="Cada tratamento começa por uma avaliação completa e é ajustado ao que você sente e ao seu momento de vida."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {servicosPelvicos.map((s) => (
              <Link
                key={s.id}
                to={`/fisioterapia-pelvica/${s.id}`}
                onClick={captureServiceDetailsOpened}
                className="group bg-papel border border-linha rounded-card overflow-hidden flex flex-col hover:shadow-[0_10px_28px_rgba(94,31,40,0.12)] transition-shadow"
              >
                <div className="px-5 pt-5">
                  <div className="arco overflow-hidden bg-vinho-rose aspect-[4/3]">
                    <img src={s.image} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" />
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-[23px] leading-snug text-vinho-noite mb-3">{s.title}</h3>
                  <p className="text-cafe-suave flex-grow">{s.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 font-bold text-vinho underline decoration-2 underline-offset-[6px]">
                    Saiba mais <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <Curva cor="fill-vinho-rose" />
      <section className="bg-vinho-rose py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-6">
          <TituloSecao rotulo="Minha abordagem" titulo="Como é o tratamento" corTitulo="text-vinho-noite" />
          <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {etapas.map((e, i) => (
              <li key={e.titulo} className="bg-papel rounded-card p-6 md:p-7 flex flex-col gap-3">
                <span className="w-12 h-12 rounded-full bg-vinho text-aveia font-serif text-xl flex items-center justify-center">
                  {i + 1}
                </span>
                <h3 className="text-[22px] text-vinho-noite">{e.titulo}</h3>
                <p className="text-cafe-suave">{e.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Curva cor="fill-vinho-rose" invertida />

      {/* Perguntas */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-6">
          <TituloSecao rotulo="Perguntas comuns" titulo="Perguntas frequentes" centro />
          <div className="max-w-3xl mx-auto space-y-4">
            {perguntas.map((q) => (
              <Pergunta key={q.p} p={q.p} r={q.r} />
            ))}
          </div>
        </div>
      </section>

      {/* Chamada final */}
      <section className="pb-16 md:pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="tex-veludo rounded-[32px] text-aveia px-6 py-12 md:px-14 md:py-16 grid md:grid-cols-[1.4fr_1fr] gap-8 items-center">
            <div>
              <h2 className="text-[30px] md:text-[40px] leading-tight text-aveia mb-4">Ainda tem dúvidas? Vamos conversar.</h2>
              <p className="text-aveia/85 text-lg">Me chama no WhatsApp e conte o que você está sentindo. Respondo com calma.</p>
            </div>
            <div className="flex flex-col gap-4 md:items-end">
              <BotaoWhatsApp placement="pelvica_cta_final" tom="claro" grande />
              <a href={MAPA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-aveia/85 hover:text-aveia text-[16px]">
                <MapPin size={18} aria-hidden="true" /> {ENDERECO}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
