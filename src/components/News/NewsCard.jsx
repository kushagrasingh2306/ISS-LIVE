import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, ExternalLink } from 'lucide-react';

const NewsCard = ({ article }) => {
  const { title, description, urlToImage, url, author, source, publishedAt } = article;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="glass-card dark:glass-card-dark rounded-2xl overflow-hidden flex flex-col h-full border border-slate-200 dark:border-slate-800 transition-all duration-300 hover:shadow-xl group"
    >
      <div className="relative h-44 overflow-hidden bg-slate-200 dark:bg-slate-800">
        {urlToImage ? (
          <img 
            src={urlToImage} 
            alt={title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop'; }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-400 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900">
            <span className="font-bold text-xs uppercase tracking-widest opacity-30">Space Intelligence</span>
          </div>
        )}
        <div className="absolute top-3 left-3 bg-blue-600 text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg uppercase tracking-wider z-10">
          {source?.name || "Discovery"}
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col space-y-3">
        <div className="flex items-center gap-4 text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest">
          <span className="flex items-center gap-1.5"><Calendar size={12} className="text-blue-500" /> {new Date(publishedAt).toLocaleDateString()}</span>
          {author && <span className="flex items-center gap-1.5 truncate max-w-[100px]"><User size={12} className="text-blue-500" /> {author}</span>}
        </div>
        
        <h4 className="text-base font-bold text-slate-800 dark:text-slate-100 leading-tight line-clamp-2 hover:text-blue-500 transition-colors">
          {title}
        </h4>
        
        <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
          {description}
        </p>
        
        <div className="pt-4 mt-auto">
          <a 
            href={url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-2 bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 text-slate-700 dark:text-slate-300 text-[11px] font-bold rounded-lg transition-all duration-200"
          >
            Access Intelligence <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default NewsCard;
