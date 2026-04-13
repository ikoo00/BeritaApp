import { useInfiniteQuery } from '@tanstack/react-query';
import { newsService, Category } from '../services/newsService';

export const useNews = (category: Category) => {
  return useInfiniteQuery({
    queryKey: ['news', category],
    initialPageParam: 1,
    queryFn: ({ pageParam = 1 }) => newsService.getTopHeadlines(category, pageParam as number),
    getNextPageParam: (lastPage, allPages) => {
      const totalFetched = allPages.reduce((sum, p) => sum + p.articles.length, 0);
      // NewsAPI Free Pier limits to 100 records max. Cap it at 100 to prevent silent errors causing infinite loading states.
      if (totalFetched >= lastPage.totalResults || lastPage.articles.length === 0 || totalFetched >= 100) {
        return undefined;
      }
      return allPages.length + 1;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};
