import React from 'react';
import { StyleSheet, View, Text, FlatList } from 'react-native';
import { useBookmarks } from '../../hooks/useBookmarks';
import { NewsCard } from '../../components/NewsCard';
import { useTheme } from '../../context/ThemeContext';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BookmarksScreen() {
  const { isDark } = useTheme();
  const { bookmarks, toggleBookmark, isBookmarked } = useBookmarks();

  return (
    <SafeAreaView style={[styles.container, isDark ? styles.bgDark : styles.bgLight]} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, isDark ? styles.textDark : styles.textLight]}>Bookmarks</Text>
      </View>
      
      {bookmarks.length === 0 ? (
        <View style={styles.center}>
          <Text style={isDark ? styles.textDarkMuted : styles.textLightMuted}>You have no bookmarked articles.</Text>
        </View>
      ) : (
        <FlatList
          data={bookmarks}
          renderItem={({ item }) => (
            <NewsCard
              article={item}
              onBookmark={() => toggleBookmark(item)}
              isBookmarked={isBookmarked(item.url)}
            />
          )}
          keyExtractor={(item) => item.url}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  bgLight: { backgroundColor: '#f8fafc' },
  bgDark: { backgroundColor: '#0f172a' },
  header: { padding: 16, alignItems: 'center' },
  headerTitle: { fontSize: 24, fontWeight: 'bold' },
  textLight: { color: '#000' },
  textDark: { color: '#fff' },
  textLightMuted: { color: '#64748b' },
  textDarkMuted: { color: '#94a3b8' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
