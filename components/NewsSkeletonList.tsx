import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, FlatList, Animated } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export function NewsSkeletonList() {
  const { isDark } = useTheme();
  const highlight = isDark ? '#334155' : '#e2e8f0';
  const background = isDark ? '#1e293b' : '#f8fafc';

  const pulseAnim = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 0.3, duration: 800, useNativeDriver: true })
      ])
    ).start();
  }, [pulseAnim]);

  const SkeletonCard = () => (
    <View style={[styles.card, { backgroundColor: background }]}>
      <Animated.View style={{ opacity: pulseAnim }}>
        <View style={[styles.image, { backgroundColor: highlight }]} />
        <View style={styles.content}>
          <View style={[styles.badge, { backgroundColor: highlight }]} />
          <View style={[styles.title, { backgroundColor: highlight }]} />
          <View style={[styles.titleShort, { backgroundColor: highlight }]} />
          <View style={[styles.desc, { backgroundColor: highlight }]} />
          <View style={[styles.descShort, { backgroundColor: highlight }]} />
        </View>
      </Animated.View>
    </View>
  );

  return (
    <FlatList
      data={[1, 2, 3, 4, 5]}
      keyExtractor={(item) => item.toString()}
      renderItem={() => <SkeletonCard />}
      showsVerticalScrollIndicator={false}
    />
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
  image: { width: '100%', height: 200 },
  content: { padding: 16 },
  badge: { width: 80, height: 20, borderRadius: 4, marginBottom: 8 },
  title: { width: '100%', height: 20, borderRadius: 4, marginBottom: 8 },
  titleShort: { width: '70%', height: 20, borderRadius: 4, marginBottom: 16 },
  desc: { width: '100%', height: 16, borderRadius: 4, marginBottom: 4 },
  descShort: { width: '50%', height: 16, borderRadius: 4 },
});
