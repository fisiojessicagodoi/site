import React from 'react';
import { Check } from 'lucide-react';
import profileImg from '../../assets/jessica-perfil.jpg.webp';
import { CREFITO, FotoArco, LinkTexto, TituloSecao } from '../ui/brand';

const destaques = [
  'Graduada pela UFSCar e pós-graduada em Saúde da Mulher pelo CAISM-Unicamp',
  'Pesquisa e estudos em saúde da mulher desde 2019, com publicações científicas',
  'Avaliação e plano baseados nas diretrizes da ICS e da ABRAFISM',
  'Atendimento particular, individual e sem pressa',
];

/** Bloco "Quem cuida" da página inicial. */
const About: React.FC = () => (
  <section className="py-20 md:py-32">
    <div className="container mx-auto px-4 md:px-6 grid lg:grid-cols-[1fr_1.25fr] gap-12 lg:gap-16 items-center">
      <div className="max-w-sm w-full mx-auto px-3">
        <FotoArco src={profileImg} alt="Jéssica Godoi, fisioterapeuta" className="aspect-[4/5]" />
      </div>
      <div>
        <TituloSecao rotulo="Quem cuida" titulo="Cuidado individual, ciência e acolhimento" />
        <p className="text-lg text-cafe-suave mb-6 -mt-4">
          Escuto com calma, explico cada passo e monto um plano que faz sentido para a sua vida. Seja no consultório ou na sua
          casa, o cuidado é o mesmo: próximo, respeitoso e baseado em evidências.
        </p>
        <ul className="space-y-3 mb-8">
          {destaques.map((d) => (
            <li key={d} className="flex items-start gap-3">
              <span className="mt-1 w-6 h-6 rounded-full bg-vinho text-aveia flex items-center justify-center shrink-0">
                <Check size={15} aria-hidden="true" />
              </span>
              <span>{d}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
          <LinkTexto to="/sobre" className="text-vinho">Mais sobre mim</LinkTexto>
          <span className="text-[15px] text-cafe-suave">{CREFITO}</span>
        </div>
      </div>
    </div>
  </section>
);

export default About;
