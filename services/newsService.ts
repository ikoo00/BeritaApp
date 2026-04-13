import api from './api';

export type Category = 'general' | 'technology' | 'sports' | 'business' | 'health';

export interface Article {
  source: { id: string | null; name: string };
  author: string | null;
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  content: string | null;
}

export const newsService = {
  getTopHeadlines: async (category: Category = 'general', page = 1) => {
    const { data } = await api.get('/top-headlines', {
      params: { country: 'us', category, page, pageSize: 10 },
    });
    return { articles: data.articles as Article[], totalResults: data.totalResults };
  },

  searchArticles: async (query: string, page = 1, from?: string, to?: string, sourceId?: string) => {
    const params: any = {
      q: query,
      sortBy: 'publishedAt',
      page,
      pageSize: 10,
    };
    if (from) params.from = from;
    if (to) params.to = to;
    if (sourceId) params.sources = sourceId;

    const { data } = await api.get('/everything', { params });
    return { articles: data.articles as Article[], totalResults: data.totalResults };
  },

  getSources: async (category?: Category) => {
    const { data } = await api.get('/top-headlines/sources', {
      params: { language: 'en', category },
    });
    return data.sources;
  },
};
