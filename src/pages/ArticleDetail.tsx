import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Calendar, Clock, ArrowLeft, MessageCircle, RefreshCw } from 'lucide-react';
import BlogCard from '../components/ui/BlogCard';
import autoraImg from '../assets/jessica-perfil.jpg.webp';
import { BotaoWhatsApp, CREFITO, Curva, Rotulo, usePageTitle } from '../components/ui/brand';

/*
  ARTIGOS DO BLOG – revisados em 9/12/2026, com referências.
  Para adicionar o vídeo curto de um artigo: cole o link de incorporação do YouTube
  no campo "video" do artigo (ex.: 'https://www.youtube.com/embed/CODIGO'). Vazio = sem vídeo.
  Visual: o conteúdo educativo usa o azul da marca (azul-névoa, azul-sereno, azul-profundo); o botão de WhatsApp fica em vinho.
*/

export interface Artigo {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  updated: string;
  readTime: string;
  author: string;
  category: string;
  video: string;
  toc: { id: string; titulo: string }[];
  referencias: string[];
  content: string;
}

export const artigos: Artigo[] = [
  {
    "id": "treinamento-assoalho-pelvico",
    "title": "Exercícios para o Assoalho Pélvico: Como Começar com Segurança",
    "excerpt": "Como identificar os músculos do assoalho pélvico, quais tipos de contração existem e como encaixar o treino na rotina.",
    "date": "15 de junho de 2025",
    "updated": "9 de dezembro de 2026",
    "readTime": "5 min de leitura",
    "author": "Jéssica Godoi",
    "category": "Exercícios",
    "video": "",
    "toc": [
      {
        "id": "como-perceber-os-musculos",
        "titulo": "Como perceber os músculos"
      },
      {
        "id": "os-tipos-de-contracao",
        "titulo": "Os tipos de contração"
      },
      {
        "id": "encaixando-na-rotina",
        "titulo": "Encaixando na rotina"
      },
      {
        "id": "quando-procurar-ajuda",
        "titulo": "Quando procurar ajuda"
      }
    ],
    "referencias": [
      "Bump RC, Hurt WG, Fantl JA, Wyman JF. Assessment of Kegel pelvic muscle exercise performance after brief verbal instruction. Am J Obstet Gynecol. 1991;165(2):322-9.",
      "Dumoulin C, Cacciari LP, Hay-Smith EJC. Pelvic floor muscle training versus no treatment, or inactive control treatments, for urinary incontinence in women. Cochrane Database Syst Rev. 2018;10:CD005654.",
      "Hay-Smith EJC, Starzec-Proserpio M, Moller B, et al. Comparisons of approaches to pelvic floor muscle training for urinary incontinence in women. Cochrane Database Syst Rev. 2024;12:CD009508.",
      "National Institute for Health and Care Excellence. Urinary incontinence and pelvic organ prolapse in women: management (NG123). 2019."
    ],
    "content": "<p>Os músculos do assoalho pélvico (MAP) ficam na base da pelve, como uma rede entre o púbis e o cóccix. Eles ajudam a segurar urina, fezes e gases, sustentam bexiga, útero e reto e participam da função sexual. Treiná-los é o tratamento de primeira escolha para a incontinência urinária em mulheres.</p><h2 id=\"como-perceber-os-musculos\">Como perceber os músculos</h2><ul><li>Imagine que vai segurar um pum ou o xixi: a sensação é de \"fechar e elevar\" a região íntima, para dentro e para cima.</li><li>Glúteos, coxas e barriga ficam relaxados, e a respiração continua normal.</li><li>Depois de contrair, solte por completo. Relaxar faz parte do exercício.</li></ul><p><strong>Atenção:</strong> interromper o xixi não é exercício. Serve, no máximo, para perceber onde fica o músculo.</p><h2 id=\"os-tipos-de-contracao\">Os tipos de contração</h2><ul><li><strong>Sustentadas:</strong> contrair e manter por alguns segundos, treinando resistência.</li><li><strong>Rápidas:</strong> contrair e soltar com rapidez, treinando a resposta para tosse e espirro.</li><li><strong>Funcionais:</strong> contrair logo antes de tossir, espirrar, levantar da cadeira ou pegar peso.</li></ul><p>A quantidade de repetições, o tempo de cada contração e a posição dependem da avaliação. Uma revisão Cochrane de 2024 mostrou que o treino direto desses músculos melhora mais a qualidade de vida do que exercícios que não os trabalham diretamente.</p><h2 id=\"encaixando-na-rotina\">Encaixando na rotina</h2><ul><li>Associe o treino a algo que você já faz todo dia, como escovar os dentes.</li><li>Comece deitada e, com a evolução, treine sentada e em pé.</li><li>Diretrizes recomendam pelo menos 3 meses de treino supervisionado para ver o efeito completo.</li></ul><h2 id=\"quando-procurar-ajuda\">Quando procurar ajuda</h2><p>Procure uma avaliação se você não sente o músculo contrair, se tem perda de urina, sensação de peso, dor, ou se está no pós-parto. Num estudo clássico, só metade das mulheres fez a contração correta depois de uma explicação verbal.</p>"
  },
  {
    "id": "prolapso-pelvico-artigo",
    "title": "Prolapso Genital: Fatores de Risco e Como Prevenir",
    "excerpt": "O que aumenta o risco de prolapso e quais hábitos ajudam a proteger o assoalho pélvico ao longo da vida.",
    "date": "28 de maio de 2025",
    "updated": "9 de dezembro de 2026",
    "readTime": "5 min de leitura",
    "author": "Jéssica Godoi",
    "category": "Prolapso",
    "video": "",
    "toc": [
      {
        "id": "o-que-aumenta-o-risco",
        "titulo": "O que aumenta o risco"
      },
      {
        "id": "habitos-que-protegem",
        "titulo": "Hábitos que protegem"
      },
      {
        "id": "se-os-sintomas-ja-apareceram",
        "titulo": "Se os sintomas já apareceram"
      }
    ],
    "referencias": [
      "Hagen S, Stark D, Glazener C, et al. Individualised pelvic floor muscle training in women with pelvic organ prolapse (POPPY): a multicentre randomised controlled trial. Lancet. 2014;383(9919):796-806.",
      "National Institute for Health and Care Excellence. Urinary incontinence and pelvic organ prolapse in women: management (NG123). 2019."
    ],
    "content": "<p>O prolapso genital acontece quando bexiga, útero ou reto descem e fazem pressão na parede da vagina. Nem todo prolapso pode ser evitado, mas alguns fatores de risco podem ser controlados.</p><h2 id=\"o-que-aumenta-o-risco\">O que aumenta o risco</h2><ul><li>Gestação e partos vaginais, principalmente partos longos ou com fórceps</li><li>Envelhecimento e menopausa, com perda de força dos tecidos</li><li>Sobrepeso</li><li>Constipação crônica, com força repetida para evacuar</li><li>Tosse crônica, como em asma, bronquite ou tabagismo</li><li>Levantar peso com frequência no trabalho ou no dia a dia</li><li>Histórico familiar e cirurgias pélvicas anteriores</li></ul><h2 id=\"habitos-que-protegem\">Hábitos que protegem</h2><ul><li><strong>Tratar a constipação.</strong> Fibras, água, rotina e posição adequada no vaso (pés apoiados num banquinho) reduzem a força para evacuar.</li><li><strong>Contrair antes do esforço.</strong> Contrair o assoalho pélvico antes de tossir, espirrar ou pegar peso ajuda a proteger a região.</li><li><strong>Ajustar a forma de levantar peso:</strong> soltar o ar durante o esforço, sem prender a respiração.</li><li><strong>Manter um peso saudável</strong> e cuidar de tosses persistentes com o médico.</li><li><strong>Treinar os músculos do assoalho pélvico</strong>, principalmente depois do parto.</li></ul><h2 id=\"se-os-sintomas-ja-apareceram\">Se os sintomas já apareceram</h2><p>Sensação de peso ou de \"bola\" na vagina merece avaliação. Um ensaio clínico com mulheres com prolapso estágio I a III mostrou que o treino individualizado dos músculos do assoalho pélvico reduziu os sintomas em um ano, em comparação com orientações por escrito.</p>"
  },
  {
    "id": "exercicios-assoalho-pelvico",
    "title": "Exercícios para o Assoalho Pélvico: Por Que a Avaliação Individualizada Importa",
    "excerpt": "Nem todo problema do assoalho pélvico é fraqueza. Entenda por que a avaliação define se você precisa fortalecer, relaxar ou coordenar.",
    "date": "19 de maio de 2025",
    "updated": "9 de dezembro de 2026",
    "readTime": "5 min de leitura",
    "author": "Jéssica Godoi",
    "category": "Exercícios",
    "video": "",
    "toc": [
      {
        "id": "nem-todo-problema-e-fraqueza",
        "titulo": "Nem todo problema é fraqueza"
      },
      {
        "id": "erros-comuns-sem-orientacao",
        "titulo": "Erros comuns sem orientação"
      },
      {
        "id": "e-o-biofeedback",
        "titulo": "E o biofeedback?"
      },
      {
        "id": "quando-adaptar-ou-adiar",
        "titulo": "Quando adaptar ou adiar"
      }
    ],
    "referencias": [
      "Driusso P, Jorge CH, Sousa AJS, et al. A Brazilian Association of Women's Health Physical Therapy (ABRAFISM) guideline on the terminology of pelvic floor muscle function and assessment. Braz J Phys Ther. 2025;29(2):101173.",
      "Bump RC, Hurt WG, Fantl JA, Wyman JF. Assessment of Kegel pelvic muscle exercise performance after brief verbal instruction. Am J Obstet Gynecol. 1991;165(2):322-9.",
      "Fernandes ACNL, Jorge CH, Weatherall M, Ribeiro IV, Wallace SA, Hay-Smith EJC. Pelvic floor muscle training with feedback or biofeedback for urinary incontinence in women. Cochrane Database Syst Rev. 2025;3:CD009252."
    ],
    "content": "<p>Os exercícios para o assoalho pélvico parecem simples, mas o mesmo exercício pode ajudar uma mulher e piorar os sintomas de outra. Por isso, a avaliação vem antes do treino.</p><h2 id=\"nem-todo-problema-e-fraqueza\">Nem todo problema é fraqueza</h2><p>A diretriz brasileira da ABRAFISM organiza a avaliação dos músculos do assoalho pélvico em vários aspectos: se a mulher consegue contrair, se consegue relaxar, a força, a resistência e a coordenação. Algumas mulheres têm músculos fracos. Outras têm músculos que não relaxam bem, o que pode causar dor na relação, dor pélvica e dificuldade para urinar ou evacuar. Nesses casos, fazer mais contrações pode piorar.</p><h2 id=\"erros-comuns-sem-orientacao\">Erros comuns sem orientação</h2><ul><li>Contrair glúteos, coxas ou barriga no lugar do assoalho pélvico</li><li>Prender a respiração</li><li>Empurrar para baixo em vez de elevar, o que pode aumentar a perda de urina</li><li>Não relaxar entre as contrações</li></ul><p>Num estudo clássico, só metade das mulheres contraiu corretamente depois de uma explicação verbal, e uma em cada quatro fez um movimento que poderia piorar a incontinência.</p><h2 id=\"e-o-biofeedback\">E o biofeedback?</h2><p>O biofeedback mostra numa tela o que o músculo está fazendo. Pode ajudar a aprender, mas a revisão Cochrane de 2025 concluiu que somado ao treino faz pouca ou nenhuma diferença na qualidade de vida. O que mais pesa é um programa bem orientado e feito com regularidade.</p><h2 id=\"quando-adaptar-ou-adiar\">Quando adaptar ou adiar</h2><p>Infecções ou feridas na região, dor aguda sem diagnóstico e algumas condições neurológicas pedem avaliação médica antes do treino.</p>"
  },
  {
    "id": "prolapso-pelvico-artigo-2",
    "title": "Prolapso Genital: Como Identificar os Sinais e Quais São os Tratamentos",
    "excerpt": "Os sinais do prolapso, como ele é classificado e as opções de tratamento: fisioterapia, pessário e cirurgia.",
    "date": "28 de maio de 2025",
    "updated": "9 de dezembro de 2026",
    "readTime": "5 min de leitura",
    "author": "Jéssica Godoi",
    "category": "Prolapso",
    "video": "",
    "toc": [
      {
        "id": "sinais-mais-comuns",
        "titulo": "Sinais mais comuns"
      },
      {
        "id": "como-e-classificado",
        "titulo": "Como é classificado"
      },
      {
        "id": "opcoes-de-tratamento",
        "titulo": "Opções de tratamento"
      },
      {
        "id": "quando-procurar-ajuda",
        "titulo": "Quando procurar ajuda"
      }
    ],
    "referencias": [
      "Hagen S, Stark D, Glazener C, et al. Individualised pelvic floor muscle training in women with pelvic organ prolapse (POPPY): a multicentre randomised controlled trial. Lancet. 2014;383(9919):796-806.",
      "National Institute for Health and Care Excellence. Urinary incontinence and pelvic organ prolapse in women: management (NG123). 2019."
    ],
    "content": "<p>Muitas mulheres percebem o prolapso no banho, ao se secar ou ao sentir um peso no fim do dia. Saber reconhecer os sinais ajuda a procurar cuidado mais cedo.</p><h2 id=\"sinais-mais-comuns\">Sinais mais comuns</h2><ul><li>Sensação de \"bola\" ou de algo saindo pela vagina</li><li>Peso na pelve que piora em pé, depois de esforço ou no fim do dia</li><li>Dificuldade para começar a urinar ou sensação de não esvaziar a bexiga</li><li>Necessidade de apoiar a parede da vagina para evacuar</li><li>Desconforto na relação sexual</li></ul><h2 id=\"como-e-classificado\">Como é classificado</h2><p>O ginecologista avalia qual parede desceu (anterior, posterior ou apical) e até onde, em estágios de I a IV. O estágio orienta o tratamento, mas os sintomas e o incômodo da mulher pesam tanto quanto ele.</p><h2 id=\"opcoes-de-tratamento\">Opções de tratamento</h2><div class=\"tabela\"><table><thead><tr><th>Opção</th><th>Para quem</th></tr></thead><tbody><tr><td>Treino dos músculos do assoalho pélvico</td><td>Primeira opção para prolapso com sintomas, recomendada por diretrizes</td></tr><tr><td>Pessário vaginal</td><td>Mulheres que preferem evitar cirurgia ou aguardam o procedimento</td></tr><tr><td>Cirurgia</td><td>Prolapsos mais avançados ou quando o tratamento conservador não resolve</td></tr></tbody></table></div><p>Um ensaio clínico com 447 mulheres mostrou que cinco consultas de treino individualizado ao longo de 16 semanas reduziram os sintomas de prolapso em um ano. O objetivo da fisioterapia é reduzir os sintomas, não \"subir\" o órgão de volta.</p><h2 id=\"quando-procurar-ajuda\">Quando procurar ajuda</h2><p>Se percebeu um abaulamento ou sente peso na vagina, procure o ginecologista e a fisioterapia pélvica. As duas avaliações se completam.</p>"
  },
  {
    "id": "sindrome-rokitansky",
    "title": "Síndrome de Rokitansky: Acolhimento e Tratamento",
    "excerpt": "O que é a síndrome de Mayer-Rokitansky-Küster-Hauser, como é descoberta e como a fisioterapia pélvica ajuda no tratamento com dilatadores.",
    "date": "10 de junho de 2025",
    "updated": "9 de dezembro de 2026",
    "readTime": "4 min de leitura",
    "author": "Jéssica Godoi",
    "category": "Saúde Feminina",
    "video": "",
    "toc": [
      {
        "id": "como-costuma-ser-descoberta",
        "titulo": "Como costuma ser descoberta"
      },
      {
        "id": "o-impacto-emocional-e-real",
        "titulo": "O impacto emocional é real"
      },
      {
        "id": "tratamento",
        "titulo": "Tratamento"
      },
      {
        "id": "onde-entra-a-fisioterapia-pelvica",
        "titulo": "Onde entra a fisioterapia pélvica"
      }
    ],
    "referencias": [
      "American College of Obstetricians and Gynecologists. Committee Opinion No. 728: Müllerian agenesis: diagnosis, management, and treatment. Obstet Gynecol. 2018;131(1):e35-e42."
    ],
    "content": "<p>A síndrome de Mayer-Rokitansky-Küster-Hauser (MRKH) é uma condição rara, presente em cerca de 1 a cada 4.500 a 5.000 mulheres. A mulher nasce sem o útero e com a vagina curta ou ausente, mas tem ovários funcionando, mamas e pelos que se desenvolvem normalmente na puberdade.</p><h2 id=\"como-costuma-ser-descoberta\">Como costuma ser descoberta</h2><p>Na adolescência, quando a menstruação não vem (amenorreia primária), ou quando surge dificuldade nas primeiras tentativas de relação com penetração.</p><h2 id=\"o-impacto-emocional-e-real\">O impacto emocional é real</h2><p>O diagnóstico pode trazer dúvidas sobre feminilidade, sexualidade e maternidade. Apoio psicológico e conversa aberta fazem parte do tratamento desde o início.</p><h2 id=\"tratamento\">Tratamento</h2><p>O Colégio Americano de Obstetras e Ginecologistas recomenda a dilatação vaginal não cirúrgica como primeira opção para criar ou alongar a vagina. Ela é feita com dilatadores de tamanhos progressivos, em casa, depois de orientação detalhada. A cirurgia (neovagina) fica para casos selecionados.</p><h2 id=\"onde-entra-a-fisioterapia-pelvica\">Onde entra a fisioterapia pélvica</h2><ul><li>Ensinar a usar os dilatadores com conforto e segurança</li><li>Trabalhar o relaxamento dos músculos do assoalho pélvico durante a dilatação</li><li>Acompanhar a evolução e ajustar o plano</li><li>Apoiar o preparo e a recuperação quando há cirurgia</li></ul><p>O cuidado é sempre feito junto com o ginecologista e, de preferência, com acompanhamento psicológico. Você não está sozinha.</p>"
  },
  {
    "id": "incontinencia-urinaria-urgencia",
    "title": "Incontinência Urinária de Urgência: Sintomas, Causas e Tratamento",
    "excerpt": "Quando a urina escapa antes de chegar ao banheiro: o que é a incontinência de urgência e como o treino vesical e a fisioterapia ajudam.",
    "date": "01 de julho de 2025",
    "updated": "9 de dezembro de 2026",
    "readTime": "5 min de leitura",
    "author": "Jéssica Godoi",
    "category": "Incontinência Urinária",
    "video": "",
    "toc": [
      {
        "id": "sinais-mais-comuns",
        "titulo": "Sinais mais comuns"
      },
      {
        "id": "o-que-pode-contribuir",
        "titulo": "O que pode contribuir"
      },
      {
        "id": "tratamento",
        "titulo": "Tratamento"
      }
    ],
    "referencias": [
      "National Institute for Health and Care Excellence. Urinary incontinence and pelvic organ prolapse in women: management (NG123). 2019.",
      "Dumoulin C, Cacciari LP, Hay-Smith EJC. Pelvic floor muscle training versus no treatment, or inactive control treatments, for urinary incontinence in women. Cochrane Database Syst Rev. 2018;10:CD005654."
    ],
    "content": "<p>Na incontinência urinária de urgência, a urina escapa depois de uma vontade súbita e forte, antes de chegar ao banheiro. Ela faz parte da chamada bexiga hiperativa e costuma vir junto com idas frequentes ao banheiro e despertares à noite para urinar.</p><h2 id=\"sinais-mais-comuns\">Sinais mais comuns</h2><ul><li>Perder urina a caminho do banheiro ou ao destrancar a porta de casa</li><li>Gatilhos como ouvir água correndo ou lavar as mãos</li><li>Urinar muitas vezes, em pequenas quantidades</li><li>Planejar a rotina em função de onde há banheiro</li></ul><h2 id=\"o-que-pode-contribuir\">O que pode contribuir</h2><ul><li>Bexiga que contrai antes da hora</li><li>Menopausa, com mudanças nos tecidos da bexiga e da uretra</li><li>Cafeína, álcool e bebidas gaseificadas em excesso</li><li>Constipação</li><li>Infecção urinária, que precisa ser descartada pelo médico</li></ul><h2 id=\"tratamento\">Tratamento</h2><p>Diretrizes recomendam começar pelo <strong>treino vesical por pelo menos 6 semanas</strong>. Ele combina:</p><ul><li>Aumentar aos poucos o intervalo entre as idas ao banheiro</li><li>Técnicas para segurar a urgência: parar, respirar e fazer contrações rápidas do assoalho pélvico até a vontade diminuir</li><li>Treino dos músculos do assoalho pélvico, que também reduz os episódios de perda</li><li>Ajuste de líquidos e hábitos, com base no diário miccional</li></ul><p>Quando os sintomas continuam, o médico pode associar medicamentos. Fisioterapia e tratamento médico se complementam.</p>"
  },
  {
    "id": "incontinencia-urinaria-esforco",
    "title": "Incontinência Urinária de Esforço: Quando a Urina Escapa ao Tossir, Rir ou Pular",
    "excerpt": "Perda de urina ao tossir, espirrar ou fazer exercício é comum, mas não é normal. Veja por que acontece e o que a evidência diz sobre o tratamento.",
    "date": "02 de julho de 2025",
    "updated": "9 de dezembro de 2026",
    "readTime": "5 min de leitura",
    "author": "Jéssica Godoi",
    "category": "Incontinência Urinária",
    "video": "",
    "toc": [
      {
        "id": "por-que-acontece",
        "titulo": "Por que acontece"
      },
      {
        "id": "o-que-a-fisioterapia-oferece",
        "titulo": "O que a fisioterapia oferece"
      },
      {
        "id": "no-pos-parto",
        "titulo": "No pós-parto"
      }
    ],
    "referencias": [
      "Dumoulin C, Cacciari LP, Hay-Smith EJC. Pelvic floor muscle training versus no treatment, or inactive control treatments, for urinary incontinence in women. Cochrane Database Syst Rev. 2018;10:CD005654.",
      "Hay-Smith EJC, Starzec-Proserpio M, Moller B, et al. Comparisons of approaches to pelvic floor muscle training for urinary incontinence in women. Cochrane Database Syst Rev. 2024;12:CD009508.",
      "Woodley SJ, Lawrenson P, Boyle R, et al. Pelvic floor muscle training for preventing and treating urinary and faecal incontinence in antenatal and postnatal women. Cochrane Database Syst Rev. 2020;5:CD007471.",
      "National Institute for Health and Care Excellence. Urinary incontinence and pelvic organ prolapse in women: management (NG123). 2019."
    ],
    "content": "<p>Perder urina ao tossir, espirrar, rir, correr ou pegar peso é o sinal típico da incontinência urinária de esforço. É muito comum, principalmente depois da gestação, do parto e na menopausa. Comum, porém, não quer dizer normal, e tem tratamento.</p><h2 id=\"por-que-acontece\">Por que acontece</h2><p>No esforço, a pressão dentro da barriga aumenta. Se os músculos do assoalho pélvico e as estruturas que sustentam a uretra não respondem a tempo, a urina escapa. Gestação, parto vaginal, menopausa, sobrepeso, tosse crônica e esportes de impacto aumentam o risco.</p><h2 id=\"o-que-a-fisioterapia-oferece\">O que a fisioterapia oferece</h2><p>O treinamento dos músculos do assoalho pélvico é o tratamento de primeira linha. Nas revisões Cochrane, mulheres com incontinência de esforço que treinaram relataram cura cerca de oito vezes mais que as que não fizeram tratamento. Diretrizes recomendam um programa supervisionado de pelo menos 3 meses.</p><ul><li>Avaliação da força, da resistência e da coordenação dos músculos</li><li>Treino progressivo e individualizado</li><li>A \"contração antes do esforço\": contrair o assoalho pélvico logo antes de tossir ou levantar algo</li><li>Orientação para voltar ao exercício físico com segurança</li></ul><h2 id=\"no-pos-parto\">No pós-parto</h2><p>Perder urina nos meses depois do parto é comum, mas não é normal. O treino dos músculos do assoalho pélvico, com orientação, ajuda a tratar esses escapes.</p><p>Se os escapes fazem você evitar exercícios, risadas ou passeios, vale procurar uma avaliação.</p>"
  },
  {
    "id": "incontinencia-urinaria-mista",
    "title": "Incontinência Urinária Mista: Quando a Perda Vem no Esforço e na Urgência",
    "excerpt": "A incontinência mista junta perda aos esforços e por urgência. Entenda como o tratamento é organizado.",
    "date": "03 de julho de 2025",
    "updated": "9 de dezembro de 2026",
    "readTime": "4 min de leitura",
    "author": "Jéssica Godoi",
    "category": "Incontinência Urinária",
    "video": "",
    "toc": [
      {
        "id": "qual-componente-incomoda-mais",
        "titulo": "Qual componente incomoda mais?"
      },
      {
        "id": "como-e-o-tratamento",
        "titulo": "Como é o tratamento"
      },
      {
        "id": "e-se-nao-melhorar",
        "titulo": "E se não melhorar?"
      }
    ],
    "referencias": [
      "National Institute for Health and Care Excellence. Urinary incontinence and pelvic organ prolapse in women: management (NG123). 2019.",
      "Dumoulin C, Cacciari LP, Hay-Smith EJC. Pelvic floor muscle training versus no treatment, or inactive control treatments, for urinary incontinence in women. Cochrane Database Syst Rev. 2018;10:CD005654."
    ],
    "content": "<p>Na incontinência urinária mista, a mulher perde urina nas duas situações: ao fazer esforço (tossir, rir, pular) e depois de uma vontade súbita de urinar. É frequente na meia-idade e depois da menopausa.</p><h2 id=\"qual-componente-incomoda-mais\">Qual componente incomoda mais?</h2><p>Em geral, um dos dois pesa mais no dia a dia. O tratamento começa por ele, e o diário miccional ajuda a descobrir qual é: ele mostra em que situações a urina escapa.</p><h2 id=\"como-e-o-tratamento\">Como é o tratamento</h2><p>Diretrizes recomendam a fisioterapia como primeira linha, combinando:</p><ul><li><strong>Treino dos músculos do assoalho pélvico</strong> por pelo menos 3 meses, para a perda aos esforços</li><li><strong>Treino vesical</strong> por pelo menos 6 semanas, para a urgência</li><li><strong>Ajuste de hábitos:</strong> cafeína, volume e horário de líquidos, constipação</li></ul><p>O treino dos músculos do assoalho pélvico melhora sintomas e qualidade de vida em todos os tipos de incontinência, com evidência mais forte para a de esforço.</p><h2 id=\"e-se-nao-melhorar\">E se não melhorar?</h2><p>Quando a urgência predomina, o médico pode associar medicamentos. Se a perda aos esforços predomina e o tratamento conservador não basta, a cirurgia pode ser discutida, mas diretrizes recomendam conversar antes sobre o tratamento conservador e os medicamentos.</p>"
  },
  {
    "id": "diferenca-incontinencias",
    "title": "Diferença entre Incontinência de Urgência, Esforço e Mista",
    "excerpt": "Os três tipos principais de incontinência urinária, como diferenciá-los e por que isso muda o tratamento.",
    "date": "04 de julho de 2025",
    "updated": "9 de dezembro de 2026",
    "readTime": "4 min de leitura",
    "author": "Jéssica Godoi",
    "category": "Incontinência Urinária",
    "video": "",
    "toc": [
      {
        "id": "perguntas-que-ajudam-a-identificar",
        "titulo": "Perguntas que ajudam a identificar"
      },
      {
        "id": "o-diario-miccional",
        "titulo": "O diário miccional"
      },
      {
        "id": "o-que-todos-os-tipos-tem-em-comum",
        "titulo": "O que todos os tipos têm em comum"
      }
    ],
    "referencias": [
      "Dumoulin C, Cacciari LP, Hay-Smith EJC. Pelvic floor muscle training versus no treatment, or inactive control treatments, for urinary incontinence in women. Cochrane Database Syst Rev. 2018;10:CD005654.",
      "National Institute for Health and Care Excellence. Urinary incontinence and pelvic organ prolapse in women: management (NG123). 2019."
    ],
    "content": "<p>Saber qual é o tipo de perda muda o tratamento. São três tipos principais:</p><div class=\"tabela\"><table><thead><tr><th>Tipo</th><th>Quando a urina escapa</th><th>Primeira linha de tratamento</th></tr></thead><tbody><tr><td>Esforço</td><td>Ao tossir, espirrar, rir, pular ou pegar peso</td><td>Treino dos músculos do assoalho pélvico, por pelo menos 3 meses</td></tr><tr><td>Urgência</td><td>Depois de uma vontade súbita e forte, antes de chegar ao banheiro</td><td>Treino vesical, por pelo menos 6 semanas</td></tr><tr><td>Mista</td><td>Nas duas situações</td><td>Os dois juntos, começando pelo que incomoda mais</td></tr></tbody></table></div><h2 id=\"perguntas-que-ajudam-a-identificar\">Perguntas que ajudam a identificar</h2><ul><li>A urina escapa quando você tosse, espirra ou faz exercício?</li><li>Você sente uma vontade forte e às vezes não chega a tempo?</li><li>Quantas vezes vai ao banheiro durante o dia? E à noite?</li></ul><h2 id=\"o-diario-miccional\">O diário miccional</h2><p>Anotar por 3 dias os horários das idas ao banheiro, o que bebeu e os momentos de perda mostra padrões que a memória não pega. É a forma mais simples de confirmar o tipo de incontinência.</p><h2 id=\"o-que-todos-os-tipos-tem-em-comum\">O que todos os tipos têm em comum</h2><p>O treino dos músculos do assoalho pélvico melhora os sintomas e a qualidade de vida nos três tipos. Mulheres com qualquer tipo de incontinência que treinaram tiveram cerca de duas vezes mais chance de relatar cura ou melhora do que as que não fizeram tratamento.</p>"
  },
  {
    "id": "urgencia-miccional",
    "title": "Urgência Miccional: O Que É e Como Controlar a Vontade Súbita de Urinar",
    "excerpt": "A urgência é uma vontade súbita e difícil de adiar. Veja o passo a passo da técnica para segurar a urgência e quando procurar ajuda.",
    "date": "05 de julho de 2025",
    "updated": "9 de dezembro de 2026",
    "readTime": "4 min de leitura",
    "author": "Jéssica Godoi",
    "category": "Sintomas Urinários",
    "video": "",
    "toc": [
      {
        "id": "diferenca-entre-vontade-e-urgencia",
        "titulo": "Diferença entre vontade e urgência"
      },
      {
        "id": "tecnica-para-segurar-a-urgencia",
        "titulo": "Técnica para segurar a urgência"
      },
      {
        "id": "o-que-costuma-piorar",
        "titulo": "O que costuma piorar"
      },
      {
        "id": "tratamento",
        "titulo": "Tratamento"
      }
    ],
    "referencias": [
      "Haylen BT, de Ridder D, Freeman RM, et al. An International Urogynecological Association (IUGA)/International Continence Society (ICS) joint report on the terminology for female pelvic floor dysfunction. Neurourol Urodyn. 2010;29(1):4-20.",
      "National Institute for Health and Care Excellence. Urinary incontinence and pelvic organ prolapse in women: management (NG123). 2019."
    ],
    "content": "<p>Urgência miccional é uma vontade súbita e forte de urinar, difícil de adiar. Ela pode acontecer com ou sem perda de urina. Quando vem junto com idas frequentes ao banheiro e despertares à noite, faz parte da bexiga hiperativa.</p><h2 id=\"diferenca-entre-vontade-e-urgencia\">Diferença entre vontade e urgência</h2><p>A vontade normal vai aumentando aos poucos e pode ser adiada. A urgência chega de repente e dá a sensação de que não vai dar tempo.</p><h2 id=\"tecnica-para-segurar-a-urgencia\">Técnica para segurar a urgência</h2><p>Quando a vontade forte chegar, em vez de correr para o banheiro:</p><ol><li>Pare onde está. Se puder, sente.</li><li>Respire devagar algumas vezes.</li><li>Faça cinco ou seis contrações rápidas do assoalho pélvico.</li><li>Distraia a mente por alguns segundos.</li><li>Quando a vontade diminuir, vá ao banheiro com calma.</li></ol><p>Correr aumenta a pressão sobre a bexiga e a chance de perder urina. Com a prática, a bexiga aprende a aguardar mais.</p><h2 id=\"o-que-costuma-piorar\">O que costuma piorar</h2><p>Cafeína, álcool, refrigerantes, constipação, ansiedade e ir ao banheiro \"por via das dúvidas\" o tempo todo.</p><h2 id=\"tratamento\">Tratamento</h2><p>O treino vesical, que aumenta aos poucos o intervalo entre as idas ao banheiro, é a primeira linha recomendada por diretrizes, por pelo menos 6 semanas. Se houver dor, sangue na urina ou febre, procure primeiro o médico.</p>"
  },
  {
    "id": "hesitacao-miccional",
    "title": "Hesitação Miccional: Quando o Xixi Demora a Sair",
    "excerpt": "Demora para começar a urinar pode estar ligada à dificuldade de relaxar o assoalho pélvico. Veja causas e como a fisioterapia ajuda.",
    "date": "06 de julho de 2025",
    "updated": "9 de dezembro de 2026",
    "readTime": "4 min de leitura",
    "author": "Jéssica Godoi",
    "category": "Sintomas Urinários",
    "video": "",
    "toc": [
      {
        "id": "possiveis-causas",
        "titulo": "Possíveis causas"
      },
      {
        "id": "primeiro-o-medico",
        "titulo": "Primeiro, o médico"
      },
      {
        "id": "como-a-fisioterapia-ajuda",
        "titulo": "Como a fisioterapia ajuda"
      }
    ],
    "referencias": [
      "Haylen BT, de Ridder D, Freeman RM, et al. An International Urogynecological Association (IUGA)/International Continence Society (ICS) joint report on the terminology for female pelvic floor dysfunction. Neurourol Urodyn. 2010;29(1):4-20.",
      "Bø K, Frawley HC, Haylen BT, et al. An International Urogynecological Association (IUGA)/International Continence Society (ICS) joint report on the terminology for the conservative and nonpharmacological management of female pelvic floor dysfunction. Neurourol Urodyn. 2017;36(2):221-44."
    ],
    "content": "<p>Hesitação é a demora para começar a urinar, mesmo com a bexiga cheia. Às vezes vem com jato fraco, interrompido ou com a necessidade de fazer força.</p><h2 id=\"possiveis-causas\">Possíveis causas</h2><ul><li>Dificuldade de relaxar os músculos do assoalho pélvico na hora de urinar</li><li>Ansiedade, especialmente em banheiros públicos</li><li>Hábito de urinar com pressa ou fazendo força</li><li>Prolapso genital, que pode dobrar a uretra</li><li>Uso de alguns medicamentos ou alterações neurológicas</li></ul><h2 id=\"primeiro-o-medico\">Primeiro, o médico</h2><p>Como a hesitação pode ter causas que precisam de exames, como a medida do resíduo de urina depois de urinar, a investigação médica vem antes ou junto da fisioterapia.</p><h2 id=\"como-a-fisioterapia-ajuda\">Como a fisioterapia ajuda</h2><ul><li>Ensinar a perceber e relaxar o assoalho pélvico</li><li>Ajustar a postura no vaso: sentada, pés apoiados, tronco levemente inclinado para a frente</li><li>Respiração calma e abdominal durante a micção, sem empurrar</li><li>Tratar o prolapso associado, quando houver</li></ul><p><strong>Dica:</strong> dê tempo à bexiga. Sentar, respirar e esperar funciona melhor do que fazer força.</p>"
  },
  {
    "id": "esvaziamento-incompleto",
    "title": "Sensação de Esvaziamento Incompleto: Quando Parece que Ainda Ficou Urina",
    "excerpt": "Sentir que a bexiga não esvaziou nem sempre significa que sobrou urina. Veja as causas e como a avaliação esclarece.",
    "date": "07 de julho de 2025",
    "updated": "9 de dezembro de 2026",
    "readTime": "4 min de leitura",
    "author": "Jéssica Godoi",
    "category": "Sintomas Urinários",
    "video": "",
    "toc": [
      {
        "id": "por-que-acontece",
        "titulo": "Por que acontece"
      },
      {
        "id": "sensacao-nao-e-igual-a-residuo",
        "titulo": "Sensação não é igual a resíduo"
      },
      {
        "id": "como-a-fisioterapia-ajuda",
        "titulo": "Como a fisioterapia ajuda"
      }
    ],
    "referencias": [
      "Haylen BT, de Ridder D, Freeman RM, et al. An International Urogynecological Association (IUGA)/International Continence Society (ICS) joint report on the terminology for female pelvic floor dysfunction. Neurourol Urodyn. 2010;29(1):4-20.",
      "Hagen S, Stark D, Glazener C, et al. Individualised pelvic floor muscle training in women with pelvic organ prolapse (POPPY): a multicentre randomised controlled trial. Lancet. 2014;383(9919):796-806."
    ],
    "content": "<p>Sentir que a bexiga não esvaziou de verdade, e precisar voltar ao banheiro logo depois, é um sintoma incômodo e mais comum do que se imagina.</p><h2 id=\"por-que-acontece\">Por que acontece</h2><ul><li>O assoalho pélvico não relaxa totalmente durante a micção</li><li>Urinar com pressa ou interromper antes do fim</li><li>Prolapso da parede anterior da vagina (bexiga)</li><li>Constipação, que pressiona a bexiga</li><li>Em alguns casos, a bexiga realmente retém urina, o que precisa de investigação médica</li></ul><h2 id=\"sensacao-nao-e-igual-a-residuo\">Sensação não é igual a resíduo</h2><p>A sensação nem sempre corresponde a urina que ficou. Só um exame, como o ultrassom do resíduo pós-miccional, confirma se a bexiga esvaziou. Por isso, a avaliação médica faz parte do cuidado.</p><h2 id=\"como-a-fisioterapia-ajuda\">Como a fisioterapia ajuda</h2><ul><li>Posição adequada no vaso e tempo para esvaziar</li><li>Relaxamento do assoalho pélvico e respiração durante a micção</li><li>\"Dupla micção\": depois de urinar, levantar, mexer o quadril, sentar de novo e tentar mais uma vez</li><li>Tratamento do prolapso e da constipação, quando presentes</li></ul>"
  },
  {
    "id": "gotejamento-pos-miccional",
    "title": "Gotejamento Pós-Miccional: Quando Escorre Urina Depois de Terminar",
    "excerpt": "Algumas gotas de urina ao levantar do vaso? Veja as causas mais comuns em mulheres e ajustes simples que ajudam.",
    "date": "08 de julho de 2025",
    "updated": "9 de dezembro de 2026",
    "readTime": "4 min de leitura",
    "author": "Jéssica Godoi",
    "category": "Sintomas Urinários",
    "video": "",
    "toc": [
      {
        "id": "possiveis-causas-em-mulheres",
        "titulo": "Possíveis causas em mulheres"
      },
      {
        "id": "como-a-fisioterapia-ajuda",
        "titulo": "Como a fisioterapia ajuda"
      }
    ],
    "referencias": [
      "Haylen BT, de Ridder D, Freeman RM, et al. An International Urogynecological Association (IUGA)/International Continence Society (ICS) joint report on the terminology for female pelvic floor dysfunction. Neurourol Urodyn. 2010;29(1):4-20.",
      "Bø K, Frawley HC, Haylen BT, et al. An International Urogynecological Association (IUGA)/International Continence Society (ICS) joint report on the terminology for the conservative and nonpharmacological management of female pelvic floor dysfunction. Neurourol Urodyn. 2017;36(2):221-44."
    ],
    "content": "<p>É a perda de algumas gotas de urina logo depois de terminar de urinar, geralmente ao levantar do vaso. Causa desconforto, medo de cheiro e de marcar a roupa.</p><h2 id=\"possiveis-causas-em-mulheres\">Possíveis causas em mulheres</h2><ul><li>Urina que fica parada na vagina durante a micção e escorre ao levantar, mais comum quando as pernas ficam muito juntas ou com sobrepeso</li><li>Esvaziamento incompleto da bexiga</li><li>Prolapso genital</li><li>Mais raramente, alterações da uretra que precisam de avaliação médica</li></ul><h2 id=\"como-a-fisioterapia-ajuda\">Como a fisioterapia ajuda</h2><ul><li>Sentar bem no vaso, com as pernas um pouco afastadas e o tronco inclinado para a frente</li><li>Esperar alguns segundos depois do fim do jato e fazer uma contração leve do assoalho pélvico antes de levantar</li><li>Treinar os músculos do assoalho pélvico e a coordenação</li><li>Investigar e tratar prolapso e esvaziamento incompleto</li></ul><p>Se o gotejamento for frequente, vier com dor ou infecções de repetição, procure também o médico.</p>"
  },
  {
    "id": "diario-miccional",
    "title": "Diário Miccional: O Que É e Como Preencher",
    "excerpt": "Uma anotação simples de 3 dias que mostra o que a memória não pega e orienta todo o tratamento urinário.",
    "date": "09 de julho de 2025",
    "updated": "9 de dezembro de 2026",
    "readTime": "3 min de leitura",
    "author": "Jéssica Godoi",
    "category": "Sintomas Urinários",
    "video": "",
    "toc": [
      {
        "id": "o-que-anotar",
        "titulo": "O que anotar"
      },
      {
        "id": "por-quantos-dias",
        "titulo": "Por quantos dias"
      },
      {
        "id": "para-que-serve",
        "titulo": "Para que serve"
      }
    ],
    "referencias": [
      "National Institute for Health and Care Excellence. Urinary incontinence and pelvic organ prolapse in women: management (NG123). 2019."
    ],
    "content": "<p>O diário miccional é uma anotação simples, feita em casa, de tudo o que acontece com a sua bexiga durante alguns dias. É uma das ferramentas mais úteis da avaliação, porque mostra o que a memória não consegue.</p><h2 id=\"o-que-anotar\">O que anotar</h2><ul><li>Horário de cada vez que urinou, de dia e à noite</li><li>Quantidade de urina (com um copo medidor, quando for pedido)</li><li>O que e quanto bebeu, e em que horário</li><li>Episódios de urgência e de perda, e o que estava fazendo no momento</li></ul><h2 id=\"por-quantos-dias\">Por quantos dias</h2><p>Diretrizes recomendam pelo menos 3 dias, incluindo dias de trabalho e de folga.</p><h2 id=\"para-que-serve\">Para que serve</h2><ul><li>Diferenciar perda de esforço, de urgência ou mista</li><li>Mostrar se o problema é beber demais, beber de menos ou ir ao banheiro com muita frequência</li><li>Definir o ponto de partida do treino vesical</li><li>Acompanhar a melhora ao longo do tratamento</li></ul><p>Leve o diário na consulta. Ele é confidencial e serve só para planejar o seu cuidado.</p>"
  },
  {
    "id": "tempo-sem-urinar",
    "title": "Ficar Muito Tempo sem Urinar: Quais os Riscos para a Bexiga?",
    "excerpt": "Segurar o xixi por horas, todos os dias, sobrecarrega a bexiga. Veja o que acontece e como montar uma rotina mais saudável.",
    "date": "10 de julho de 2025",
    "updated": "9 de dezembro de 2026",
    "readTime": "3 min de leitura",
    "author": "Jéssica Godoi",
    "category": "Sintomas Urinários",
    "video": "",
    "toc": [
      {
        "id": "o-que-pode-acontecer",
        "titulo": "O que pode acontecer"
      },
      {
        "id": "nem-oito-nem-oitenta",
        "titulo": "Nem oito, nem oitenta"
      },
      {
        "id": "dicas-para-a-rotina",
        "titulo": "Dicas para a rotina"
      }
    ],
    "referencias": [
      "Bø K, Frawley HC, Haylen BT, et al. An International Urogynecological Association (IUGA)/International Continence Society (ICS) joint report on the terminology for the conservative and nonpharmacological management of female pelvic floor dysfunction. Neurourol Urodyn. 2017;36(2):221-44.",
      "National Institute for Health and Care Excellence. Urinary incontinence and pelvic organ prolapse in women: management (NG123). 2019."
    ],
    "content": "<p>Na correria do trabalho, muitas mulheres passam a manhã ou a tarde inteira sem ir ao banheiro. De vez em quando, isso não causa problema. Como hábito diário, pode sobrecarregar a bexiga.</p><h2 id=\"o-que-pode-acontecer\">O que pode acontecer</h2><ul><li>A bexiga fica muito distendida e pode esvaziar de forma incompleta</li><li>Urina parada por mais tempo favorece infecções em quem já tem tendência</li><li>A vontade fica tão forte que aparece urgência e, às vezes, perda</li><li>Para \"aguentar\", os músculos do assoalho pélvico ficam contraídos por horas, o que pode contribuir para dor e dificuldade de relaxar na hora de urinar</li></ul><h2 id=\"nem-oito-nem-oitenta\">Nem oito, nem oitenta</h2><p>O extremo oposto, ir ao banheiro \"por via das dúvidas\" o tempo todo, também atrapalha: a bexiga se acostuma a avisar com pouco volume. O ideal é respeitar a vontade quando ela aparece, sem adiar por horas e sem antecipar sem necessidade.</p><h2 id=\"dicas-para-a-rotina\">Dicas para a rotina</h2><ul><li>Aproveite pausas naturais do dia, como antes de reuniões ou do almoço</li><li>Beba água ao longo do dia, não tudo de uma vez</li><li>Evite usar a desidratação para \"não precisar ir ao banheiro\"</li><li>Se você evita banheiros públicos, converse sobre isso na avaliação: há estratégias para lidar com essa ansiedade</li></ul>"
  },
  {
    "id": "habitos-ruins-bexiga",
    "title": "Hábitos que Sobrecarregam a Bexiga e o Assoalho Pélvico",
    "excerpt": "Fazer força para urinar, urinar de cócoras e excesso de cafeína são alguns hábitos que pesam na saúde urinária.",
    "date": "11 de julho de 2025",
    "updated": "9 de dezembro de 2026",
    "readTime": "4 min de leitura",
    "author": "Jéssica Godoi",
    "category": "Sintomas Urinários",
    "video": "",
    "toc": [
      {
        "id": "por-onde-comecar",
        "titulo": "Por onde começar"
      }
    ],
    "referencias": [
      "National Institute for Health and Care Excellence. Urinary incontinence and pelvic organ prolapse in women: management (NG123). 2019.",
      "Bø K, Frawley HC, Haylen BT, et al. An International Urogynecological Association (IUGA)/International Continence Society (ICS) joint report on the terminology for the conservative and nonpharmacological management of female pelvic floor dysfunction. Neurourol Urodyn. 2017;36(2):221-44."
    ],
    "content": "<p>Pequenos hábitos do dia a dia mudam muito a forma como a bexiga funciona. Os mais comuns:</p><ul><li><strong>Fazer força para urinar.</strong> A urina deve sair com o assoalho pélvico relaxado. Empurrar sobrecarrega os músculos e os tecidos de sustentação.</li><li><strong>Urinar \"de cócoras\" sobre o vaso.</strong> Nessa posição os músculos não relaxam bem e a bexiga pode não esvaziar. Sentar com os pés apoiados ajuda.</li><li><strong>Ir ao banheiro \"por via das dúvidas\".</strong> Feito o tempo todo, ensina a bexiga a avisar com volumes cada vez menores.</li><li><strong>Excesso de café, álcool e refrigerante.</strong> Podem irritar a bexiga e aumentar a urgência.</li><li><strong>Beber pouca água.</strong> Urina muito concentrada também irrita a bexiga e favorece a constipação.</li><li><strong>Conviver com a constipação.</strong> O intestino cheio pressiona a bexiga, e a força para evacuar sobrecarrega o assoalho pélvico.</li><li><strong>Fumar.</strong> A tosse crônica aumenta a pressão sobre o assoalho pélvico.</li></ul><h2 id=\"por-onde-comecar\">Por onde começar</h2><p>Mudar esses hábitos faz parte do tratamento da urgência e da incontinência e costuma ser o primeiro passo recomendado. Escolha um ou dois para ajustar primeiro, como reduzir o café da tarde e sentar com os pés apoiados.</p><p>Se mesmo assim os sintomas continuam, uma avaliação ajuda a entender o que mais está acontecendo.</p>"
  },
  {
    "id": "constipacao-intestinal",
    "title": "Constipação Intestinal: Sintomas, Causas e Como a Fisioterapia Ajuda",
    "excerpt": "Constipação é mais do que evacuar pouco. Entenda a evacuação dissinérgica e o papel do biofeedback no tratamento.",
    "date": "12 de julho de 2025",
    "updated": "9 de dezembro de 2026",
    "readTime": "4 min de leitura",
    "author": "Jéssica Godoi",
    "category": "Intestino",
    "video": "",
    "toc": [
      {
        "id": "causas-mais-comuns",
        "titulo": "Causas mais comuns"
      },
      {
        "id": "dissinergia-o-que-e",
        "titulo": "Dissinergia: o que é"
      },
      {
        "id": "como-a-fisioterapia-ajuda",
        "titulo": "Como a fisioterapia ajuda"
      }
    ],
    "referencias": [
      "Wald A, Bharucha AE, Limketkai B, et al. ACG Clinical Guidelines: Management of Benign Anorectal Disorders. Am J Gastroenterol. 2021;116(10):1987-2008.",
      "Mearin F, Lacy BE, Chang L, et al. Bowel disorders. Gastroenterology. 2016;150(6):1393-1407."
    ],
    "content": "<p>Constipação é mais do que evacuar pouco. Inclui fezes duras, esforço para evacuar, sensação de que não saiu tudo e a necessidade de ajudar com a mão. Afeta muito mais mulheres que homens.</p><h2 id=\"causas-mais-comuns\">Causas mais comuns</h2><ul><li>Pouca fibra e pouca água na alimentação</li><li>Segurar a vontade de evacuar</li><li>Sedentarismo</li><li>Alterações hormonais e alguns medicamentos</li><li>Dificuldade de relaxar o assoalho pélvico na hora de evacuar (evacuação dissinérgica)</li></ul><h2 id=\"dissinergia-o-que-e\">Dissinergia: o que é</h2><p>Em parte das pessoas com constipação, os músculos que deveriam relaxar para as fezes saírem fazem o contrário e se contraem. Nesses casos, não adianta só aumentar fibras: é preciso reaprender o movimento.</p><h2 id=\"como-a-fisioterapia-ajuda\">Como a fisioterapia ajuda</h2><ul><li>Posição no vaso com os pés apoiados num banquinho e joelhos acima do quadril</li><li>Respiração e relaxamento do assoalho pélvico durante a evacuação, sem prender o ar</li><li>Biofeedback para a evacuação dissinérgica, com recomendação forte do Colégio Americano de Gastroenterologia</li><li>Rotina intestinal, orientação de fibras e água em conjunto com médico e nutricionista</li></ul><p>Constipação também sobrecarrega a bexiga e o assoalho pélvico, e por isso é tratada junto com sintomas urinários e prolapso.</p>"
  },
  {
    "id": "criterios-roma",
    "title": "Critérios de Roma IV: Como se Define a Constipação Funcional",
    "excerpt": "Os critérios usados no mundo todo para diagnosticar constipação funcional, explicados de forma simples.",
    "date": "13 de julho de 2025",
    "updated": "9 de dezembro de 2026",
    "readTime": "3 min de leitura",
    "author": "Jéssica Godoi",
    "category": "Intestino",
    "video": "",
    "toc": [
      {
        "id": "constipacao-funcional-segundo-roma-iv",
        "titulo": "Constipação funcional segundo Roma IV"
      },
      {
        "id": "por-que-isso-importa-para-a-fisioterapia",
        "titulo": "Por que isso importa para a fisioterapia"
      }
    ],
    "referencias": [
      "Mearin F, Lacy BE, Chang L, et al. Bowel disorders. Gastroenterology. 2016;150(6):1393-1407.",
      "Wald A, Bharucha AE, Limketkai B, et al. ACG Clinical Guidelines: Management of Benign Anorectal Disorders. Am J Gastroenterol. 2021;116(10):1987-2008."
    ],
    "content": "<p>Os Critérios de Roma são definidos por especialistas do mundo todo e usados para diagnosticar distúrbios intestinais funcionais. A versão atual, Roma IV, foi publicada em 2016.</p><h2 id=\"constipacao-funcional-segundo-roma-iv\">Constipação funcional segundo Roma IV</h2><p>O diagnóstico considera <strong>dois ou mais</strong> destes sinais, presentes em mais de um quarto das evacuações:</p><ul><li>Esforço para evacuar</li><li>Fezes endurecidas ou em bolinhas (tipos 1 e 2 da Escala de Bristol)</li><li>Sensação de evacuação incompleta</li><li>Sensação de bloqueio no reto ou no ânus</li><li>Necessidade de manobras com a mão para evacuar</li><li>Menos de três evacuações por semana</li></ul><p>Além disso:</p><ul><li>Fezes amolecidas são raras sem uso de laxante</li><li>Não há critérios suficientes para síndrome do intestino irritável</li><li>Os sintomas estão presentes nos últimos 3 meses, com início há pelo menos 6 meses</li></ul><h2 id=\"por-que-isso-importa-para-a-fisioterapia\">Por que isso importa para a fisioterapia</h2><p>Sinais como esforço, sensação de bloqueio e necessidade de ajudar com a mão podem indicar dificuldade de relaxar o assoalho pélvico na evacuação. Nesses casos, o treino de relaxamento e coordenação, com ou sem biofeedback, faz parte do tratamento.</p>"
  },
  {
    "id": "escala-bristol",
    "title": "Escala de Bristol: Como Avaliar as Fezes e a Saúde Intestinal",
    "excerpt": "Os 7 tipos de fezes da Escala de Bristol e o que cada um sugere sobre o funcionamento do intestino.",
    "date": "14 de julho de 2025",
    "updated": "9 de dezembro de 2026",
    "readTime": "3 min de leitura",
    "author": "Jéssica Godoi",
    "category": "Intestino",
    "video": "",
    "toc": [
      {
        "id": "como-usar",
        "titulo": "Como usar"
      },
      {
        "id": "quando-procurar-o-medico",
        "titulo": "Quando procurar o médico"
      }
    ],
    "referencias": [
      "Lewis SJ, Heaton KW. Stool form scale as a useful guide to intestinal transit time. Scand J Gastroenterol. 1997;32(9):920-4.",
      "Mearin F, Lacy BE, Chang L, et al. Bowel disorders. Gastroenterology. 2016;150(6):1393-1407."
    ],
    "content": "<p>A Escala de Bristol classifica as fezes em 7 tipos pelo formato. Foi criada na Universidade de Bristol, na Inglaterra, e o formato das fezes muda conforme o tempo que elas levam para passar pelo intestino.</p><div class=\"tabela\"><table><thead><tr><th>Tipo</th><th>Aparência</th><th>O que sugere</th></tr></thead><tbody><tr><td>1</td><td>Bolinhas duras e separadas</td><td>Trânsito lento, constipação</td></tr><tr><td>2</td><td>Formato de salsicha, com caroços</td><td>Trânsito lento, constipação</td></tr><tr><td>3</td><td>Salsicha com rachaduras na superfície</td><td>Padrão considerado normal</td></tr><tr><td>4</td><td>Salsicha ou cobra, lisa e macia</td><td>Padrão considerado ideal</td></tr><tr><td>5</td><td>Pedaços moles com bordas definidas</td><td>Tendência a trânsito rápido</td></tr><tr><td>6</td><td>Pedaços pastosos, bordas irregulares</td><td>Trânsito rápido</td></tr><tr><td>7</td><td>Líquidas, sem pedaços sólidos</td><td>Diarreia</td></tr></tbody></table></div><h2 id=\"como-usar\">Como usar</h2><p>Anote o tipo das fezes e a frequência por uma ou duas semanas. Esse registro ajuda a confirmar a constipação (pelos Critérios de Roma IV) e a acompanhar o efeito de mudanças na alimentação, na rotina e no tratamento.</p><h2 id=\"quando-procurar-o-medico\">Quando procurar o médico</h2><p>Sangue nas fezes, perda de peso sem explicação, mudança recente e persistente do hábito intestinal ou dor forte precisam de avaliação médica antes de qualquer outro tratamento.</p>"
  },
  {
    "id": "homenagem-dia-das-maes",
    "title": "O Cuidado que Aprendi com as Mulheres da Minha Vida: Uma Homenagem no Dia das Mães",
    "excerpt": "Uma homenagem às mulheres que me ensinaram a cuidar e que inspiraram minha escolha pela fisioterapia na saúde da mulher.",
    "date": "12 de maio de 2024",
    "updated": "9 de dezembro de 2026",
    "readTime": "3 min de leitura",
    "author": "Jéssica Godoi",
    "category": "Sobre mim",
    "video": "",
    "toc": [],
    "referencias": [],
    "content": "<p>Desde pequena, cresci cercada por mulheres fortes, generosas e acolhedoras. Lembro da minha avó ajudando vizinhas, amigas e familiares, sempre pronta a ouvir, aconselhar e oferecer um gesto de cuidado. Minha mãe seguiu o mesmo caminho, e esse exemplo se tornou parte de quem eu sou.</p><p>Foi essa inspiração que me levou à fisioterapia na saúde da mulher. Durante a graduação na Universidade Federal de São Carlos, mergulhei nos estudos e logo iniciei minha trajetória científica, com três iniciações científicas e meu primeiro artigo publicado ainda como estudante. Desde 2019, me dedico à pesquisa e ao atendimento em saúde da mulher, com três publicações científicas e pós-graduação na área.</p><p>O que mais me encanta na minha profissão é poder retribuir o cuidado que recebi e aprendi em casa. Atendo mulheres que, muitas vezes, passaram a vida inteira cuidando dos outros, dos filhos, da família, do trabalho, e que só agora encontram um espaço para olhar para si mesmas. Meu compromisso é oferecer um atendimento individualizado, baseado em ciência, acolhimento e respeito à história de cada uma.</p><p>Neste Dia das Mães, minha homenagem vai para todas as mulheres que cuidam, inspiram e transformam vidas, dentro e fora de casa. Que possamos, juntas, valorizar o autocuidado e reconhecer a força que existe em cada história.</p><p>Feliz Dia das Mães!</p>"
  },
  {
    "id": "dor-pelvica-cronica",
    "title": "Dor Pélvica Crônica: Causas e Caminhos para o Alívio",
    "excerpt": "Dor na pelve que dura 6 meses ou mais tem várias causas ao mesmo tempo. Veja como a fisioterapia participa do cuidado em equipe.",
    "date": "10 de maio de 2025",
    "updated": "9 de dezembro de 2026",
    "readTime": "5 min de leitura",
    "author": "Jéssica Godoi",
    "category": "Dor Pélvica",
    "video": "",
    "toc": [
      {
        "id": "causas-e-fatores-que-contribuem",
        "titulo": "Causas e fatores que contribuem"
      },
      {
        "id": "o-papel-da-fisioterapia",
        "titulo": "O papel da fisioterapia"
      }
    ],
    "referencias": [
      "American College of Obstetricians and Gynecologists. Practice Bulletin No. 218: Chronic pelvic pain. Obstet Gynecol. 2020;135(3):e98-e109.",
      "Abril-Coello R, Correyero-León M, Ceballos-Laita L, Jiménez-Barrio S. Benefits of physical therapy in improving quality of life and pain associated with endometriosis: a systematic review and meta-analysis. Int J Gynaecol Obstet. 2023;162(1):233-43."
    ],
    "content": "<p>Dor pélvica crônica é a dor no baixo ventre, na pelve ou no períneo que dura 6 meses ou mais. Pode ser contínua ou ir e vir, e costuma afetar o sono, o trabalho e a vida sexual.</p><h2 id=\"causas-e-fatores-que-contribuem\">Causas e fatores que contribuem</h2><p>Quase sempre há mais de um:</p><ul><li>Endometriose e adenomiose</li><li>Tensão e dor nos músculos do assoalho pélvico</li><li>Bexiga dolorosa, intestino irritável, infecções de repetição</li><li>Cirurgias, partos e traumas anteriores</li><li>Estresse, ansiedade e sono ruim, que aumentam a sensibilidade à dor</li></ul><h2 id=\"o-papel-da-fisioterapia\">O papel da fisioterapia</h2><p>Uma revisão sistemática com mulheres com endometriose mostrou que intervenções conservadoras, como exercício terapêutico, terapia manual e eletroterapia, melhoram a dor e a qualidade de vida.</p><p>O tratamento costuma incluir:</p><ul><li>Educação sobre como a dor funciona, o que reduz o medo e a tensão</li><li>Relaxamento e alongamento do assoalho pélvico, terapia manual quando indicada</li><li>Exercício físico gradual</li><li>Respiração e estratégias para as crises</li><li>Trabalho conjunto com ginecologista, psicólogo e outros profissionais</li></ul><p>Dor que dura meses merece investigação e cuidado em equipe. Você não precisa se acostumar com ela.</p>"
  },
  {
    "id": "atendimento-domiciliar-campinas",
    "title": "Fisioterapia Pélvica Domiciliar em Campinas: Como Funciona",
    "excerpt": "Como funciona a fisioterapia pélvica em casa, para quem é indicada e o que é preciso preparar.",
    "date": "25 de julho de 2025",
    "updated": "9 de dezembro de 2026",
    "readTime": "4 min de leitura",
    "author": "Jéssica Godoi",
    "category": "Atendimento",
    "video": "",
    "toc": [
      {
        "id": "para-quem-e-indicada",
        "titulo": "Para quem é indicada"
      },
      {
        "id": "como-funciona",
        "titulo": "Como funciona"
      },
      {
        "id": "o-que-preparar",
        "titulo": "O que preparar"
      },
      {
        "id": "atendimento-domiciliar-para-idosos",
        "titulo": "Atendimento domiciliar para idosos"
      }
    ],
    "referencias": [
      "Conselho Federal de Fisioterapia e Terapia Ocupacional. Resolução nº 565, de 9 de dezembro de 2022: normatiza a atuação do fisioterapeuta e da equipe de Fisioterapia na Atenção Domiciliar."
    ],
    "content": "<p>A fisioterapia pélvica também pode ser feita em casa, com a mesma avaliação e o mesmo plano de tratamento do consultório. A atenção domiciliar em fisioterapia é regulamentada pelo COFFITO e segue as mesmas regras de registro em prontuário e sigilo.</p><h2 id=\"para-quem-e-indicada\">Para quem é indicada</h2><ul><li>Mulheres no pós-parto, com o bebê ainda pequeno</li><li>Pós-operatório de cirurgias ginecológicas ou pélvicas</li><li>Dificuldade de locomoção ou de transporte</li><li>Idosas com perda de urina, prolapso ou risco de quedas</li><li>Quem prefere a privacidade de casa</li></ul><h2 id=\"como-funciona\">Como funciona</h2><ul><li>Avaliação completa na primeira visita</li><li>Plano adaptado ao espaço e à rotina da casa</li><li>Exercícios que podem ser feitos com o que você já tem</li><li>Orientações por escrito para os dias sem sessão</li></ul><h2 id=\"o-que-preparar\">O que preparar</h2><p>Um cômodo reservado, com uma cama, sofá ou colchonete e um pouco de privacidade. Os materiais necessários eu levo.</p><h2 id=\"atendimento-domiciliar-para-idosos\">Atendimento domiciliar para idosos</h2><p>Para idosos, com foco em equilíbrio, prevenção de quedas e reabilitação após internação, há uma página própria: <a href=\"/fisioterapia-idoso\">Fisioterapia Domiciliar para Idosos</a>.</p><p>O atendimento domiciliar é particular, com recibo para solicitar reembolso ao plano de saúde.</p>"
  },
  {
    "id": "fisioterapia-pelvica-campinas",
    "title": "Fisioterapia Pélvica em Campinas: Quando Procurar e Como Funciona",
    "excerpt": "Os principais motivos para procurar a fisioterapia pélvica e como são a avaliação e o tratamento.",
    "date": "24 de julho de 2025",
    "updated": "9 de dezembro de 2026",
    "readTime": "4 min de leitura",
    "author": "Jéssica Godoi",
    "category": "Atendimento",
    "video": "",
    "toc": [
      {
        "id": "quando-procurar",
        "titulo": "Quando procurar"
      },
      {
        "id": "como-e-a-avaliacao",
        "titulo": "Como é a avaliação"
      },
      {
        "id": "como-e-o-tratamento",
        "titulo": "Como é o tratamento"
      }
    ],
    "referencias": [
      "National Institute for Health and Care Excellence. Urinary incontinence and pelvic organ prolapse in women: management (NG123). 2019.",
      "Dumoulin C, Cacciari LP, Hay-Smith EJC. Pelvic floor muscle training versus no treatment, or inactive control treatments, for urinary incontinence in women. Cochrane Database Syst Rev. 2018;10:CD005654.",
      "Driusso P, Jorge CH, Sousa AJS, et al. A Brazilian Association of Women's Health Physical Therapy (ABRAFISM) guideline on the terminology of pelvic floor muscle function and assessment. Braz J Phys Ther. 2025;29(2):101173."
    ],
    "content": "<p>A fisioterapia pélvica cuida dos músculos do assoalho pélvico e das funções que eles participam: urinar, evacuar, sustentar os órgãos e a função sexual. Para várias condições, ela é o tratamento de primeira escolha.</p><h2 id=\"quando-procurar\">Quando procurar</h2><ul><li>Perda de urina ao tossir, rir, fazer exercício ou por urgência</li><li>Sensação de peso ou de \"bola\" na vagina</li><li>Dor na relação sexual, dificuldade de penetração ou dor pélvica</li><li>Constipação e dificuldade para evacuar</li><li>Sintomas pélvicos no pós-parto e recuperação de cirurgias ginecológicas</li><li>Menopausa, com mudanças urinárias ou sexuais</li></ul><h2 id=\"como-e-a-avaliacao\">Como é a avaliação</h2><ul><li>Conversa detalhada sobre sintomas, histórico e objetivos</li><li>Avaliação física, sempre explicada antes e com o seu consentimento</li><li>Avaliação da função dos músculos do assoalho pélvico, seguindo a diretriz da ABRAFISM</li><li>Questionários e diário miccional, quando indicados</li></ul><h2 id=\"como-e-o-tratamento\">Como é o tratamento</h2><p>Treino dos músculos do assoalho pélvico, treino vesical, terapia manual, educação e orientações para casa. Diretrizes internacionais recomendam pelo menos 3 meses de treino supervisionado para incontinência e prolapso, por isso o acompanhamento costuma levar algumas semanas a alguns meses.</p><p>O atendimento é particular, com recibo para reembolso, no consultório no Cambuí ou em domicílio.</p>"
  },
  {
    "id": "dispareunia-profundidade-superficie",
    "title": "Dispareunia Superficial e Profunda: Diferenças, Causas e Tratamento",
    "excerpt": "Dor na entrada da vagina ou no fundo da pelve? Saber onde dói ajuda a entender a causa e o tratamento.",
    "date": "26 de julho de 2025",
    "updated": "9 de dezembro de 2026",
    "readTime": "4 min de leitura",
    "author": "Jéssica Godoi",
    "category": "Dor na Relação",
    "video": "",
    "toc": [
      {
        "id": "por-que-a-dor-tende-a-continuar",
        "titulo": "Por que a dor tende a continuar"
      },
      {
        "id": "como-a-fisioterapia-ajuda",
        "titulo": "Como a fisioterapia ajuda"
      }
    ],
    "referencias": [
      "Morin M, Dumoulin C, Bergeron S, et al. Multimodal physical therapy versus topical lidocaine for provoked vestibulodynia: a multicenter, randomized trial. Am J Obstet Gynecol. 2021;224(2):189.e1-189.e12.",
      "Abril-Coello R, Correyero-León M, Ceballos-Laita L, Jiménez-Barrio S. Benefits of physical therapy in improving quality of life and pain associated with endometriosis: a systematic review and meta-analysis. Int J Gynaecol Obstet. 2023;162(1):233-43."
    ],
    "content": "<p>Dispareunia é a dor durante ou depois da relação sexual com penetração. Saber onde dói ajuda a entender a causa.</p><div class=\"tabela\"><table><thead><tr><th>Tipo</th><th>Onde dói</th><th>Causas mais comuns</th></tr></thead><tbody><tr><td>Superficial</td><td>Na entrada da vagina, logo no início da penetração</td><td>Vestibulodinia, ressecamento vaginal, tensão do assoalho pélvico, infecções e dermatoses</td></tr><tr><td>Profunda</td><td>No fundo da pelve, com penetração mais profunda ou em algumas posições</td><td>Endometriose, aderências, tensão do assoalho pélvico, alterações de órgãos pélvicos</td></tr></tbody></table></div><h2 id=\"por-que-a-dor-tende-a-continuar\">Por que a dor tende a continuar</h2><p>Depois de algumas experiências dolorosas, o corpo antecipa a dor e os músculos se contraem, o que aumenta a dor na próxima vez. Quebrar esse ciclo é parte do tratamento.</p><h2 id=\"como-a-fisioterapia-ajuda\">Como a fisioterapia ajuda</h2><ul><li>Avaliação cuidadosa, sempre com consentimento e no seu ritmo</li><li>Relaxamento e consciência do assoalho pélvico</li><li>Terapia manual e dessensibilização gradual</li><li>Orientação sobre lubrificantes, posições e comunicação com a parceria</li></ul><p>Na dor na entrada da vagina, um ensaio clínico mostrou que 10 semanas de fisioterapia multimodal reduziram mais a dor na relação do que lidocaína em pomada, com efeito mantido 6 meses depois. Na dor profunda ligada à endometriose, a fisioterapia melhora dor e qualidade de vida, junto com o tratamento ginecológico.</p>"
  },
  {
    "id": "dificuldade-orgasmo",
    "title": "Dificuldade para Atingir o Orgasmo: Causas e Caminhos",
    "excerpt": "Dificuldade de orgasmo quase sempre tem mais de um fator. Veja onde os músculos do assoalho pélvico entram e o que a evidência mostra.",
    "date": "27 de julho de 2025",
    "updated": "9 de dezembro de 2026",
    "readTime": "4 min de leitura",
    "author": "Jéssica Godoi",
    "category": "Sexualidade",
    "video": "",
    "toc": [
      {
        "id": "fatores-que-influenciam",
        "titulo": "Fatores que influenciam"
      },
      {
        "id": "onde-a-fisioterapia-ajuda",
        "titulo": "Onde a fisioterapia ajuda"
      }
    ],
    "referencias": [
      "Jorge CH, Bø K, Chiazuto Catai C, Oliveira Brito LG, Driusso P, Kolberg Tennfjord M. Pelvic floor muscle training as treatment for female sexual dysfunction: a systematic review and meta-analysis. Am J Obstet Gynecol. 2024;231(1):51-66.e1.",
      "Faucher S, Déry-Rouleau G, Bardin M, Morin M. Investigating the role of the pelvic floor muscles in sexual function and sexual response: a systematic review and meta-analysis. J Sex Med. 2024;21(3):217-39."
    ],
    "content": "<p>Ter dificuldade, demora ou ausência de orgasmo é comum e pode gerar frustração, culpa e impacto no relacionamento. Na maioria das vezes, há mais de um fator envolvido.</p><h2 id=\"fatores-que-influenciam\">Fatores que influenciam</h2><ul><li>Pouco conhecimento do próprio corpo e da anatomia do clitóris</li><li>Ansiedade, estresse, cansaço e preocupação com o desempenho</li><li>Dor na relação</li><li>Alterações hormonais e alguns medicamentos, como certos antidepressivos</li><li>Músculos do assoalho pélvico fracos, tensos ou com pouca percepção</li></ul><h2 id=\"onde-a-fisioterapia-ajuda\">Onde a fisioterapia ajuda</h2><p>Os músculos do assoalho pélvico participam da excitação e do orgasmo. Uma meta-análise de ensaios clínicos mostrou que o treino desses músculos pode melhorar excitação, orgasmo, satisfação e dor, mas a certeza da evidência ainda é baixa.</p><p>O cuidado inclui:</p><ul><li>Educação sobre anatomia e resposta sexual</li><li>Percepção, contração e relaxamento do assoalho pélvico</li><li>Tratamento da dor, quando houver</li><li>Encaminhamento para terapia sexual ou acompanhamento médico quando o fator principal não é muscular</li></ul>"
  },
  {
    "id": "desejo-sexual-baixo",
    "title": "Desejo Sexual Baixo: O Que Pode Estar Por Trás",
    "excerpt": "O desejo muda ao longo da vida. Veja os fatores que mais pesam e quando a fisioterapia pélvica pode ajudar.",
    "date": "28 de julho de 2025",
    "updated": "9 de dezembro de 2026",
    "readTime": "4 min de leitura",
    "author": "Jéssica Godoi",
    "category": "Sexualidade",
    "video": "",
    "toc": [
      {
        "id": "fatores-que-mais-pesam",
        "titulo": "Fatores que mais pesam"
      },
      {
        "id": "onde-entra-a-fisioterapia",
        "titulo": "Onde entra a fisioterapia"
      },
      {
        "id": "um-primeiro-passo",
        "titulo": "Um primeiro passo"
      }
    ],
    "referencias": [
      "American Psychiatric Association. Diagnostic and Statistical Manual of Mental Disorders. 5th ed. (DSM-5). 2013: Female sexual interest/arousal disorder.",
      "Jorge CH, Bø K, Chiazuto Catai C, Oliveira Brito LG, Driusso P, Kolberg Tennfjord M. Pelvic floor muscle training as treatment for female sexual dysfunction: a systematic review and meta-analysis. Am J Obstet Gynecol. 2024;231(1):51-66.e1."
    ],
    "content": "<p>O desejo muda ao longo da vida, e não existe um \"normal\" igual para todas. Ele se torna um problema quando a falta de interesse incomoda você.</p><h2 id=\"fatores-que-mais-pesam\">Fatores que mais pesam</h2><ul><li>Estresse, cansaço, depressão e ansiedade</li><li>Fases hormonais: pós-parto, amamentação, perimenopausa e menopausa</li><li>Alguns medicamentos, incluindo anticoncepcionais e antidepressivos, em parte das mulheres</li><li>Dor na relação: quando o sexo dói, o corpo perde a vontade</li><li>Questões de relacionamento, imagem corporal e experiências anteriores</li></ul><h2 id=\"onde-entra-a-fisioterapia\">Onde entra a fisioterapia</h2><p>O desejo é, antes de tudo, biopsicossocial. A fisioterapia pélvica ajuda quando há dor, ressecamento, perda de urina durante a relação ou pouca percepção do corpo, que costumam afastar a vontade. O cuidado é feito junto com ginecologista e psicólogo ou terapeuta sexual.</p><h2 id=\"um-primeiro-passo\">Um primeiro passo</h2><p>Observe se a falta de desejo começou junto com alguma mudança, como um parto, um medicamento novo, a menopausa ou dor. Essa informação ajuda muito na consulta.</p>"
  },
  {
    "id": "aderencia-clitoris",
    "title": "Aderência de Clitóris: O Que É, Sintomas e Quem Trata",
    "excerpt": "Quando a pele que cobre o clitóris gruda na glande. Veja os sintomas, os fatores associados e como é o cuidado.",
    "date": "29 de julho de 2025",
    "updated": "9 de dezembro de 2026",
    "readTime": "4 min de leitura",
    "author": "Jéssica Godoi",
    "category": "Saúde Feminina",
    "video": "",
    "toc": [
      {
        "id": "e-mais-comum-do-que-parece",
        "titulo": "É mais comum do que parece"
      },
      {
        "id": "sintomas-possiveis",
        "titulo": "Sintomas possíveis"
      },
      {
        "id": "fatores-associados",
        "titulo": "Fatores associados"
      },
      {
        "id": "quem-trata",
        "titulo": "Quem trata"
      }
    ],
    "referencias": [
      "Aerts L, Rubin RS, Randazzo M, Goldstein SW, Goldstein I. Retrospective study of the prevalence and risk factors of clitoral adhesions: women's health providers should routinely examine the glans clitoris. Sex Med. 2018;6(2):115-22."
    ],
    "content": "<p>A aderência de clitóris acontece quando a pele que cobre o clitóris (o prepúcio) gruda na glande, impedindo que ela fique totalmente exposta.</p><h2 id=\"e-mais-comum-do-que-parece\">É mais comum do que parece</h2><p>Num serviço de medicina sexual nos Estados Unidos, cerca de 1 em cada 4 mulheres avaliadas tinha algum grau de aderência. Muitas não sabiam, porque o clitóris raramente é examinado de rotina.</p><h2 id=\"sintomas-possiveis\">Sintomas possíveis</h2><ul><li>Dor ou ardência no clitóris (clitorodinia)</li><li>Acúmulo de secreção esbranquiçada sob o prepúcio</li><li>Alteração da sensibilidade ou do prazer</li><li>Desconforto ao toque ou na relação</li></ul><h2 id=\"fatores-associados\">Fatores associados</h2><p>Infecções por fungos e urinárias, líquen escleroso, trauma na região, baixa testosterona e dor na relação apareceram associados às aderências.</p><h2 id=\"quem-trata\">Quem trata</h2><p>O diagnóstico e o tratamento das aderências são médicos, com ginecologista ou especialista em medicina sexual. Dependendo do caso, incluem cremes ou um pequeno procedimento para soltar a pele.</p><p>A fisioterapia pélvica ajuda nos sintomas associados, como dor na relação e tensão do assoalho pélvico, e na educação sobre anatomia, higiene e autoexame. Se perceber alguma alteração, comente na consulta ginecológica.</p>"
  },
  {
    "id": "clitoris-prazer-feminino",
    "title": "Clitóris e Prazer Feminino: Anatomia e Autoconhecimento",
    "excerpt": "O clitóris é bem maior do que a parte visível e tem cerca de 10 mil fibras nervosas. Conhecer essa anatomia é parte da saúde sexual.",
    "date": "30 de julho de 2025",
    "updated": "9 de dezembro de 2026",
    "readTime": "4 min de leitura",
    "author": "Jéssica Godoi",
    "category": "Saúde Feminina",
    "video": "",
    "toc": [
      {
        "id": "muito-alem-da-parte-visivel",
        "titulo": "Muito além da parte visível"
      },
      {
        "id": "mais-sensivel-do-que-se-dizia",
        "titulo": "Mais sensível do que se dizia"
      },
      {
        "id": "por-que-autoconhecimento-e-saude",
        "titulo": "Por que autoconhecimento é saúde"
      },
      {
        "id": "onde-a-fisioterapia-pelvica-entra",
        "titulo": "Onde a fisioterapia pélvica entra"
      }
    ],
    "referencias": [
      "Uloko M, Isabey EP, Peters BR. How many nerve fibers innervate the human glans clitoris: a histomorphometric evaluation of the dorsal nerve of the clitoris. J Sex Med. 2023;20(3):247-52.",
      "Faucher S, Déry-Rouleau G, Bardin M, Morin M. Investigating the role of the pelvic floor muscles in sexual function and sexual response: a systematic review and meta-analysis. J Sex Med. 2024;21(3):217-39."
    ],
    "content": "<p>O clitóris é o principal órgão do prazer feminino e o único do corpo humano cuja função conhecida é o prazer. Mesmo assim, ainda é pouco estudado e cercado de tabus.</p><h2 id=\"muito-alem-da-parte-visivel\">Muito além da parte visível</h2><p>O que se vê, a glande, é só uma pequena parte. O restante fica por dentro: o corpo e as raízes do clitóris se estendem ao redor da uretra e da entrada da vagina, e se enchem de sangue durante a excitação.</p><h2 id=\"mais-sensivel-do-que-se-dizia\">Mais sensível do que se dizia</h2><p>Por décadas se repetiu que o clitóris tem \"8 mil terminações nervosas\", número que veio de estudos em animais. A primeira contagem em tecido humano, publicada em 2023, encontrou cerca de 10 mil fibras nervosas só no nervo dorsal do clitóris.</p><h2 id=\"por-que-autoconhecimento-e-saude\">Por que autoconhecimento é saúde</h2><ul><li>Ajuda a entender o que dá prazer e a comunicar isso</li><li>Reduz culpa e tabus em relação ao próprio corpo</li><li>Facilita perceber mudanças, como dor, alteração de sensibilidade ou aderências</li></ul><h2 id=\"onde-a-fisioterapia-pelvica-entra\">Onde a fisioterapia pélvica entra</h2><p>Na educação sobre anatomia e resposta sexual, no tratamento da dor na relação e no trabalho de percepção e relaxamento dos músculos do assoalho pélvico, que participam da excitação e do orgasmo.</p>"
  },
  {
    "id": "vulvodinia",
    "title": "Vulvodinia: Dor Vulvar Crônica, Sintomas e Tratamento",
    "excerpt": "Dor na vulva por 3 meses ou mais, sem causa aparente. Veja as formas mais comuns e o que mostra o principal ensaio clínico sobre fisioterapia.",
    "date": "31 de julho de 2025",
    "updated": "9 de dezembro de 2026",
    "readTime": "4 min de leitura",
    "author": "Jéssica Godoi",
    "category": "Dor na Relação",
    "video": "",
    "toc": [
      {
        "id": "formas-mais-comuns",
        "titulo": "Formas mais comuns"
      },
      {
        "id": "o-que-esta-por-tras",
        "titulo": "O que está por trás"
      },
      {
        "id": "fisioterapia-como-primeira-linha",
        "titulo": "Fisioterapia como primeira linha"
      },
      {
        "id": "cuidados-no-dia-a-dia",
        "titulo": "Cuidados no dia a dia"
      }
    ],
    "referencias": [
      "Bornstein J, Goldstein AT, Stockdale CK, et al. 2015 ISSVD, ISSWSH, and IPPS consensus terminology and classification of persistent vulvar pain and vulvodynia. J Low Genit Tract Dis. 2016;20(2):126-30.",
      "Morin M, Dumoulin C, Bergeron S, et al. Multimodal physical therapy versus topical lidocaine for provoked vestibulodynia: a multicenter, randomized trial. Am J Obstet Gynecol. 2021;224(2):189.e1-189.e12."
    ],
    "content": "<p>Vulvodinia é a dor na vulva que dura 3 meses ou mais sem uma causa identificável, como infecção ou doença de pele. Costuma ser descrita como queimação, ardência ou sensação de corte.</p><h2 id=\"formas-mais-comuns\">Formas mais comuns</h2><ul><li><strong>Vestibulodinia provocada:</strong> dor na entrada da vagina ao toque, na penetração ou ao usar absorvente interno. É o tipo mais frequente.</li><li><strong>Generalizada:</strong> dor em toda a vulva, às vezes sem nenhum estímulo.</li></ul><h2 id=\"o-que-esta-por-tras\">O que está por trás</h2><p>Uma combinação de nervos mais sensíveis, tensão dos músculos do assoalho pélvico e fatores emocionais, como ansiedade e medo da dor.</p><h2 id=\"fisioterapia-como-primeira-linha\">Fisioterapia como primeira linha</h2><p>Num ensaio clínico com 212 mulheres com vestibulodinia provocada, 10 semanas de fisioterapia multimodal (educação, relaxamento, terapia manual, dessensibilização e exercícios do assoalho pélvico) reduziram mais a dor na relação do que a lidocaína tópica. A melhora também apareceu na função sexual e se manteve 6 meses depois.</p><h2 id=\"cuidados-no-dia-a-dia\">Cuidados no dia a dia</h2><p>Roupas íntimas de algodão, evitar sabonetes perfumados e duchas vaginais, e usar lubrificante à base de água.</p>"
  },
  {
    "id": "dispareunia-vaginismo",
    "title": "Dispareunia e Vaginismo: Diferenças, Sintomas e Tratamento",
    "excerpt": "Dor na relação e dificuldade de penetração podem andar juntas, mas não são a mesma coisa. Veja as diferenças e como é o tratamento.",
    "date": "1 de agosto de 2025",
    "updated": "9 de dezembro de 2026",
    "readTime": "4 min de leitura",
    "author": "Jéssica Godoi",
    "category": "Dor na Relação",
    "video": "",
    "toc": [
      {
        "id": "nao-e-frescura",
        "titulo": "Não é \"frescura\""
      },
      {
        "id": "como-e-o-tratamento",
        "titulo": "Como é o tratamento"
      }
    ],
    "referencias": [
      "American Psychiatric Association. Diagnostic and Statistical Manual of Mental Disorders. 5th ed. (DSM-5). 2013: Genito-pelvic pain/penetration disorder.",
      "Morin M, Dumoulin C, Bergeron S, et al. Multimodal physical therapy versus topical lidocaine for provoked vestibulodynia: a multicenter, randomized trial. Am J Obstet Gynecol. 2021;224(2):189.e1-189.e12."
    ],
    "content": "<p>Dispareunia e vaginismo muitas vezes andam juntos, mas não são a mesma coisa.</p><div class=\"tabela\"><table><thead><tr><th></th><th>Dispareunia</th><th>Vaginismo</th></tr></thead><tbody><tr><td>O que é</td><td>Dor durante ou depois da penetração</td><td>Dificuldade persistente de permitir a penetração</td></tr><tr><td>Penetração</td><td>Acontece, mas dói</td><td>Difícil ou impossível</td></tr><tr><td>Sinal típico</td><td>Ardência, queimação, dor profunda</td><td>Medo antecipado e contração involuntária dos músculos ao redor da vagina</td></tr></tbody></table></div><p>Hoje, os dois quadros são reunidos pelo DSM-5 sob o nome transtorno da dor gênito-pélvica/penetração, porque costumam se sobrepor.</p><h2 id=\"nao-e-frescura\">Não é \"frescura\"</h2><p>O vaginismo é uma resposta de proteção do corpo, muitas vezes ligada a dor anterior, medo, falta de informação ou experiências difíceis. Também pode dificultar o exame ginecológico e o uso de absorvente interno.</p><h2 id=\"como-e-o-tratamento\">Como é o tratamento</h2><ul><li>Educação sobre anatomia e sobre o que acontece no corpo</li><li>Consciência e relaxamento do assoalho pélvico, com respiração</li><li>Dessensibilização gradual: toque, dedos e, quando você estiver pronta, dilatadores progressivos</li><li>Você controla cada etapa e pode parar quando quiser</li><li>Terapia sexual ou psicológica em conjunto, quando indicado</li></ul><p>Na dor na entrada da vagina, a fisioterapia multimodal mostrou melhores resultados que a lidocaína tópica em ensaio clínico.</p>"
  },
  {
    "id": "fatores-disfuncao-sexual",
    "title": "O Que Influencia a Função Sexual Feminina",
    "excerpt": "Corpo, mente e contexto: os fatores físicos, emocionais e relacionais que influenciam a função sexual e o papel da fisioterapia.",
    "date": "22 de julho de 2025",
    "updated": "9 de dezembro de 2026",
    "readTime": "5 min de leitura",
    "author": "Jéssica Godoi",
    "category": "Sexualidade",
    "video": "",
    "toc": [
      {
        "id": "fatores-fisicos",
        "titulo": "Fatores físicos"
      },
      {
        "id": "fatores-emocionais-e-de-contexto",
        "titulo": "Fatores emocionais e de contexto"
      },
      {
        "id": "o-que-a-fisioterapia-oferece",
        "titulo": "O que a fisioterapia oferece"
      }
    ],
    "referencias": [
      "Faucher S, Déry-Rouleau G, Bardin M, Morin M. Investigating the role of the pelvic floor muscles in sexual function and sexual response: a systematic review and meta-analysis. J Sex Med. 2024;21(3):217-39.",
      "Jorge CH, Bø K, Chiazuto Catai C, Oliveira Brito LG, Driusso P, Kolberg Tennfjord M. Pelvic floor muscle training as treatment for female sexual dysfunction: a systematic review and meta-analysis. Am J Obstet Gynecol. 2024;231(1):51-66.e1."
    ],
    "content": "<p>A função sexual depende do corpo, da mente e do contexto. Por isso, dificuldades sexuais raramente têm uma causa única, e o cuidado funciona melhor quando olha para tudo isso junto.</p><h2 id=\"fatores-fisicos\">Fatores físicos</h2><ul><li>Músculos do assoalho pélvico: força, relaxamento e coordenação</li><li>Hormônios: pós-parto, amamentação, menopausa</li><li>Doenças crônicas como diabetes e endometriose</li><li>Medicamentos que mexem com desejo, lubrificação ou orgasmo</li><li>Dor, incontinência e prolapso</li></ul><h2 id=\"fatores-emocionais-e-de-contexto\">Fatores emocionais e de contexto</h2><ul><li>Estresse, ansiedade e depressão</li><li>Imagem corporal e autoestima</li><li>Relacionamento, comunicação e confiança</li><li>Experiências anteriores, incluindo violência</li><li>Crenças, tabus e falta de educação sexual</li></ul><h2 id=\"o-que-a-fisioterapia-oferece\">O que a fisioterapia oferece</h2><p>Estudos mostram associação moderada entre a função dos músculos do assoalho pélvico e a função sexual, e o treino desses músculos pode melhorar alguns domínios da resposta sexual. A fisioterapia cuida da parte muscular e da dor, ensina sobre anatomia e encaminha para psicologia, terapia sexual ou ginecologia quando necessário.</p><p>Falar sobre sexualidade numa consulta é seguro e sigiloso. É um assunto de saúde como qualquer outro.</p>"
  },
  {
    "id": "prolapso-pelvico",
    "title": "Prolapso Genital: O Que É e Como a Fisioterapia Ajuda",
    "excerpt": "O que é o prolapso, os sintomas mais comuns e o que mostram os estudos sobre o treino dos músculos do assoalho pélvico.",
    "date": "23 de julho de 2025",
    "updated": "9 de dezembro de 2026",
    "readTime": "5 min de leitura",
    "author": "Jéssica Godoi",
    "category": "Prolapso",
    "video": "",
    "toc": [
      {
        "id": "sintomas-mais-comuns",
        "titulo": "Sintomas mais comuns"
      },
      {
        "id": "o-que-a-fisioterapia-faz",
        "titulo": "O que a fisioterapia faz"
      },
      {
        "id": "o-que-esperar",
        "titulo": "O que esperar"
      }
    ],
    "referencias": [
      "Hagen S, Stark D, Glazener C, et al. Individualised pelvic floor muscle training in women with pelvic organ prolapse (POPPY): a multicentre randomised controlled trial. Lancet. 2014;383(9919):796-806.",
      "National Institute for Health and Care Excellence. Urinary incontinence and pelvic organ prolapse in women: management (NG123). 2019.",
      "Driusso P, Jorge CH, Sousa AJS, et al. A Brazilian Association of Women's Health Physical Therapy (ABRAFISM) guideline on the terminology of pelvic floor muscle function and assessment. Braz J Phys Ther. 2025;29(2):101173."
    ],
    "content": "<p>O prolapso genital acontece quando a bexiga, o útero ou o reto descem e fazem pressão na parede da vagina. É comum depois dos partos e com o envelhecimento, e muitas mulheres convivem com ele sem saber que existe tratamento conservador.</p><h2 id=\"sintomas-mais-comuns\">Sintomas mais comuns</h2><ul><li>Sensação de peso ou de \"bola\" na vagina, que piora no fim do dia ou ao ficar muito tempo em pé</li><li>Abaulamento que se vê ou se sente com a mão</li><li>Dificuldade para esvaziar a bexiga ou o intestino</li><li>Perda de urina ou desconforto na relação sexual</li></ul><h2 id=\"o-que-a-fisioterapia-faz\">O que a fisioterapia faz</h2><p>Um grande ensaio clínico mostrou que mulheres com prolapso estágio I a III que fizeram treinamento individualizado dos músculos do assoalho pélvico, com cinco consultas ao longo de 16 semanas, tiveram menos sintomas um ano depois do que as que receberam só orientações por escrito. Por isso, diretrizes internacionais recomendam o treino supervisionado como primeira opção para o prolapso sintomático.</p><p>O tratamento inclui:</p><ul><li>Treino dos músculos do assoalho pélvico, com contração antes de tossir, espirrar e pegar peso</li><li>Orientação para evacuar sem fazer força e para controlar a constipação</li><li>Ajuste de exercícios físicos e atividades do dia a dia</li><li>Trabalho em conjunto com o ginecologista quando há indicação de pessário ou cirurgia</li></ul><h2 id=\"o-que-esperar\">O que esperar</h2><p>O objetivo é reduzir os sintomas e o incômodo. A fisioterapia não \"sobe\" o órgão de volta, e a decisão sobre cirurgia é sempre individual.</p>"
  }
];

