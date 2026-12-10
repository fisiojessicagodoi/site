import React from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import jessicaPerfilImg from '../assets/jessica-perfil.jpg.webp';
import jessicaLivrosImg from '../assets/jessica-livros.jpg.webp';
import {
  BotaoWhatsApp,
  CREFITO,
  Curva,
  FotoArco,
  Rotulo,
  TituloSecao,
  usePageTitle,
} from '../components/ui/brand';

const formacao = [
  'Graduada em Fisioterapia pela UFSCar',
  'Pós-graduada em Saúde da Mulher pelo CAISM-Unicamp',
  'Certificação em Reabilitação do Assoalho Pélvico',
  'Pesquisadora em saúde da mulher desde 2019',
  'Publicações científicas nacionais e internacionais',
];

const pubmed = (titulo: string) => `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(titulo)}`;

const publicacoes = [
  {
    ano: '2025',
    titulo:
      'Adherence and self-efficacy of pregnant women to perform pelvic floor muscle training through a health education application: a feasibility study',
    autores: 'Angélico C, Dos Santos Sousa AJ, de Godoi Fernandes JG, da Costa Vilela I, Pereira Baldon VS, Driusso P',
    revista: 'Mhealth. 2025 Mar 14;11:17.',
    resumo:
      'Estudo sobre adesão e autoconfiança de gestantes ao fazer exercícios para o assoalho pélvico com a ajuda de um aplicativo educativo.',
  },
  {
    ano: '2023',
    titulo:
      'Development and validation of a prototype multimedia application to enhance health education on the pelvic floor muscles among pregnant and puerperal women in Brazil',
    autores: 'Dos Santos Sousa AJ, de Godoi Fernandes JG, Angélico C, Driusso P',
    revista: 'Mhealth. 2023 Apr 10;9:14.',
    resumo:
      'Pesquisa que resultou em um aplicativo de educação em saúde do assoalho pélvico para gestantes e puérperas.',
  },
  {
    ano: '2021',
    titulo: 'Reliability of the PERFECT scheme assessed by unidigital and bidigital vaginal palpation',
    autores: 'da Silva JB, de Godoi Fernandes JG, Caracciolo BR, Zanello SC, Sato TO, Driusso P',
    revista: 'Int Urogynecol J. 2021 Dec;32(12):3199-3207.',
    resumo: 'Estudo sobre métodos de avaliação da força dos músculos do assoalho pélvico.',
  },
];

const pilares = [
  {
    titulo: 'Cuidado personalizado',
    texto:
      'Ninguém é igual a ninguém. Monto o plano de tratamento a partir da sua condição, do seu histórico e da sua rotina, e ajusto sempre que preciso.',
  },
  {
    titulo: 'Educação',
    texto:
      'Explico o porquê de cada exercício e de cada técnica. Entender o próprio corpo ajuda a seguir o tratamento e a cuidar de si no dia a dia.',
  },
  {
    titulo: 'Autonomia',
    texto:
      'Meu objetivo não é só tratar sintomas, mas dar ferramentas para você cuidar da sua saúde com independência e segurança, com estratégias que cabem na sua vida.',
  },
];

