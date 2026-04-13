import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Article } from '../services/newsService';

const BOOKMARKS_KEY = '@news_bookmarks';

export const useBookmarks = () => {
  const [bookmarks, setBookmarks] = useState<Article[]>([]);

  const loadBookmarks = async () => {
    try {
      const stored = await AsyncStorage.getItem(BOOKMARKS_KEY);
      if (stored) {
        setBookmarks(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load bookmarks', e);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadBookmarks();
    }, [])
  );

  const toggleBookmark = useCallback(async (article: Article) => {
    try {
      setBookmarks((prev) => {
        const isBookmarked = prev.some((b) => b.url === article.url);
        let newBookmarks;
        if (isBookmarked) {
          newBookmarks = prev.filter((b) => b.url !== article.url);
        } else {
          newBookmarks = [...prev, article];
        }
        
        AsyncStorage.setItem(BOOKMARKS_KEY, JSON.stringify(newBookmarks)).catch(e => 
          console.error("Failed to save bookmark", e)
        );
        return newBookmarks;
      });
    } catch (e) {
      console.error('Failed to toggle bookmark', e);
    }
  }, []);

  const isBookmarked = useCallback((url: string) => {
    return bookmarks.some((b) => b.url === url);
  }, [bookmarks]);

  return { bookmarks, toggleBookmark, isBookmarked };
};