// Endereços antigos que estavam no blog sem conteúdo: levam ao artigo mais próximo.
const redirecionamentos: Record<string, string> = {
  'incontinencia-mitos': 'diferenca-incontinencias',
  'tratamento-endometriose': 'dor-pelvica-cronica',
  'sitting-pelvic-health': 'habitos-ruins-bexiga',
  'exercise-prolapse': 'prolapso-pelvico',
  'breathing-pelvic-floor': 'treinamento-assoalho-pelvico',
};

const ESTILO_ARTIGO = `
  .artigo { color: #2B1D18; font-size: 1.1875rem; line-height: 1.8; }
  .artigo h2 { font-family: Fraunces, Georgia, serif; font-size: 1.75rem; line-height: 1.25; font-weight: 600; color: #2F4A5E; margin: 2.5rem 0 0.85rem; scroll-margin-top: 7.5rem; }
  .artigo h3 { font-family: Fraunces, Georgia, serif; font-size: 1.35rem; font-weight: 600; color: #2B1D18; margin: 1.75rem 0 0.6rem; }
  .artigo p { margin: 0 0 1.2rem; }
  .artigo ul, .artigo ol { margin: 0 0 1.35rem; padding-left: 1.5rem; }
  .artigo ul { list-style: disc; } .artigo ol { list-style: decimal; }
  .artigo li { margin: 0.4rem 0; } .artigo li::marker { color: #5E1F28; }
  .artigo strong { color: #2B1D18; font-weight: 700; }
  .artigo a { color: #5E1F28; text-decoration: underline; text-underline-offset: 4px; text-decoration-thickness: 2px; }
  .artigo .tabela { overflow-x: auto; margin: 1.75rem 0; border: 1px solid #DCCFBA; border-radius: 22px; background: #FFFDF8; }
  .artigo table { width: 100%; border-collapse: collapse; font-size: 1.0625rem; }
  .artigo th { background: #D9E4EE; color: #2F4A5E; text-align: left; padding: 0.85rem 1.1rem; }
  .artigo td { padding: 0.85rem 1.1rem; border-top: 1px solid #DCCFBA; vertical-align: top; }
`;

const ArticleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const article = artigos.find((a) => a.id === id);

  usePageTitle(
    article ? `${article.title} · Jéssica Godoi Fisioterapia` : 'Blog · Jéssica Godoi Fisioterapia',
    article?.excerpt
  );

  if (id && redirecionamentos[id]) {
    return <Navigate to={`/blog/${redirecionamentos[id]}`} replace />;
  }

  if (!article) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-[34px] text-azul-profundo mb-4">Artigo não encontrado</h1>
        <Link to="/blog" className="font-bold text-vinho underline underline-offset-4">Voltar para o blog</Link>
      </div>
    );
  }

  const relacionados = artigos
    .filter((a) => a.id !== article.id && a.category === article.category)
    .concat(artigos.filter((a) => a.id !== article.id && a.category !== article.category))
    .slice(0, 3);

  return (
    <div>
      <style>{ESTILO_ARTIGO}</style>

      {/* Topo */}
      <section className="bg-azul-nevoa">
        <div className="container mx-auto px-4 md:px-6 pt-8 pb-12 md:pt-12 md:pb-16">
          <div className="max-w-6xl mx-auto"><div className="max-w-3xl">
            <Link to="/blog" className="inline-flex items-center gap-2 text-azul-profundo font-bold mb-6 min-h-[44px]">
              <ArrowLeft size={18} aria-hidden="true" /> Voltar para o blog
            </Link>
            <Rotulo className="text-azul-profundo mb-4">{article.category}</Rotulo>
            <h1 className="text-[36px] md:text-[56px] leading-[1.05] text-cafe mb-5">{article.title}</h1>
            <p className="text-xl text-cafe-suave mb-6">{article.excerpt}</p>
            <div className="flex flex-wrap items-center text-[16px] text-cafe-suave gap-x-6 gap-y-2">
              <span className="flex items-center gap-2"><Calendar size={17} aria-hidden="true" />Publicado em {article.date}</span>
              <span className="flex items-center gap-2"><RefreshCw size={17} aria-hidden="true" />Atualizado em {article.updated}</span>
              <span className="flex items-center gap-2"><Clock size={17} aria-hidden="true" />{article.readTime}</span>
            </div>
          </div></div>
        </div>
      </section>
      <Curva cor="fill-aveia" className="-mt-10 md:-mt-16 relative" />

      {/* Conteúdo */}
      <section className="pb-14 md:pb-20 pt-4">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 max-w-6xl mx-auto">
            <div className="lg:col-span-8 min-w-0">
              {article.toc.length > 1 && (
                <nav className="lg:hidden rounded-card bg-azul-nevoa p-6 mb-8" aria-label="Neste artigo">
                  <h2 className="font-serif text-[20px] text-azul-profundo mb-3">Neste artigo</h2>
                  <ul className="space-y-2">
                    {article.toc.map((t) => (
                      <li key={t.id}><a href={`#${t.id}`} className="text-cafe underline underline-offset-4 decoration-azul-sereno decoration-2">{t.titulo}</a></li>
                    ))}
                  </ul>
                </nav>
              )}

              {article.video && (
                <div className="mb-10">
                  <div className="relative w-full overflow-hidden rounded-card bg-azul-nevoa" style={{ paddingTop: '56.25%' }}>
                    <iframe
                      src={article.video}
                      title={`Vídeo: ${article.title}`}
                      className="absolute inset-0 w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>
                  <p className="text-[15px] text-cafe-suave mt-2">Resumo em vídeo, com Jéssica Godoi.</p>
                </div>
              )}

              <article className="artigo max-w-leitura" dangerouslySetInnerHTML={{ __html: article.content }} />

              {/* Chamada */}
              <div className="mt-12 rounded-card tex-veludo text-aveia p-7 md:p-9">
                <h2 className="text-[26px] text-aveia mb-2">Ficou com alguma dúvida?</h2>
                <p className="text-lg text-aveia/90 mb-6">
                  Cada caso é único. Na avaliação, entendemos o seu e montamos um plano individual. Atendimento particular, com recibo para reembolso, no Cambuí ou em domicílio.
                </p>
                <BotaoWhatsApp placement="article_detail" tom="claro" evento="whatsapp">
                  <MessageCircle size={20} aria-hidden="true" /> Falar no WhatsApp
                </BotaoWhatsApp>
              </div>

              {/* Referências */}
              {article.referencias.length > 0 && (
                <section className="mt-12 rounded-card bg-azul-nevoa p-6 md:p-8">
                  <h2 className="font-serif text-[22px] text-azul-profundo mb-4">Referências</h2>
                  <ol className="list-decimal pl-5 space-y-2 text-[15px] text-cafe-suave leading-relaxed break-words">
                    {article.referencias.map((r) => <li key={r}>{r}</li>)}
                  </ol>
                </section>
              )}

              <p className="mt-8 text-[15px] text-cafe-suave">
                Conteúdo educativo. Não substitui a consulta individual com um profissional de saúde.
              </p>

              <div className="mt-5">
                <a href={`https://wa.me/?text=${encodeURIComponent(article.title + ' ' + (typeof window !== 'undefined' ? window.location.href : ''))}`}
                  target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-vinho font-bold underline underline-offset-4 min-h-[44px]">
                  <MessageCircle size={18} aria-hidden="true" /> Compartilhar no WhatsApp
                </a>
              </div>
            </div>

            {/* Lateral */}
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28 space-y-6">
                <div className="rounded-card bg-papel border border-linha p-6">
                  <Rotulo className="text-vinho mb-4">Quem escreve</Rotulo>
                  <div className="flex items-center gap-4 mb-4">
                    <img src={autoraImg} alt="Jéssica Godoi, fisioterapeuta" className="w-20 h-24 arco object-cover" />
                    <div>
                      <p className="font-serif text-[20px] text-vinho-noite">Jéssica Godoi</p>
                      <p className="text-[15px] text-cafe-suave">Fisioterapeuta pós-graduada · {CREFITO}</p>
                    </div>
                  </div>
                  <p className="text-[16px] text-cafe-suave leading-relaxed">
                    Graduada pela UFSCar e pós-graduada em Saúde da Mulher pelo CAISM-Unicamp. Pesquisadora em saúde da mulher desde 2019, com artigos publicados sobre o assoalho pélvico.
                  </p>
                  <Link to="/sobre" className="inline-block mt-3 font-bold text-vinho underline underline-offset-4">Mais sobre mim</Link>
                </div>
                {article.toc.length > 1 && (
                  <nav className="hidden lg:block rounded-card bg-azul-nevoa p-6" aria-label="Neste artigo">
                    <h3 className="font-serif text-[20px] text-azul-profundo mb-3">Neste artigo</h3>
                    <ul className="space-y-2">
                      {article.toc.map((t) => (
                        <li key={t.id}>
                          <a href={`#${t.id}`} className="text-cafe hover:text-azul-profundo underline-offset-4 hover:underline">{t.titulo}</a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Relacionados */}
      <Curva cor="fill-azul-nevoa" />
      <section className="py-20 md:py-32 bg-azul-nevoa">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <h2 className="text-[30px] md:text-[34px] text-azul-profundo text-center mb-10">Continue lendo</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relacionados.map((a) => (
              <BlogCard key={a.id} id={a.id} title={a.title} excerpt={a.excerpt} date={a.date} readTime={a.readTime} author={a.author} category={a.category} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ArticleDetail;
