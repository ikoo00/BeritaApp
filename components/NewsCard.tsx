import { FontAwesome } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as Sharing from 'expo-sharing';
import React from 'react';
import { Image, Share, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { Article } from '../services/newsService';

interface NewsCardProps {
  article: Article;
  onBookmark: () => void;
  isBookmarked: boolean;
}

const PLACEHOLDER_IMAGE = 'https://via.placeholder.com/300x200.png?text=No+Image';

export function NewsCard({ article, onBookmark, isBookmarked }: NewsCardProps) {
  const { isDark } = useTheme();

  const router = useRouter();

  const handlePress = () => {
    if (article.url) {
      router.push(`/news/${encodeURIComponent(article.url)}` as any);
    }
  };

  const handleShare = async () => {
    const isAvailable = await Sharing.isAvailableAsync();

    try {
      if (isAvailable && article.url) {
        // Attempt expo-sharing (mostly fails on Android without file:// scheme)
        await Sharing.shareAsync(article.url, { dialogTitle: article.title });
      }
    } catch (error: any) {
      if (article.url) {
        // Fallback to Native React Share API securely
        await Share.share({
          message: `${article.title}\n${article.url}`,
          url: article.url,
          title: article.title,
        });
      }
    }
  };

  const formattedDate = new Date(article.publishedAt).toLocaleDateString('id-ID', {
    day: 'numeric', month: 'short', year: 'numeric'
  });

  return (
    <TouchableOpacity
      style={[styles.card, isDark ? styles.cardDark : styles.cardLight]}
      onPress={handlePress}
      activeOpacity={0.8}
    >
      <Image
        source={{ uri: article.urlToImage || PLACEHOLDER_IMAGE }}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.content}>
        <View style={styles.sourceBadge}>
          <Text style={styles.source}>{article.source.name}</Text>
          <Text style={[styles.date, isDark ? styles.textDark : styles.textLight]}>{formattedDate}</Text>
        </View>
        <Text style={[styles.title, isDark ? styles.textDark : styles.textLight]} numberOfLines={2}>
          {article.title}
        </Text>
        <Text style={[styles.description, isDark ? styles.textDarkMuted : styles.textLightMuted]} numberOfLines={3}>
          {article.description}
        </Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionBtn} onPress={onBookmark}>
          <FontAwesome
            name={isBookmarked ? 'bookmark' : 'bookmark-o'}
            size={20}
            color={isBookmarked ? '#0891B2' : (isDark ? '#94A3B8' : '#64748B')}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn} onPress={handleShare}>
          <FontAwesome
            name="share-alt"
            size={20}
            color={isDark ? '#94A3B8' : '#64748B'}
          />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  cardLight: { backgroundColor: '#fff' },
  cardDark: { backgroundColor: '#1E293B' },
  image: { width: '100%', height: 200 },
  content: { padding: 16 },
  sourceBadge: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  source: {
    backgroundColor: '#0891B2',
    color: '#fff',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    fontSize: 12,
    fontWeight: 'bold',
    overflow: 'hidden'
  },
  date: { fontSize: 12 },
  title: { fontSize: 16, fontWeight: 'bold', marginBottom: 8 },
  description: { fontSize: 14, lineHeight: 20 },
  textLight: { color: '#0F172A' },
  textDark: { color: '#F8FAFC' },
  textLightMuted: { color: '#475569' },
  textDarkMuted: { color: '#94A3B8' },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(150, 150, 150, 0.2)',
  },
  actionBtn: { marginLeft: 16, padding: 4 },
});
