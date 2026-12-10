import React, { useMemo, useState } from 'react';
import { SearchIcon } from 'lucide-react';
import BlogCard from '../components/ui/BlogCard';
import { artigos } from './ArticleDetail';
import { dataNum } from '../lib/datas';
import { Curva, Rotulo, usePageTitle } from '../components/ui/brand';

// Todos os artigos vêm de ArticleDetail.tsx (um único lugar para editar o conteúdo).
const articles = artigos;
export { articles };

const semAcento = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const Blog: React.FC = () => {
  const [busca, setBusca] = useState('');
  const [categoria, setCategoria] = useState('');

  usePageTitle(
    'Blog · Jéssica Godoi Fisioterapia',
    'Artigos sobre saúde pélvica e envelhecimento ativo, escritos pela fisioterapeuta Jéssica Godoi, com as referências científicas de cada tema.'
  );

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
    <div>
      {/* Topo */}
      <section className="bg-azul-nevoa">
        <div className="container mx-auto px-4 md:px-6 pt-10 pb-14 md:pt-16 md:pb-20 text-center">
          <Rotulo className="text-azul-profundo mb-4">Conteúdo que ensina</Rotulo>
          <h1 className="text-[42px] md:text-[72px] leading-[1.0] text-cafe mb-5">Blog</h1>
          <p className="text-xl text-cafe-suave max-w-2xl mx-auto">
            Artigos escritos pela fisioterapeuta Jéssica Godoi, em linguagem simples e com as referências científicas de cada tema.
          </p>
          <div className="relative w-full max-w-xl mx-auto mt-8">
            <label htmlFor="busca-blog" className="sr-only">Buscar artigos</label>
            <input
              id="busca-blog"
              type="text"
              placeholder="Buscar por tema, sintoma ou tratamento"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              className="w-full min-h-[56px] pl-6 pr-14 border border-azul-sereno rounded-full bg-papel text-cafe text-lg placeholder:text-cafe-suave/70 focus:outline-none focus:ring-2 focus:ring-azul-profundo"
            />
            <SearchIcon className="absolute right-5 top-1/2 -translate-y-1/2 h-6 w-6 text-azul-profundo" aria-hidden="true" />
          </div>
        </div>
      </section>
      <Curva cor="fill-aveia" className="-mt-10 md:-mt-16 relative" />

      {/* Categorias e lista */}
      <section className="pb-16 md:pb-24">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="flex flex-wrap gap-2 justify-center mb-10" role="group" aria-label="Filtrar por categoria">
            {['', ...categorias].map((c) => (
              <button
                key={c || 'todas'}
                onClick={() => setCategoria(c)}
                aria-pressed={categoria === c}
                className={`px-5 min-h-[44px] rounded-full text-[16px] font-bold transition-colors border ${
                  categoria === c
                    ? 'bg-azul-profundo text-aveia border-azul-profundo'
                    : 'bg-papel text-azul-profundo border-linha hover:border-azul-sereno'
                }`}
              >
                {c || 'Todos'}
              </button>
            ))}
          </div>

          <p className="text-[16px] text-cafe-suave mb-6">
            {lista.length} {lista.length === 1 ? 'artigo' : 'artigos'}
          </p>
          {lista.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {lista.map((a) => (
                <BlogCard key={a.id} id={a.id} title={a.title} excerpt={a.excerpt} date={a.date} readTime={a.readTime} author={a.author} category={a.category} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-cafe-suave">Nenhum artigo encontrado para essa busca.</p>
              <button
                onClick={() => { setBusca(''); setCategoria(''); }}
                className="mt-4 font-bold text-azul-profundo underline underline-offset-4 min-h-[44px]"
              >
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
