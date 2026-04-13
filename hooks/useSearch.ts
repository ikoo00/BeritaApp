import { useState, useEffect } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import { newsService } from '../services/newsService';

export const useNewsSearch = (query: string, from?: string, to?: string, sourceId?: string) => {
  const [debouncedQuery, setDebouncedQuery] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  return useInfiniteQuery({
    queryKey: ['search', debouncedQuery, from, to, sourceId],
    initialPageParam: 1,
    queryFn: ({ pageParam = 1 }) => 
      newsService.searchArticles(debouncedQuery, pageParam as number, from, to, sourceId),
    getNextPageParam: (lastPage, allPages) => {
      const totalFetched = allPages.reduce((sum, p) => sum + p.articles.length, 0);
      // NewsAPI Free Pier limits to 100 records max. Cap it at 100 to prevent errors on page 11.
      if (totalFetched >= lastPage.totalResults || lastPage.articles.length === 0 || totalFetched >= 100) {
        return undefined;
      }
      return allPages.length + 1;
    },
    enabled: debouncedQuery.trim().length >= 3,
    staleTime: 2 * 60 * 1000,
  });
};
