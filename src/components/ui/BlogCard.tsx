import React from 'react';
import { Link } from 'react-router-dom';
import { Clock } from 'lucide-react';
import posthog, { isPostHogConfigured } from '../../posthog';

interface BlogCardProps {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  author?: string;
  image?: string;
  category: string;
}

const BlogCard: React.FC<BlogCardProps> = ({ id, title, excerpt, date, readTime, category }) => {
  const captureArticleOpened = () => {
    if (isPostHogConfigured) {
      posthog.capture('blog_article_opened', { placement: 'blog_card' });
    }
  };

  return (
    <Link to={`/blog/${id}`} className="group block h-full" onClick={captureArticleOpened}>
      <article className="h-full flex flex-col bg-papel border border-linha rounded-card p-6 md:p-7 transition-shadow group-hover:shadow-[0_10px_28px_rgba(47,74,94,0.14)]">
        <span className="self-start rotulo !text-[11px] !tracking-[0.22em] px-3 py-1.5 rounded-full bg-azul-nevoa text-azul-profundo mb-4">
          {category}
        </span>
        <h3 className="text-[22px] leading-snug text-cafe group-hover:text-azul-profundo transition-colors mb-3">
          {title}
        </h3>
        <p className="text-[17px] text-cafe-suave flex-grow line-clamp-3">{excerpt}</p>
        <div className="mt-5 pt-4 border-t border-linha flex items-center justify-between text-[15px] text-cafe-suave">
          <span>{date}</span>
          <span className="flex items-center gap-1.5"><Clock size={15} aria-hidden="true" />{readTime}</span>
        </div>
      </article>
    </Link>
  );
};

export default BlogCard;
