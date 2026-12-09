import React, { useEffect, useMemo, useState } from 'react';
import { SearchIcon } from 'lucide-react';
import BlogCard from '../components/ui/BlogCard';
import { artigos } from './ArticleDetail';

// Todos os artigos vêm de ArticleDetail.tsx (um único lugar para editar o conteúdo).
const articles = artigos;
export { articles };

const meses: Record<string, number> = {
  janeiro: 0, fevereiro: 1, 'março': 2, abril: 3, maio: 4, junho: 5,
  julho: 6, agosto: 7, setembro: 8, outubro: 9, novembro: 10, dezembro: 11,
};
const dataNum = (str: string) => {
  const [dia, mes, ano] = str.split(' de ');
  return new Date(Number(ano), meses[mes], Number(dia)).getTime();
};
const semAcento = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const Blog: React.FC = () => {
  const [busca, setBusca] = useState('');
  const [categoria, setCategoria] = useState('');

  useEffect(() => {
    document.title = 'Blog | Jéssica Godoi – Fisioterapia Pélvica em Campinas';
  }, []);

  const categorias = useMemo(
    () => Array.from(new Set(articles.map((a) => a.category))).sort((a, b) => a.localeCompare(b, 'pt-BR')),
    []
  );

  const lista = useMemo(() => {
    const termos = semAcento(busca).split(' ').filter(Boolean);
    return [...articles]
      .sort((a, b) => dataNum(b.date) - dataNum(a.date))
      .filter((a) => categoria === '' || a.category === categoria)
      .filter((a) => {
        const texto = semAcento(`${a.title} ${a.excerpt} ${a.category}`);
        return termos.every((t) => texto.includes(t));
      });
  }, [busca, categoria]);

  return (
    <div className="bg-white">
      {/* Topo */}
      <section className="pt-32 pb-14 bg-[#8c5a44] text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-5">Blog</h1>
            <p className="text-lg text-[#f3ded3] leading-relaxed">
              Artigos sobre saúde pélvica escritos pela fisioterapeuta Jéssica Godoi, com as referências científicas de cada tema.
            </p>
          </div>
        </div>
      </section>

      {/* Busca e categorias */}
      <section className="py-10 bg-[#F5E9E2]">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="relative w-full md:w-[28rem] mx-auto">
            <label htmlFor="busca-blog" className="sr-only">Buscar artigos</label>
            <input
              id="busca-blog"
              type="text"
              placeholder="Buscar por tema, sintoma ou tratamento"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              className="w-full px-5 py-3 pr-11 border border-[#d9a08b] rounded-full bg-white text-[#3a2a22] focus:outline-none focus:ring-2 focus:ring-[#8c5a44]"
            />
            <SearchIcon className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#8c5a44]" aria-hidden="true" />
          </div>
          <div className="mt-6 flex flex-wrap gap-2 justify-center">
            {['', ...categorias].map((c) => (
              <button
                key={c || 'todas'}
                onClick={() => setCategoria(c)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  categoria === c ? 'bg-[#8c5a44] text-white' : 'bg-white text-[#5a3323] hover:bg-[#f3ded3]'
                }`}
              >
                {c || 'Todos'}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lista */}
      <section className="py-14 md:py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <p className="text-sm text-[#7a5a4a] mb-6">{lista.length} {lista.length === 1 ? 'artigo' : 'artigos'}</p>
          {lista.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {lista.map((a) => (
                <BlogCard key={a.id} id={a.id} title={a.title} excerpt={a.excerpt} date={a.date} readTime={a.readTime} author={a.author} category={a.category} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-[#7a5a4a]">Nenhum artigo encontrado para essa busca.</p>
              <button onClick={() => { setBusca(''); setCategoria(''); }} className="mt-4 text-[#8c5a44] font-medium underline">
                Limpar filtros
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Blog;