const About: React.FC = () => {
  usePageTitle(
    'Sobre a Jéssica Godoi · Jéssica Godoi Fisioterapia',
    'Jéssica Godoi, fisioterapeuta graduada pela UFSCar e pós-graduada em Saúde da Mulher pelo CAISM-Unicamp. Fisioterapia pélvica e fisioterapia geriátrica domiciliar em Campinas.'
  );

  return (
    <div>
      {/* Topo */}
      <section className="container mx-auto px-4 md:px-6 pt-8 pb-12 md:pt-14 md:pb-20 grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
        <div>
          <Rotulo className="text-vinho mb-4">Sobre mim</Rotulo>
          <h1 className="text-[42px] md:text-[72px] leading-[1.0] text-vinho-noite mb-6">
            Olá, eu sou a Jéssica.
          </h1>
          <p className="text-xl text-cafe-suave mb-5">
            Sou fisioterapeuta, graduada pela UFSCar e pós-graduada em Saúde da Mulher pelo CAISM-Unicamp. Minha trajetória une
            pesquisa científica, atendimento clínico e atualização constante.
          </p>
          <p className="text-lg text-cafe-suave mb-8">
            Atendo mulheres na fisioterapia pélvica, no meu consultório no Cambuí, e idosos na fisioterapia geriátrica domiciliar, no Cambuí e em
            Sousas. Nos dois cuidados, o que me move é o mesmo: escutar com calma, explicar com clareza e tratar cada pessoa de forma
            única, com respeito e privacidade.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 items-start">
            <BotaoWhatsApp placement="about_hero" grande />
          </div>
          <p className="text-[15px] text-cafe-suave mt-5">{CREFITO}</p>
        </div>
        <div className="max-w-sm w-full mx-auto lg:mr-0 px-3">
          <FotoArco src={jessicaPerfilImg} alt="Jéssica Godoi, fisioterapeuta" className="aspect-[4/5]" loading="eager" />
        </div>
      </section>

      {/* Os dois cuidados */}
      <section className="pb-12 md:pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <TituloSecao rotulo="O que eu faço" titulo="Dois cuidados, o mesmo jeito de cuidar" />
          <div className="grid md:grid-cols-2 gap-6">
            <Link to="/fisioterapia-pelvica" className="group rounded-card bg-vinho-rose p-7 md:p-9 hover:shadow-[0_10px_28px_rgba(94,31,40,0.14)] transition-shadow">
              <Rotulo className="text-vinho mb-3">Consultório · Cambuí</Rotulo>
              <h3 className="text-[28px] text-vinho-noite mb-3">Fisioterapia Pélvica</h3>
              <p className="text-cafe-suave mb-5">
                Para mulheres que convivem com dor, incontinência, prolapso ou disfunções sexuais, ou com sintomas pélvicos no pós-parto. Um espaço
                seguro para falar sobre saúde íntima.
              </p>
              <span className="font-bold text-vinho underline underline-offset-[6px] decoration-2">Conhecer <span aria-hidden="true">→</span></span>
            </Link>
            <Link to="/fisioterapia-idoso" className="group rounded-card bg-oliva-clara p-7 md:p-9 hover:shadow-[0_10px_28px_rgba(63,61,34,0.14)] transition-shadow">
              <Rotulo className="text-oliva mb-3">Em casa · Cambuí e Sousas</Rotulo>
              <h3 className="text-[28px] text-oliva-musgo mb-3">Fisioterapia Geriátrica Domiciliar</h3>
              <p className="text-cafe-suave mb-5">
                Para manter a autonomia, prevenir quedas e recuperar movimentos, no conforto e na segurança de casa. Para você ou para quem
                você cuida.
              </p>
              <span className="font-bold text-oliva-musgo underline underline-offset-[6px] decoration-2">Conhecer <span aria-hidden="true">→</span></span>
            </Link>
          </div>
        </div>
      </section>

      {/* Formação */}
      <Curva cor="fill-papel" />
      <section className="bg-papel py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-6 grid lg:grid-cols-[1fr_1.3fr] gap-12 items-center">
          <div className="max-w-sm w-full mx-auto px-3 order-2 lg:order-1">
            <FotoArco src={jessicaLivrosImg} alt="Jéssica Godoi com livros de fisioterapia" className="aspect-square" moldura="bg-azul-nevoa" />
          </div>
          <div className="order-1 lg:order-2">
            <TituloSecao rotulo="Formação" titulo="Ciência como base do cuidado" />
            <ul className="space-y-4">
              {formacao.map((f) => (
                <li key={f} className="flex items-start gap-3 text-lg">
                  <span className="mt-1 w-7 h-7 rounded-full bg-vinho text-aveia flex items-center justify-center shrink-0">
                    <Check size={16} aria-hidden="true" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <Curva cor="fill-papel" invertida />

      {/* Publicações */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-6">
          <TituloSecao
            rotulo="Produção científica"
            titulo="Publicações"
            texto="Alguns estudos de que participei, sobre educação em saúde e avaliação do assoalho pélvico."
            corRotulo="text-azul-profundo"
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {publicacoes.map((p) => (
              <article key={p.titulo} className="bg-papel border border-linha rounded-card p-6 md:p-7 flex flex-col">
                <span className="self-start rotulo !text-[11px] px-3 py-1.5 rounded-full bg-azul-nevoa text-azul-profundo mb-4">{p.ano}</span>
                <a href={pubmed(p.titulo)} target="_blank" rel="noopener noreferrer" className="font-serif text-[20px] leading-snug text-cafe hover:text-azul-profundo underline-offset-4 hover:underline mb-3">
                  {p.titulo}
                </a>
                <p className="text-[15px] text-cafe-suave mb-1">{p.autores}</p>
                <p className="text-[15px] italic text-cafe-suave mb-4">{p.revista}</p>
                <p className="text-[17px] text-cafe-suave mt-auto">{p.resumo}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pilares */}
      <section className="pb-12 md:pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <TituloSecao rotulo="Minha abordagem" titulo="Três pilares do meu atendimento" centro />
          <div className="grid gap-5 md:grid-cols-3">
            {pilares.map((p, i) => (
              <div key={p.titulo} className="bg-vinho-rose rounded-card p-7">
                <span className="w-12 h-12 rounded-full bg-vinho text-aveia font-serif text-xl flex items-center justify-center mb-4">{i + 1}</span>
                <h3 className="text-[23px] text-vinho-noite mb-2">{p.titulo}</h3>
                <p className="text-cafe-suave">{p.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chamada */}
      <section className="pb-16 md:pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="tex-veludo rounded-[32px] text-aveia px-6 py-12 md:px-14 md:py-14 flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
            <div>
              <h2 className="text-[28px] md:text-[36px] text-aveia mb-2">Vamos conversar?</h2>
              <p className="text-aveia/85">Me chama no WhatsApp e tire suas dúvidas antes de agendar.</p>
            </div>
            <BotaoWhatsApp placement="about_cta" tom="claro" grande />
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
