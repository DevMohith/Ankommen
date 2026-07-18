import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProgressBar } from '@/components/progress-bar';
import { ProgressRing } from '@/components/progress-ring';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { getCategoryTint } from '@/constants/theme';
import { checklistData } from '@/data/checklist-data';
import { useChecklistProgress } from '@/hooks/use-checklist-progress';
import { useTheme } from '@/hooks/use-theme';

export default function ProgressScreen() {
  const theme = useTheme();
  const { overall, categoryStats } = useChecklistProgress();

  return (
    <ThemedView style={styles.flex}>
      <SafeAreaView style={styles.flex} edges={['top']}>
        <ScrollView contentContainerStyle={styles.content}>
          <ThemedText type="small" themeColor="textFaint" style={styles.sectionLabel}>
            OVERALL PROGRESS
          </ThemedText>
          <View style={styles.ringWrap}>
            <ProgressRing pct={overall.pct} size={128} strokeWidth={10}>
              <View style={styles.ringLabel}>
                <ThemedText style={styles.ringNum}>{overall.pct}%</ThemedText>
                <ThemedText type="small" themeColor="textSecondary">
                  {overall.done} of {overall.total}
                </ThemedText>
              </View>
            </ProgressRing>
          </View>

          <ThemedText type="small" themeColor="textFaint" style={styles.sectionLabel}>
            BY CATEGORY
          </ThemedText>
          <View style={[styles.list, { borderColor: theme.border, backgroundColor: theme.surface }]}>
            {checklistData.map((category, idx) => {
              const stats = categoryStats[category.id] ?? { done: 0, total: category.items.length, pct: 0 };
              const tint = getCategoryTint(theme, category.color);
              return (
                <View
                  key={category.id}
                  style={[
                    styles.row,
                    idx < checklistData.length - 1 && {
                      borderBottomWidth: StyleSheet.hairlineWidth,
                      borderBottomColor: theme.border,
                    },
                  ]}>
                  <View style={[styles.rowIcon, { backgroundColor: tint.bg }]}>
                    <ThemedText style={styles.rowIconGlyph}>{category.icon}</ThemedText>
                  </View>
                  <ThemedText type="smallBold" style={styles.rowName} numberOfLines={1}>
                    {category.title}
                  </ThemedText>
                  <ProgressBar pct={stats.pct} color={tint.fg} trackColor={theme.surfaceAlt} width={56} height={5} />
                  <ThemedText type="small" themeColor="textSecondary" style={styles.rowFrac}>
                    {stats.done}/{stats.total}
                  </ThemedText>
                </View>
              );
            })}
          </View>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: 18, paddingBottom: 28 },
  sectionLabel: { fontWeight: '700', letterSpacing: 1, marginBottom: 10, marginTop: 4 },
  ringWrap: { alignItems: 'center', marginBottom: 8 },
  ringLabel: { alignItems: 'center' },
  ringNum: { fontSize: 26, fontWeight: '800', fontVariant: ['tabular-nums'] },
  list: { borderWidth: StyleSheet.hairlineWidth, borderRadius: 14, overflow: 'hidden', marginTop: 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 11, paddingHorizontal: 14 },
  rowIcon: { width: 30, height: 30, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  rowIconGlyph: { fontSize: 14 },
  rowName: { flex: 1 },
  rowFrac: { fontVariant: ['tabular-nums'], width: 40, textAlign: 'right' },
});
