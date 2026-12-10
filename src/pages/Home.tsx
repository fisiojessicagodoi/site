import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import heroImg from '../assets/jessica-livros.jpg.webp';
import perfilImg from '../assets/jessica-perfil.jpg.webp';
import pelvicaImg from '../assets/dor-pelvica.webp';
import idososImg from '../assets/fisioterapia-idoso-1.webp';
import retratoImg from '../assets/profile.webp';
import formandaImg from '../assets/jessica-formanda2.jpg.webp';
import BlogCard from '../components/ui/BlogCard';
import Logo from '../components/ui/Logo';
import { artigos } from './ArticleDetail';
import { servicosPelvicos } from './Services';
import { dataNum } from '../lib/datas';
import {
  BotaoWhatsApp,
  CREFITO,
  LinkTexto,
  Rotulo,
  TituloSecao,
  WHATSAPP_URL,
  captureAppointment,
  usePageTitle,
} from '../components/ui/brand';

/** Botão em pílula com seta num círculo (estilo editorial). */
const BotaoSeta: React.FC<{
  href?: string;
  to?: string;
  children: React.ReactNode;
  tom?: 'vinho' | 'oliva' | 'claro';
  onClick?: () => void;
}> = ({ href, to, children, tom = 'vinho', onClick }) => {
  const cores =
    tom === 'claro'
      ? 'bg-aveia text-cafe hover:bg-papel'
      : tom === 'oliva'
        ? 'bg-oliva text-aveia hover:bg-oliva-musgo'
        : 'bg-vinho text-aveia hover:bg-vinho-noite';
  const circulo = tom === 'claro' ? 'bg-vinho text-aveia' : 'bg-aveia/15 text-aveia';
  const classe = `group inline-flex items-center gap-4 rounded-full font-bold pl-7 pr-2 min-h-[56px] text-[17px] transition-colors ${cores}`;
  const conteudo = (
    <>
      {children}
      <span
        className={`w-10 h-10 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1 ${circulo}`}
        aria-hidden="true"
      >
        →
      </span>
    </>
  );
  if (to) {
    return (
      <Link to={to} className={classe} onClick={onClick}>
        {conteudo}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classe} onClick={onClick}>
      {conteudo}
    </a>
  );
};

const fases = [
  { nome: 'Sintomas pélvicos no pós-parto', to: '/fisioterapia-pelvica', area: 'pelvica' },
  { nome: 'Escape de urina e intestino', to: '/fisioterapia-pelvica/incontinencia', area: 'pelvica' },
  { nome: 'Dor na relação e vaginismo', to: '/fisioterapia-pelvica/disfuncao-sexual', area: 'pelvica' },
  { nome: 'Prolapso pélvico', to: '/fisioterapia-pelvica/prolapso-pelvico', area: 'pelvica' },
  { nome: 'Idosos: equilíbrio, quedas e autonomia', to: '/fisioterapia-idoso', area: 'geriatria' },
];

const cuidadosGeriatria = [
  {
    titulo: 'Prevenção de quedas e equilíbrio',
    texto: 'Avaliação do equilíbrio e da casa, exercícios e ajustes simples no dia a dia para andar com mais segurança.',
  },
  {
    titulo: 'Recuperação após internação ou cirurgia',
    texto: 'Retomar força e movimentos depois de um período de cama, no ritmo de cada pessoa e sem sair de casa.',
  },
  {
    titulo: 'Força, mobilidade e autonomia',
    texto: 'Exercícios para levantar, caminhar e fazer as atividades do dia com mais independência.',
  },
];

const passos = [
  { titulo: 'O primeiro contato', texto: 'Você chama no WhatsApp e conta o que está sentindo. Eu tiro as dúvidas antes de qualquer agendamento.' },
  { titulo: 'A avaliação', texto: 'Na primeira consulta, escuto com calma, faço uma avaliação completa e explico tudo o que encontrei.' },
  { titulo: 'O plano', texto: 'Montamos juntos um plano de tratamento com objetivos claros e que caiba na sua rotina.' },
];

const galeria = [
  { src: perfilImg, alt: 'Jéssica Godoi sorrindo, segurando um livro' },
  { src: pelvicaImg, alt: '' },
  { src: retratoImg, alt: 'Jéssica Godoi, fisioterapeuta' },
  { src: idososImg, alt: '' },
  { src: formandaImg, alt: 'Jéssica Godoi na formatura' },
];

