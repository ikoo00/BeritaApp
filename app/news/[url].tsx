import React from 'react';
import { StyleSheet, View, ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';
import { useLocalSearchParams } from 'expo-router';
import { useTheme } from '../../context/ThemeContext';

export default function ArticleDetailScreen() {
  const { url } = useLocalSearchParams<{ url: string }>();
  const { isDark } = useTheme();

  if (!url) return null;

  return (
    <View style={[styles.container, isDark ? styles.dark : styles.light]}>
      <WebView
        source={{ uri: decodeURIComponent(url) }}
        startInLoadingState={true}
        renderLoading={() => (
          <View style={styles.loader}>
            <ActivityIndicator size="large" color="#0891B2" />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  dark: { backgroundColor: '#0f172a' },
  light: { backgroundColor: '#f8fafc' },
  loader: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
