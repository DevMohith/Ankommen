import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AdBanner } from '@/components/ad-banner';
import { CategoryCard } from '@/components/category-card';
import { ProgressRing } from '@/components/progress-ring';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { checklistData } from '@/data/checklist-data';
import { useChecklistProgress } from '@/hooks/use-checklist-progress';
import { useTheme } from '@/hooks/use-theme';

function StatCard({ n, label }: { n: string; label: string }) {
  const theme = useTheme();
  return (
    <View style={[styles.stat, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <ThemedText style={styles.statNum}>{n}</ThemedText>
      <ThemedText type="small" themeColor="textSecondary">
        {label}
      </ThemedText>
    </View>
  );
}

export default function HomeScreen() {
  const { overall, categoryStats } = useChecklistProgress();
  const flaggedCount = checklistData.flatMap((c) => c.items).filter((item) => item.tag).length;

  return (
    <ThemedView style={styles.flex}>
      <SafeAreaView style={styles.flex} edges={['top']}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.topRow}>
            <View style={styles.greeting}>
              <ThemedText type="small" themeColor="accentStrong" style={styles.eyebrow}>
                GUTEN TAG
              </ThemedText>
              <ThemedText type="subtitle" style={styles.title}>
                Your settle-in checklist
              </ThemedText>
            </View>
            <ProgressRing pct={overall.pct} size={54} strokeWidth={5} />
          </View>

          <View style={styles.statStrip}>
            <StatCard n={`${overall.done}/${overall.total}`} label="Steps done" />
            <StatCard n={String(flaggedCount)} label="Flagged items" />
            <StatCard n={String(checklistData.length)} label="Categories" />
          </View>

          <ThemedText type="small" themeColor="textFaint" style={styles.sectionLabel}>
            CATEGORIES
          </ThemedText>

          <View style={styles.catGrid}>
            {checklistData.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                stats={categoryStats[category.id] ?? { done: 0, total: category.items.length, pct: 0 }}
                onPress={() => router.push(`/category/${category.id}`)}
              />
            ))}
          </View>
        </ScrollView>
        <AdBanner />
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scrollContent: { padding: 18, paddingBottom: 28 },
  topRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 },
  greeting: { flex: 1 },
  eyebrow: { fontWeight: '700', letterSpacing: 1.4, textTransform: 'uppercase' },
  title: { marginTop: 4, fontSize: 22, lineHeight: 27 },
  statStrip: { flexDirection: 'row', gap: 10, marginTop: 16 },
  stat: { flex: 1, borderWidth: StyleSheet.hairlineWidth, borderRadius: 14, padding: 10 },
  statNum: { fontSize: 18, fontWeight: '700', fontVariant: ['tabular-nums'] },
  sectionLabel: { fontWeight: '700', letterSpacing: 1, marginTop: 22, marginBottom: 10 },
  catGrid: { gap: 10 },
});