const Home: React.FC = () => {
  usePageTitle(
    'Jéssica Godoi · Fisioterapia Pélvica e Geriátrica em Campinas',
    'Fisioterapia pélvica para mulheres no Cambuí e fisioterapia geriátrica domiciliar no Cambuí e em Sousas, Campinas. Jéssica Godoi, fisioterapeuta pós-graduada, CREFITO-3/368575-F.'
  );
  const [aba, setAba] = useState<'pelvica' | 'geriatria'>('pelvica');
  const recentes = [...artigos].sort((a, b) => dataNum(b.date) - dataNum(a.date)).slice(0, 3);
  const pelvicos = servicosPelvicos.filter((s) => s.id !== 'atendimento-domiciliar');

  return (
    <div>
      {/* 1. Topo: título grande à esquerda, foto até a borda à direita */}
      <section className="relative lg:min-h-[100svh] flex items-center overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 pt-32 md:pt-40 pb-10 lg:pb-24 grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center w-full">
          <div className="relative z-10">
            <Rotulo className="text-vinho mb-7">Fisioterapia · Campinas</Rotulo>
            <h1 className="text-[46px] sm:text-[60px] md:text-[78px] xl:text-[92px] leading-[0.98] text-vinho-noite mb-8">
              Seu corpo merece ser <em>ouvido</em>, em cada fase da vida.
            </h1>
            <p className="text-lg md:text-xl text-cafe-suave mb-10 max-w-xl">
              Fisioterapia pélvica para mulheres, no consultório no Cambuí. Fisioterapia geriátrica (domiciliar), na casa de quem você
              cuida, no Cambuí e em Sousas.
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <BotaoSeta href={WHATSAPP_URL} onClick={() => captureAppointment('hero')}>
                Agendar pelo WhatsApp
              </BotaoSeta>
              <a href="#cuidados" className="font-bold text-vinho underline decoration-1 underline-offset-[8px] min-h-[44px] inline-flex items-center">
                Conhecer os atendimentos
              </a>
            </div>
            <p className="text-[15px] text-cafe-suave mt-10">
              Pós-graduada em Saúde da Mulher · CAISM-Unicamp &nbsp;·&nbsp; {CREFITO}
            </p>
          </div>
          <div className="lg:hidden">
            <img
              src={heroImg}
              alt="Jéssica Godoi, fisioterapeuta, sorrindo com livros de fisioterapia"
              className="w-full aspect-[4/5] object-cover object-[45%_30%] rounded-t-[999px] rounded-b-[28px]"
              loading="eager"
            />
          </div>
        </div>
        <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-[44%]">
          <img
            src={heroImg}
            alt="Jéssica Godoi, fisioterapeuta, sorrindo com livros de fisioterapia"
            className="w-full h-full object-cover object-[42%_40%] rounded-bl-[260px]"
            loading="eager"
          />
        </div>
      </section>

      {/* 2. Sobre: faixa de fotos + texto + marcos */}
      <section className="py-20 md:py-32" aria-label="Sobre">
        <div className="faixa-fotos flex gap-4 md:gap-5 overflow-x-auto snap-x px-4 md:px-6 xl:px-[max(1.5rem,calc((100vw-1280px)/2+1.5rem))]" data-sem-revelar>
          {galeria.map((f, i) => (
            <img
              key={i}
              src={f.src}
              alt={f.alt}
              loading="lazy"
              className="snap-start shrink-0 h-[280px] md:h-[380px] w-[230px] md:w-[400px] object-cover rounded-[22px]"
            />
          ))}
        </div>
        <div className="container mx-auto px-4 md:px-6 mt-16 md:mt-24 grid lg:grid-cols-[1.4fr_1fr] gap-14 lg:gap-24">
          <div data-revelar>
            <Rotulo className="text-vinho mb-6">Sobre</Rotulo>
            <p className="font-serif text-[26px] md:text-[34px] leading-[1.3] text-cafe" style={{ fontWeight: 360 }}>
              Sou a Jéssica Godoi. Uno <em>ciência</em>, escuta e um cuidado sem pressa. Cada atendimento é pensado para a sua história,
              o seu corpo e o seu momento de vida.
            </p>
            <div className="mt-10">
              <LinkTexto to="/sobre" className="text-vinho">Conhecer minha trajetória</LinkTexto>
            </div>
          </div>
          <dl className="grid gap-10 content-start">
            <div className="border-t border-linha pt-6">
              <dt className="font-serif italic text-[52px] md:text-[64px] leading-none text-vinho">2019</dt>
              <dd className="mt-3 text-cafe-suave">ano em que comecei a pesquisar saúde da mulher, com publicações científicas</dd>
            </div>
            <div className="border-t border-linha pt-6">
              <dt className="font-serif italic text-[52px] md:text-[64px] leading-none text-vinho">CAISM</dt>
              <dd className="mt-3 text-cafe-suave">pós-graduação em Saúde da Mulher pela Unicamp, depois da graduação na UFSCar</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 3. Para cada fase da vida: faixa rosé de ponta a ponta */}
      <section className="relative bg-vinho-rose overflow-hidden py-20 md:py-32">
        <Logo size={720} strokeWidth={0.8} title="" className="absolute -right-40 -bottom-56 text-vinho/[0.07] pointer-events-none" />
        <div className="container mx-auto px-4 md:px-6 relative grid lg:grid-cols-[1fr_1.1fr] gap-14 lg:gap-24 items-start">
          <div>
            <Rotulo className="text-vinho mb-6">Para quem é</Rotulo>
            <h2 className="text-[42px] md:text-[64px] leading-[1.02] text-vinho-noite mb-10">
              Cuidado para cada <em>fase da vida</em>
            </h2>
            <BotaoSeta href={WHATSAPP_URL} onClick={() => captureAppointment('home_fases')}>
              Agendar avaliação
            </BotaoSeta>
          </div>
          <ul className="border-t border-vinho/20">
            {fases.map((f) => (
              <li key={f.nome} className="border-b border-vinho/20" data-revelar>
                <Link
                  to={f.to}
                  className={`group flex items-center justify-between gap-6 py-6 md:py-7 font-serif text-[24px] md:text-[30px] leading-tight transition-colors ${
                    f.area === 'geriatria' ? 'text-oliva-musgo hover:text-oliva' : 'text-vinho-noite hover:text-vinho'
                  }`}
                  style={{ fontWeight: 380 }}
                >
                  {f.nome}
                  <span className="font-sans text-xl transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Cuidados, com abas */}
      <section id="cuidados" className="py-20 md:py-32 scroll-mt-28">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12 md:mb-16">
            <TituloSecao
              rotulo="Dois cuidados, o mesmo acolhimento"
              titulo={
                <>
                  Atendimentos
                </>
              }
              className="!mb-0"
            />
            <div className="flex flex-wrap gap-3" role="tablist" aria-label="Escolha a área">
              {(
                [
                  ['pelvica', 'Fisioterapia Pélvica'],
                  ['geriatria', 'Fisioterapia Geriátrica (domiciliar)'],
                ] as const
              ).map(([id, nome]) => (
                <button
                  key={id}
                  role="tab"
                  aria-selected={aba === id}
                  onClick={() => setAba(id)}
                  className={`rounded-[14px] px-5 min-h-[52px] font-bold text-[16px] border transition-colors ${
                    aba === id
                      ? id === 'geriatria'
                        ? 'bg-oliva text-aveia border-oliva'
                        : 'bg-vinho text-aveia border-vinho'
                      : 'bg-papel text-cafe-suave border-linha hover:border-cafe-suave'
                  }`}
                >
                  {nome}
                </button>
              ))}
            </div>
          </div>

          {aba === 'pelvica' ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5" data-sem-revelar>
              {pelvicos.map((s) => (
                <Link
                  key={s.id}
                  to={`/fisioterapia-pelvica/${s.id}`}
                  className="group bg-papel border border-linha rounded-[22px] p-7 flex flex-col hover:border-vinho/40 hover:shadow-[0_14px_34px_rgba(94,31,40,0.10)] transition-all"
                >
                  <span className="w-11 h-11 rounded-xl bg-vinho-rose text-vinho flex items-center justify-center mb-8">
                    <Logo size={26} />
                  </span>
                  <h3 className="rotulo !text-[14px] !tracking-[0.14em] text-vinho mb-4">{s.title}</h3>
                  <p className="text-[17px] text-cafe-suave line-clamp-4 flex-grow">{s.description}</p>
                  <span className="mt-6 font-bold text-vinho inline-flex items-center gap-2">
                    Saiba mais <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-5" data-sem-revelar>
              {cuidadosGeriatria.map((c) => (
                <Link
                  key={c.titulo}
                  to="/fisioterapia-idoso"
                  className="group bg-papel border border-linha rounded-[22px] p-7 flex flex-col hover:border-oliva/40 hover:shadow-[0_14px_34px_rgba(63,61,34,0.10)] transition-all"
                >
                  <span className="w-11 h-11 rounded-xl bg-oliva-clara text-oliva flex items-center justify-center mb-8">
                    <Logo size={26} />
                  </span>
                  <h3 className="rotulo !text-[14px] !tracking-[0.14em] text-oliva-musgo mb-4">{c.titulo}</h3>
                  <p className="text-[17px] text-cafe-suave flex-grow">{c.texto}</p>
                  <span className="mt-6 font-bold text-oliva-musgo inline-flex items-center gap-2">
                    Saiba mais <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. Foto de ponta a ponta com reflexão */}
      <section className="relative min-h-[640px] flex items-end md:items-center overflow-hidden">
        <img src={pelvicaImg} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover object-left" />
        <div
          className="absolute inset-0 md:hidden"
          style={{ background: 'linear-gradient(180deg, rgba(62,15,23,0) 0%, rgba(62,15,23,0.55) 35%, rgba(62,15,23,0.95) 70%)' }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              'linear-gradient(90deg, rgba(62,15,23,0.05) 0%, rgba(62,15,23,0.35) 45%, rgba(62,15,23,0.88) 75%, rgba(62,15,23,0.94) 100%)',
          }}
          aria-hidden="true"
        />
        <div className="container mx-auto px-4 md:px-6 relative py-16">
          <div className="md:ml-auto md:max-w-[480px] text-aveia" data-revelar>
            <p className="font-serif text-[28px] md:text-[36px] leading-[1.2] mb-6" style={{ fontWeight: 360 }}>
              Muita coisa que parece “normal” <em>tem tratamento</em>.
            </p>
            <p className="text-lg text-aveia/85 mb-8">
              Escape de urina, dor na relação, peso na vagina. São queixas comuns e cercadas de vergonha. Aqui, a gente fala disso com
              calma, sem julgamento e com base em evidências.
            </p>
            <BotaoSeta to="/fisioterapia-pelvica" tom="claro">
              Conhecer a fisioterapia pélvica
            </BotaoSeta>
          </div>
        </div>
      </section>

      {/* 6. Como funciona */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6 grid lg:grid-cols-[0.9fr_1.1fr] gap-14 lg:gap-24">
          <TituloSecao
            rotulo="Como funciona"
            titulo={
              <>
                Do primeiro contato ao <em>plano de tratamento</em>
              </>
            }
          />
          <ol className="border-t border-linha">
            {passos.map((p, i) => (
              <li key={p.titulo} className="grid grid-cols-[72px_1fr] md:grid-cols-[110px_1fr] gap-4 py-8 border-b border-linha">
                <span className="font-serif italic text-[40px] md:text-[52px] leading-none text-vinho">0{i + 1}</span>
                <div>
                  <h3 className="text-[22px] md:text-[26px] text-cafe mb-2">{p.titulo}</h3>
                  <p className="text-cafe-suave">{p.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. Conteúdo que ensina */}
      <section className="bg-azul-nevoa py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
            <TituloSecao
              rotulo="Conteúdo que ensina"
              titulo={
                <>
                  Para <em>entender</em> melhor
                </>
              }
              texto="Artigos em linguagem simples, com as referências científicas de cada tema."
              corRotulo="text-azul-profundo"
              corTitulo="text-azul-profundo"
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

      {/* 8. Chamada final */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-6">
          <div className="tex-veludo rounded-[36px] text-aveia px-6 py-16 md:px-16 md:py-24 relative overflow-hidden grid lg:grid-cols-[1.3fr_1fr] gap-10 items-end">
            <Logo size={420} strokeWidth={1} title="" className="absolute -right-24 -top-20 text-aveia/[0.08] hidden md:block" />
            <h2 className="text-[40px] md:text-[64px] leading-[1.02] text-aveia relative">
              Vamos <em>conversar</em>?
            </h2>
            <div className="relative">
              <p className="text-lg md:text-xl text-aveia/85 mb-8">Me chama no WhatsApp e tire suas dúvidas antes de agendar.</p>
              <BotaoWhatsApp placement="home_cta_final" tom="claro" grande />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
