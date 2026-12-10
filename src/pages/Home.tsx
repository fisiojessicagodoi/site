import React from 'react';
import { Link } from 'react-router-dom';
import heroImg from '../assets/jessica-livros.jpg.webp';
import pelvicaImg from '../assets/dor-pelvica.webp';
import idososImg from '../assets/fisioterapia-idoso-1.webp';
import About from '../components/sections/About';
import BlogCard from '../components/ui/BlogCard';
import Logo from '../components/ui/Logo';
import { artigos } from './ArticleDetail';
import { dataNum } from '../lib/datas';
import {
  BotaoWhatsApp,
  CREFITO,
  Curva,
  FotoArco,
  LinkTexto,
  Rotulo,
  TituloSecao,
  usePageTitle,
} from '../components/ui/brand';

const passos = [
  'Você chama no WhatsApp e conta o que está sentindo.',
  'Na primeira consulta, faço uma avaliação completa e explico tudo com calma.',
  'Montamos, junto com você, um plano de tratamento com objetivos claros.',
];

const Home: React.FC = () => {
  usePageTitle(
    'Jéssica Godoi · Fisioterapia Pélvica e Geriátrica em Campinas',
    'Fisioterapia pélvica para mulheres no Cambuí e fisioterapia geriátrica domiciliar no Cambuí e em Sousas, Campinas. Jéssica Godoi, fisioterapeuta pós-graduada, CREFITO-3/368575-F.'
  );

  const recentes = [...artigos].sort((a, b) => dataNum(b.date) - dataNum(a.date)).slice(0, 3);

  return (
    <div>
      {/* 1. Topo */}
      <section className="relative overflow-hidden">
        <Logo
          size={620}
          strokeWidth={1}
          title=""
          className="absolute -left-40 -bottom-40 text-vinho/[0.06] hidden lg:block pointer-events-none"
        />
        <div className="container mx-auto px-4 md:px-6 pt-8 pb-14 md:pt-14 md:pb-24 grid lg:grid-cols-[1.25fr_1fr] gap-12 items-center relative">
          <div className="animate-slideUp">
            <Rotulo className="text-vinho mb-5">Fisioterapia · Campinas</Rotulo>
            <h1 className="text-[40px] md:text-[58px] leading-[1.06] text-vinho-noite mb-6">
              Fisioterapia que acolhe, no consultório e em casa.
            </h1>
            <p className="text-xl text-cafe-suave mb-8 max-w-2xl">
              Sou a Jéssica Godoi, fisioterapeuta pós-graduada em saúde da mulher. Cuido de mulheres na fisioterapia pélvica, no meu
              consultório no Cambuí, e de idosos na fisioterapia geriátrica, na casa deles, no Cambuí e em Sousas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <BotaoWhatsApp placement="hero" grande />
              <a
                href="#atendimentos"
                className="inline-flex items-center justify-center rounded-full font-bold min-h-[52px] px-8 py-4 text-lg border-2 border-vinho text-vinho hover:bg-vinho hover:text-aveia transition-colors"
              >
                Conhecer os atendimentos
              </a>
            </div>
            <p className="text-[15px] text-cafe-suave mt-6">{CREFITO}</p>
          </div>
          <div className="max-w-md w-full mx-auto lg:mr-0 px-3">
            <FotoArco
              src={heroImg}
              alt="Jéssica Godoi, fisioterapeuta, sorrindo com livros de fisioterapia"
              className="aspect-[4/5]"
              imgClassName="object-[50%_30%]"
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* 2. Duas portas */}
      <section id="atendimentos" className="pb-14 md:pb-24 scroll-mt-28">
        <div className="container mx-auto px-4 md:px-6">
          <TituloSecao
            rotulo="Atendimentos"
            titulo="Dois cuidados, o mesmo acolhimento"
            texto="Escolha a porta certa para você ou para quem você cuida."
            centro
          />
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            <Link
              to="/fisioterapia-pelvica"
              className="group flex flex-col rounded-[28px] bg-vinho-rose overflow-hidden hover:shadow-[0_14px_34px_rgba(94,31,40,0.16)] transition-shadow"
            >
              <div className="px-6 pt-6 md:px-8 md:pt-8">
                <div className="arco overflow-hidden aspect-[16/10] bg-vinho/10">
                  <img src={pelvicaImg} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" />
                </div>
              </div>
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                <Rotulo className="text-vinho mb-3">Consultório · Cambuí</Rotulo>
                <h3 className="text-[30px] md:text-[34px] leading-tight text-vinho-noite mb-3">Fisioterapia Pélvica</h3>
                <p className="text-cafe-suave mb-6 flex-grow">
                  Para mulheres com escape de urina, dor na relação, dor pélvica, prolapso, ou na gestação e no pós-parto. Um espaço seguro
                  para falar do que muitas vezes não se fala.
                </p>
                <span className="self-start inline-flex items-center gap-2 rounded-full bg-vinho text-aveia font-bold px-6 min-h-[52px] group-hover:bg-vinho-noite transition-colors">
                  Conhecer a fisioterapia pélvica <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>

            <Link
              to="/fisioterapia-idoso"
              className="group flex flex-col rounded-[28px] bg-oliva-clara overflow-hidden hover:shadow-[0_14px_34px_rgba(63,61,34,0.16)] transition-shadow"
            >
              <div className="px-6 pt-6 md:px-8 md:pt-8">
                <div className="arco overflow-hidden aspect-[16/10] bg-oliva/10">
                  <img src={idososImg} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" />
                </div>
              </div>
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                <Rotulo className="text-oliva mb-3">Em casa · Cambuí e Sousas</Rotulo>
                <h3 className="text-[30px] md:text-[34px] leading-tight text-oliva-musgo mb-3">Fisioterapia Geriátrica Domiciliar</h3>
                <p className="text-cafe-suave mb-6 flex-grow">
                  Para manter a autonomia, prevenir quedas e recuperar movimentos depois de uma internação, sem sair de casa. Para você ou
                  para quem você cuida.
                </p>
                <span className="self-start inline-flex items-center gap-2 rounded-full bg-oliva text-aveia font-bold px-6 min-h-[52px] group-hover:bg-oliva-musgo transition-colors">
                  Conhecer o atendimento em casa <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Quem cuida */}
      <Curva cor="fill-papel" />
      <div className="bg-papel">
        <About />
      </div>
      <Curva cor="fill-papel" invertida />

      {/* 4. Como funciona */}
      <section className="py-14 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <TituloSecao rotulo="Como funciona" titulo="Do primeiro contato ao plano de tratamento" centro />
          <ol className="grid gap-5 md:grid-cols-3 max-w-5xl mx-auto">
            {passos.map((p, i) => (
              <li key={p} className="bg-papel border border-linha rounded-card p-7 flex flex-col items-center text-center gap-4">
                <span className="w-14 h-14 rounded-full bg-vinho-rose text-vinho font-serif text-2xl flex items-center justify-center">
                  {i + 1}
                </span>
                <p className="text-lg">{p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Conteúdo que ensina */}
      <Curva cor="fill-azul-nevoa" />
      <section className="bg-azul-nevoa py-14 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <TituloSecao
              rotulo="Conteúdo que ensina"
              titulo="Para entender melhor"
              texto="Artigos em linguagem simples, com as referências científicas de cada tema."
              corRotulo="text-azul-profundo"
              className="!mb-0"
            />
            <LinkTexto to="/blog" className="text-azul-profundo shrink-0">Ver todos os artigos</LinkTexto>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentes.map((a) => (
              <BlogCard key={a.id} id={a.id} title={a.title} excerpt={a.excerpt} date={a.date} readTime={a.readTime} category={a.category} />
            ))}
          </div>
        </div>
      </section>
      <Curva cor="fill-azul-nevoa" invertida />

      {/* 6. Chamada final */}
      <section className="py-14 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="tex-veludo rounded-[32px] text-aveia px-6 py-12 md:px-14 md:py-16 text-center relative overflow-hidden">
            <Logo size={300} strokeWidth={1.4} title="" className="absolute -right-16 -top-10 text-aveia/10 hidden md:block" />
            <h2 className="text-[32px] md:text-[44px] leading-tight text-aveia mb-4 relative">Vamos conversar?</h2>
            <p className="text-xl text-aveia/85 mb-8 relative">Me chama no WhatsApp e tire suas dúvidas antes de agendar.</p>
            <BotaoWhatsApp placement="home_cta_final" tom="claro" grande className="relative" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
