import axios from 'axios';

const CACHE_KEY = 'iss_news_cache';
const CACHE_TIME = 15 * 60 * 1000; // 15 minutes in milliseconds

/**
 * Fetches latest news related to space and the ISS.
 * Includes a 15-minute localStorage cache to minimize API calls.
 * @param {boolean} forceRefresh - If true, bypasses the cache and makes a new API request.
 * @returns {Promise<Array>} Array of news articles.
 */
export const fetchNews = async (forceRefresh = false) => {
  if (!forceRefresh) {
    const cachedData = localStorage.getItem(CACHE_KEY);
    if (cachedData) {
      const { data, timestamp } = JSON.parse(cachedData);
      if (Date.now() - timestamp < CACHE_TIME) {
        console.log("Using cached news data");
        return data;
      }
    }
  }

  const apiKey = import.meta.env.VITE_NEWS_API_KEY;
  if (!apiKey || apiKey === 'your_news_api_key_here') {
    console.warn('News API key missing. Using satellite intelligence mock data.');
    return getMockNews();
  }

  // GNews Search API
  const url = `https://gnews.io/api/v4/search?q="International Space Station" OR "NASA" OR "Space"&lang=en&token=${apiKey}`;

  try {
    const response = await axios.get(url);
    // GNews returns an 'articles' array; we map 'image' to 'urlToImage' for component compatibility
    const articles = response.data.articles.map(article => ({
      ...article,
      urlToImage: article.image
    }));
    
    localStorage.setItem(CACHE_KEY, JSON.stringify({
      data: articles,
      timestamp: Date.now()
    }));

    return articles;
  } catch (error) {
    console.error("Error fetching news:", error);
    return getMockNews();
  }
};

const getMockNews = () => [
  {
    title: "OrbitalScope Satellite Network reaches Full Capacity",
    description: "The global satellite network has reached a new milestone in data throughput, ensuring 100% telemetry coverage.",
    urlToImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop",
    url: "#",
    author: "Orbital Intel",
    source: { name: "System Intel" },
    publishedAt: new Date().toISOString()
  },
  {
    title: "ISS Trajectory remains Stable following Orbital Adjustment",
    description: "Mission control confirms a successful re-boost of the International Space Station earlier today.",
    urlToImage: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=800&auto=format&fit=crop",
    url: "#",
    author: "Station Command",
    source: { name: "ISS News" },
    publishedAt: new Date().toISOString()
  }
];
