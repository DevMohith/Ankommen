import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AdBanner } from '@/components/ad-banner';
import { ChecklistItemCard } from '@/components/checklist-item-card';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { getCategoryById } from '@/data/checklist-data';
import { useChecklistProgress } from '@/hooks/use-checklist-progress';
import { useTheme } from '@/hooks/use-theme';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();
  const { isChecked, toggleItem, categoryStats } = useChecklistProgress();

  const category = getCategoryById(id);

  if (!category) {
    return (
      <ThemedView style={styles.flex}>
        <SafeAreaView style={styles.center}>
          <ThemedText>Category not found.</ThemedText>
        </SafeAreaView>
      </ThemedView>
    );
  }

  const stats = categoryStats[category.id] ?? { done: 0, total: category.items.length, pct: 0 };

  return (
    <ThemedView style={styles.flex}>
      <SafeAreaView style={styles.flex} edges={['top']}>
        <View style={styles.header}>
          <Pressable
            onPress={() => router.back()}
            hitSlop={8}
            style={[styles.backBtn, { backgroundColor: theme.surfaceAlt }]}>
            <Ionicons name="chevron-back" size={20} color={theme.text} />
          </Pressable>
          <View>
            <ThemedText type="smallBold" style={styles.headerTitle}>
              {category.title}
            </ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              {stats.done} of {stats.total} done
            </ThemedText>
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.list}>
          {category.items.map((item) => (
            <ChecklistItemCard key={item.id} item={item} checked={isChecked(item.id)} onToggle={() => toggleItem(item.id)} />
          ))}
        </ScrollView>
        <AdBanner />
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 6,
  },
  backBtn: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 16 },
  list: { padding: 14, paddingTop: 8, paddingBottom: 24 },
});
