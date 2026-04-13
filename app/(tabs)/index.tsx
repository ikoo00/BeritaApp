import React, { useState, useMemo } from 'react';
import { StyleSheet, FlatList, ActivityIndicator, View, Text, TouchableOpacity, TextInput } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useNews } from '../../hooks/useNews';
import { useNewsSearch } from '../../hooks/useSearch';
import { useBookmarks } from '../../hooks/useBookmarks';
import { Category } from '../../services/newsService';
import { NewsCard } from '../../components/NewsCard';
import { FilterModal } from '../../components/FilterModal';
import { NewsSkeletonList } from '../../components/NewsSkeletonList';
import { useTheme } from '../../context/ThemeContext';

const CATEGORIES: { label: string; value: Category }[] = [
  { label: 'Umum', value: 'general' },
  { label: 'Teknologi', value: 'technology' },
  { label: 'Olahraga', value: 'sports' },
  { label: 'Bisnis', value: 'business' },
  { label: 'Kesehatan', value: 'health' },
];

export default function HomeScreen() {
  const { isDark, toggleTheme } = useTheme();
  
  // States for Category news
  const [category, setCategory] = useState<Category>('general');
  const { bookmarks, toggleBookmark, isBookmarked } = useBookmarks();

  // States for Search & Filter
  const [query, setQuery] = useState('');
  const [fromDate, setFromDate] = useState<string | undefined>();
  const [toDate, setToDate] = useState<string | undefined>();
  const [sourceId, setSourceId] = useState<string | undefined>();
  const [isFilterVisible, setFilterVisible] = useState(false);

  // Hook calls
  const newsQuery = useNews(category);
  const searchQuery = useNewsSearch(query, fromDate, toDate, sourceId);

  const isSearchActive = query.trim().length >= 3;
  const activeQuery = isSearchActive ? searchQuery : newsQuery;

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage
  } = activeQuery;

  const articles = useMemo(() => data?.pages.flatMap((p: any) => p.articles) || [], [data]);

  const handleApplyFilter = (from?: string, to?: string, source?: string) => {
    setFromDate(from);
    setToDate(to);
    setSourceId(source);
  };

  const hasActiveFilters = fromDate || toDate || sourceId;

  return (
    <SafeAreaView style={[styles.container, isDark ? styles.bgDark : styles.bgLight]} edges={['top', 'left', 'right']}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={[styles.headerTitle, isDark ? styles.textDark : styles.textLight]}>BeritaApp</Text>
        <TouchableOpacity onPress={toggleTheme} style={styles.themeToggleBtn}>
          <FontAwesome name={isDark ? 'sun-o' : 'moon-o'} size={24} color={isDark ? '#FCD34D' : '#475569'} />
        </TouchableOpacity>
      </View>

      {/* SEARCH BAR & FILTER */}
      <View style={styles.searchHeader}>
        <View style={styles.searchBar}>
          <FontAwesome name="search" size={20} color={isDark ? '#cbd5e1' : '#64748b'} style={styles.searchIcon} />
          <TextInput
            style={[styles.searchInput, isDark ? styles.textDark : styles.textLight]}
            placeholder="Search news..."
            placeholderTextColor={isDark ? '#64748b' : '#94a3b8'}
            value={query}
            onChangeText={setQuery}
          />
        </View>
        <TouchableOpacity style={styles.filterBtn} onPress={() => setFilterVisible(true)}>
          <FontAwesome name="filter" size={24} color={hasActiveFilters ? '#0891B2' : (isDark ? '#cbd5e1' : '#64748b')} />
        </TouchableOpacity>
      </View>

      <FilterModal
        visible={isFilterVisible}
        onClose={() => setFilterVisible(false)}
        onApply={handleApplyFilter}
      />

      {/* CATEGORY TABS (hide when searching) */}
      {!isSearchActive && (
        <View style={styles.categoryContainer}>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={CATEGORIES}
            keyExtractor={(item) => item.value}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[styles.categoryBadge, category === item.value ? styles.categoryActive : (isDark ? styles.categoryBadgeDark : null)]}
                onPress={() => setCategory(item.value)}
              >
                <Text style={category === item.value ? styles.categoryTextActive : (isDark ? styles.categoryTextDark : styles.categoryText)}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            )}
          />
        </View>
      )}
      
      {/* CONTENT */}
      {isSearchActive && isLoading ? (
        <NewsSkeletonList />
      ) : !isSearchActive && isLoading ? (
        <NewsSkeletonList />
      ) : isError ? (
        <View style={styles.center}>
          <Text style={isDark ? styles.textDark : styles.textLight}>Error loading news. {(error as Error)?.message}</Text>
          <TouchableOpacity onPress={() => refetch()} style={styles.retryBtn}>
             <Text style={styles.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      ) : articles.length === 0 ? (
        <View style={styles.center}>
          <Text style={isDark ? styles.textDarkMuted : styles.textLightMuted}>No results found.</Text>
        </View>
      ) : (
        <FlatList
          data={articles}
          renderItem={({ item }) => (
            <NewsCard
              article={item}
              onBookmark={() => toggleBookmark(item)}
              isBookmarked={isBookmarked(item.url)}
            />
          )}
          keyExtractor={(item, index) => item.url + index}
          onEndReached={() => { 
            if (hasNextPage && !isFetchingNextPage) {
              fetchNextPage(); 
            }
          }}
          onEndReachedThreshold={0.5}
          onRefresh={refetch}
          refreshing={isLoading}
          ListFooterComponent={isFetchingNextPage ? <ActivityIndicator size="small" /> : null}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  bgLight: { backgroundColor: '#f8fafc' },
  bgDark: { backgroundColor: '#0f172a' },
  header: { padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 24, fontWeight: 'bold' },
  themeToggleBtn: { padding: 4 },
  textLight: { color: '#000' },
  textDark: { color: '#fff' },
  textLightMuted: { color: '#64748b' },
  textDarkMuted: { color: '#94a3b8' },
  categoryContainer: { paddingVertical: 10, paddingHorizontal: 16, maxHeight: 60 },
  categoryBadge: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: '#cbd5e1', marginRight: 10, alignSelf:'center' },
  categoryBadgeDark: { backgroundColor: '#334155' },
  categoryActive: { backgroundColor: '#0891B2' },
  categoryText: { color: '#334155' },
  categoryTextDark: { color: '#cbd5e1' },
  categoryTextActive: { color: '#ffffff', fontWeight: 'bold' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  retryBtn: { padding: 10, backgroundColor: '#0891B2', borderRadius: 8, marginTop: 10 },
  retryText: { color: '#fff' },
  searchHeader: { flexDirection: 'row', paddingHorizontal: 16, paddingBottom: 10, alignItems: 'center' },
  searchBar: { flex: 1, flexDirection: 'row', padding: 10, borderRadius: 8, alignItems: 'center', backgroundColor: '#e2e8f0' },
  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1 },
  filterBtn: { marginLeft: 16 },
});
