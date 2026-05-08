import React, { useEffect, useState } from "react";
import { fetchNews } from "../../api/newsApi";
import NewsCard from "./NewsCard";
import NewsDistributionChart from "./NewsDistributionChart";
import { Search, RefreshCw, Database } from "lucide-react";
import { toast } from "react-hot-toast";

const NewsDashboard = ({ setContextData }) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSource, setSelectedSource] = useState(null);

  const loadNews = async (force = false) => {
    setLoading(true);
    try {
      const data = await fetchNews(force);
      setArticles(data);
      if (setContextData) {
        setContextData(prev => ({ ...prev, latestNews: data.slice(0, 5) }));
      }
      if (force) toast.success("Intelligence Database Updated");
    } catch (err) {
      toast.error("Uplink to news servers failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNews();
  }, []);

  const filteredArticles = articles.filter(article => {
    const term = searchTerm.toLowerCase();
    const matchSearch = 
      (article.title?.toLowerCase().includes(term)) ||
      (article.description?.toLowerCase().includes(term));
    const matchSource = selectedSource ? article.source?.name === selectedSource : true;
    return matchSearch && matchSource;
  });

  return (
    <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
      <div className="xl:col-span-3 space-y-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search intelligence database..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-2xl focus:ring-2 focus:ring-blue-500/50 outline-none transition-all dark:text-slate-100 placeholder:text-slate-400"
            />
          </div>
          <button 
            onClick={() => loadNews(true)}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold transition-all text-sm shadow-lg shadow-blue-500/20 active:scale-95"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Sync Intel
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-72 bg-slate-200/50 dark:bg-slate-800/50 animate-pulse rounded-2xl border border-slate-200 dark:border-slate-700/30" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-12">
            {filteredArticles.length > 0 ? (
              filteredArticles.map((article, idx) => (
                <NewsCard key={idx} article={article} />
              ))
            ) : (
              <div className="col-span-full py-32 text-center glass-card dark:glass-card-dark rounded-3xl border-dashed">
                <Database className="mx-auto text-slate-300 dark:text-slate-700 mb-4" size={56} />
                <h3 className="text-xl font-bold text-slate-400">No Intelligence Found</h3>
                <p className="text-slate-500 dark:text-slate-500 text-sm mt-1">Try adjusting your search filters</p>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="xl:col-span-1 h-fit sticky top-24">
        <NewsDistributionChart 
          articles={articles} 
          onFilterSource={setSelectedSource}
          selectedSource={selectedSource}
        />
      </div>
    </div>
  );
};

export default NewsDashboard;
