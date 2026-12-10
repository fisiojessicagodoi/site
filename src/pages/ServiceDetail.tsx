import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Check, ChevronDown } from 'lucide-react';
import incontinenciaImg from '../assets/incontinencia-servico.webp';
import dorPelvicaImg from '../assets/dor-pelvica.webp';
import disfuncaoServicoImg from '../assets/disfunçao-servico.webp';
import prolapsoImg from '../assets/prolapso-servico.webp';
import domicilioImg from '../assets/domicilio-servico.webp';
import { BotaoWhatsApp, Curva, Rotulo, usePageTitle } from '../components/ui/brand';
import { servicosPelvicos } from './Services';

type Servico = {
  title: string;
  description: string;
  longDescription?: string;
  image: string;
  benefits: string[];
  whatToExpect: string | string[];
  faqs: { question: string; answer: string }[];
};

const services = {
    'dor-pelvica': {
      title: 'Fisioterapia para Dor Pélvica Feminina',
      description: 'Tratamento para dor pélvica, incluindo dispareunia e neuralgia do pudendo. Abordagem baseada em evidências. Atendimento em Campinas e região.',
      image: dorPelvicaImg,
      benefits: [
        'Redução da dor pélvica',
        'Recuperação da função física',
        'Maior qualidade de vida',
                'Estratégias práticas de autocuidado',
        'Prevenção de recorrências'
      ],
      whatToExpect: 'Sua primeira consulta (60-90 minutos) é dedicada a uma avaliação detalhada para identificar as causas específicas da sua dor. Desenvolvo um plano personalizado que combina terapia manual, exercícios específicos e educação. Meu objetivo é reduzir a dor e dar autonomia no seu cuidado.',
      faqs: [
        {
          question: 'Quanto tempo leva para ver resultados?',
          answer: 'O tempo de resposta varia conforme a causa e a duração da sua dor. Algumas mulheres sentem alívio mais cedo; quadros mais complexos pedem um tratamento mais longo. Acompanho seu progresso de perto e ajusto o plano conforme necessário.'
        },
        {
          question: 'A terapia manual é desconfortável?',
          answer: 'Minha abordagem prioriza seu conforto. Embora algumas técnicas possam causar sensibilidade temporária, o tratamento nunca deve ser excessivamente doloroso. Trabalho dentro dos seus limites e uso técnicas suaves para minimizar o desconforto.'
        },
        {
          question: 'Precisarei continuar os exercícios por quanto tempo?',
          answer: 'A maioria das pacientes se beneficia de exercícios de manutenção após o tratamento ativo. Estes exercícios são essenciais para prevenir recorrências e manter os resultados. Oriento você sobre quais exercícios são mais importantes para seu caso específico.'
        }
      ]
    },
    'incontinencia': {
      title: 'Fisioterapia para Incontinência Urinária e Fecal',
      description: 'Tratamento para incontinência urinária e fecal, com treino do assoalho pélvico, treino vesical e orientações.',
      longDescription: 'A incontinência é uma condição comum entre mulheres, mas não precisa ser permanente. Meu programa de tratamento é personalizado e baseado em evidências científicas, combinando exercícios específicos, técnicas comportamentais e biofeedback quando necessário. O foco é o que faz diferença no seu dia a dia.',
      image: incontinenciaImg,
      benefits: [
        'Melhora do controle da bexiga',
        'Redução da urgência urinária',
        'Fortalecimento do assoalho pélvico',
        'Técnicas de gerenciamento da bexiga',
        'Exercícios personalizados',
        'Orientação sobre hábitos de vida'
      ],
      whatToExpect: [
        'Avaliação completa do assoalho pélvico',
        'Plano de tratamento individualizado',
        'Técnicas de biofeedback',
        'Exercícios específicos para seu caso',
        'Orientação sobre hábitos de vida',
        'Acompanhamento contínuo do progresso'
      ],
      faqs: [
        {
          question: 'Qual a eficácia do tratamento?',
          answer: 'A fisioterapia é o tratamento de primeira escolha para incontinência urinária, recomendado por diretrizes internacionais. Em revisões Cochrane, mulheres que fizeram o treino tiveram bem mais chance de relatar cura ou melhora do que as que não fizeram tratamento.'
        },
        {
          question: 'Quanto tempo leva para ver resultados?',
          answer: 'As diretrizes recomendam pelo menos 3 meses de treino supervisionado, que é o tempo que os músculos do assoalho pélvico precisam para ganhar força. Muitas mulheres percebem mudanças antes disso.'
        },
        {
          question: 'A incontinência tem cura?',
          answer: 'Muitas mulheres deixam de ter perdas e outras passam a ter bem menos episódios. O resultado depende da causa específica, gravidade e compromisso com o tratamento. Durante a avaliação, discutimos expectativas realistas para seu caso.'
        }
      ]
    },
    'prolapso-pelvico': {
      title: 'Tratamento para Prolapso de Órgãos Pélvicos',
      description: 'Fisioterapia para prolapso de bexiga, útero ou reto. Tratamento com exercícios, educação e acompanhamento individualizado. Atendimento em Campinas e região.',
      longDescription: 'O prolapso pélvico é uma condição que afeta muitas mulheres, causando desconforto e impactando sua qualidade de vida. Meu tratamento é focado em reabilitação do assoalho pélvico, com exercícios personalizados e estratégias preventivas. Trabalho para melhorar seu conforto e função, sempre respeitando seu ritmo e necessidades.',
      image: prolapsoImg,
      benefits: [
        'Redução do desconforto pélvico',
        'Melhora dos sintomas de peso e pressão',
        'Alívio de sintomas urinários e intestinais',
        'Orientação para proteger o assoalho pélvico no dia a dia',
        'Orientação para atividades seguras',
        'Maior qualidade de vida'
      ],
      whatToExpect: 'Sua primeira consulta (60-90 minutos) é dedicada a uma avaliação detalhada do seu assoalho pélvico e fatores de risco. Desenvolvo um plano personalizado com exercícios específicos, orientações posturais e estratégias preventivas. Meu objetivo é reduzir os sintomas e melhorar seu conforto no dia a dia.',
      faqs: [
        {
          question: 'O que é prolapso pélvico?',
          answer: 'O prolapso ocorre quando órgãos como bexiga, útero ou reto descem de sua posição normal devido à fraqueza dos músculos de suporte. Isso pode causar sensação de peso, desconforto e alterações urinárias ou intestinais.'
        },
        {
          question: 'A fisioterapia realmente ajuda no prolapso?',
          answer: 'Sim. Diretrizes recomendam o treino supervisionado do assoalho pélvico como primeira opção para prolapso com sintomas. Num grande ensaio clínico, ele reduziu os sintomas em um ano.'
        },
        {
          question: 'Vou precisar de cirurgia?',
          answer: 'Nem todos os casos de prolapso exigem cirurgia. Em muitos casos, a fisioterapia ajuda a controlar os sintomas. A decisão é individualizada e, se necessário, trabalho em conjunto com sua equipe médica.'
        },
        {
          question: 'Posso praticar atividade física?',
          answer: 'Sim! Com orientação adequada, você pode manter uma vida ativa. Ensino quais atividades são seguras e como proteger o assoalho pélvico durante exercícios e tarefas diárias.'
        }
      ]
    },
    'disfuncao-sexual': {
      title: 'Fisioterapia para Disfunções Sexuais Femininas',
      description: 'Tratamento para dor na relação (dispareunia), vaginismo, vulvodinia e dificuldade de orgasmo. Abordagem baseada em evidências científicas. Atendimento em Campinas e região.',
      longDescription: 'Entendo que questões de saúde sexual podem impactar significativamente sua qualidade de vida. Por isso, ofereço um tratamento individualizado para condições como dispareunia (dor durante a relação), vaginismo, vulvodinia e dificuldade de orgasmo. Minha abordagem combina técnicas de terapia manual, exercícios específicos e educação, sempre com base em evidências científicas. O ambiente é acolhedor e totalmente sigiloso, garantindo sua privacidade e conforto durante todo o processo.',
      image: disfuncaoServicoImg,
      benefits: [
        'Redução da dor durante a relação sexual',
        'Tratamento para vaginismo',
        'Recuperação da sensibilidade e função sexual',
        'Maior conforto e satisfação sexual',
        'Autoconhecimento e empoderamento',
        'Tratamento baseado em evidências científicas'
      ],
      whatToExpect: 'Sua primeira consulta (60-90 minutos) é dedicada a uma avaliação detalhada para identificar as causas específicas da sua condição. Desenvolvo um plano de tratamento personalizado que inclui terapia manual, exercícios específicos e orientações práticas. Sempre respeitando seu ritmo e conforto.',
      faqs: [
        {
          question: 'É comum sentir dor durante a relação sexual?',
          answer: 'A dor sexual afeta cerca de 15-20% das mulheres, mas isso não significa que seja normal. Na verdade, é um sinal de que algo precisa ser tratado. Identifico e trato as causas específicas, que podem incluir tensão muscular, aderências ou outras condições físicas tratáveis.'
        },
        {
          question: 'O que é vaginismo e como é o tratamento?',
          answer: 'O vaginismo é uma condição que causa contração involuntária dos músculos do assoalho pélvico, tornando a penetração dolorosa ou impossível. Meu tratamento é progressivo e personalizado, combinando técnicas de relaxamento, exercícios específicos e terapia manual. O avanço é no seu ritmo, e você controla cada etapa.'
        },
        {
          question: 'Como a fisioterapia ajuda com dificuldade de orgasmo?',
          answer: 'Minha abordagem foca em melhorar a função sexual através de exercícios específicos para os músculos do assoalho pélvico, técnicas de relaxamento e educação sobre anatomia. Estudos mostram que o treino do assoalho pélvico pode melhorar excitação e orgasmo, embora a evidência ainda seja limitada. Quando necessário, trabalho junto com terapia sexual.'
        },
        {
          question: 'Como é garantida minha privacidade?',
          answer: 'Sua privacidade é uma prioridade. Atendo em ambiente exclusivo e sigiloso, com horários reservados para garantir sua discrição. Todas as informações são mantidas em absoluto sigilo, seguindo as normas éticas da profissão.'
        }
      ]
    },
    'atendimento-domiciliar': {
      title: 'Fisioterapia Pélvica Domiciliar em Campinas',
      description: 'Atendimento no conforto da sua casa. Ideal para quem busca comodidade e privacidade. Atendimento em Campinas e região.',
      longDescription: 'Levo o atendimento até você, ideal para quem busca comodidade e privacidade sem sair de casa. Realizo avaliações, tratamentos e orientações de forma segura e acolhedora, adaptando o atendimento ao ambiente da casa. Indicado para pacientes com mobilidade reduzida, pós-operatório, mulheres no pós-parto com o bebê ainda pequeno ou quem prefere o conforto do lar.',
      image: domicilioImg,
      benefits: [
        'Conforto e privacidade em casa',
        'Atendimento personalizado',
        'Ideal para mobilidade reduzida',
        'Continuidade do tratamento',
        'Horários flexíveis'
      ],
      whatToExpect: 'Sua primeira consulta domiciliar (60-90 minutos) é dedicada a uma avaliação completa e adaptação do tratamento ao seu espaço e necessidades. Meu objetivo é garantir conforto e segurança, com orientações detalhadas para seu autocuidado.',
      faqs: [
        {
          question: 'Quem pode se beneficiar do atendimento em casa?',
          answer: 'O atendimento domiciliar é ideal para pacientes com dificuldade de locomoção, pós-operatório, mulheres no pós-parto ou qualquer pessoa que prefira receber o cuidado em casa. Adapto o tratamento às suas necessidades específicas.'
        },
        {
          question: 'O que preciso preparar?',
          answer: 'Apenas um espaço reservado e confortável. Levo todos os materiais necessários e adapto o atendimento ao ambiente disponível, garantindo sua comodidade e segurança.'
        },
        {
          question: 'O atendimento em casa tem a mesma qualidade?',
          answer: 'Sim. O cuidado segue os mesmos critérios do consultório, com a vantagem de acontecer num ambiente familiar e confortável para você.'
        }
      ]
    }
  };
  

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

const ServiceDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const service = (services as Record<string, Servico>)[id ?? ''];

  usePageTitle(
    service ? `${service.title} · Jéssica Godoi Fisioterapia` : 'Tratamento não encontrado · Jéssica Godoi Fisioterapia',
    service?.description
  );

  if (!service) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-[34px] text-vinho-noite mb-4">Tratamento não encontrado</h1>
        <Link to="/fisioterapia-pelvica" className="font-bold text-vinho underline underline-offset-4">
          Ver todos os tratamentos de fisioterapia pélvica
        </Link>
      </div>
    );
  }

  const outros = servicosPelvicos.filter((s) => s.id !== id).slice(0, 3);

  return (
    <div>
      <section className="tex-veludo text-aveia pt-[96px] md:pt-[112px]">
        <div className="container mx-auto px-4 md:px-6 py-20 md:py-28 grid lg:grid-cols-[1.3fr_1fr] gap-10 items-center">
          <div>
            <Link
              to="/fisioterapia-pelvica"
              className="inline-flex items-center gap-2 text-aveia/85 hover:text-aveia mb-6 min-h-[44px] font-bold"
            >
              <ArrowLeft size={18} aria-hidden="true" /> Todos os tratamentos
            </Link>
            <Rotulo className="text-vinho-rose mb-4">Fisioterapia pélvica</Rotulo>
            <h1 className="text-[38px] md:text-[64px] leading-[1.02] text-aveia mb-6">{service.title}</h1>
            <p className="text-xl text-aveia/90 mb-8 max-w-2xl">{service.description}</p>
            <BotaoWhatsApp placement="service_detail" tom="claro" grande />
          </div>
          <div className="hidden lg:block px-6">
            <div className="arco overflow-hidden aspect-[4/5] bg-vinho-rose/20 border border-aveia/20">
              <img src={service.image} alt="" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>
      <Curva cor="fill-aveia" className="-mt-10 md:-mt-16 relative" />

      <section className="py-10 md:py-16">
        <div className="container mx-auto px-4 md:px-6 grid lg:grid-cols-[1.5fr_1fr] gap-10 lg:gap-16">
          <div className="prose prose-vinho max-w-leitura">
            {service.longDescription && <p className="text-xl">{service.longDescription}</p>}
            <h2>Como é a primeira consulta</h2>
            {Array.isArray(service.whatToExpect) ? (
              <ul>
                {service.whatToExpect.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : (
              <p>{service.whatToExpect}</p>
            )}
          </div>

          <aside className="bg-vinho-rose rounded-card p-6 md:p-8 h-fit">
            <h2 className="text-[24px] text-vinho-noite mb-5">O que o tratamento busca</h2>
            <ul className="space-y-3">
              {service.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <span className="mt-1 w-6 h-6 rounded-full bg-vinho text-aveia flex items-center justify-center shrink-0">
                    <Check size={15} aria-hidden="true" />
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <p className="text-[15px] text-cafe-suave mt-6">
              Cada caso é único: os objetivos são definidos com você depois da avaliação.
            </p>
          </aside>
        </div>
      </section>

      {service.faqs.length > 0 && (
        <section className="py-10 md:py-16">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-[30px] md:text-[36px] text-cafe mb-8 text-center">Perguntas frequentes</h2>
            <div className="max-w-3xl mx-auto space-y-4">
              {service.faqs.map((f) => (
                <Pergunta key={f.question} p={f.question} r={f.answer} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-10 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-[28px] text-cafe mb-6">Outros tratamentos</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {outros.map((s) => (
              <Link
                key={s.id}
                to={`/fisioterapia-pelvica/${s.id}`}
                className="bg-papel border border-linha rounded-card p-6 hover:shadow-[0_10px_28px_rgba(94,31,40,0.12)] transition-shadow"
              >
                <h3 className="text-[21px] text-vinho-noite mb-2">{s.title}</h3>
                <span className="font-bold text-vinho underline underline-offset-[6px] decoration-2">
                  Saiba mais <span aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="tex-veludo rounded-[32px] text-aveia px-6 py-12 md:px-14 md:py-14 flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
            <div>
              <h2 className="text-[28px] md:text-[36px] text-aveia mb-2">Vamos conversar sobre o seu caso?</h2>
              <p className="text-aveia/85">Me conte o que você está sentindo pelo WhatsApp.</p>
            </div>
            <BotaoWhatsApp placement="service_detail_cta" tom="claro" grande evento="whatsapp" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;
