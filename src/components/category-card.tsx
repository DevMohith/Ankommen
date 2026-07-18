import { Pressable, StyleSheet, View } from 'react-native';

import { ProgressBar } from '@/components/progress-bar';
import { ThemedText } from '@/components/themed-text';
import { getCategoryTint } from '@/constants/theme';
import type { ChecklistCategory } from '@/data/checklist-data';
import { useTheme } from '@/hooks/use-theme';
import type { CategoryStats } from '@/hooks/use-checklist-progress';

interface Props {
  category: ChecklistCategory;
  stats: CategoryStats;
  onPress: () => void;
}

export function CategoryCard({ category, stats, onPress }: Props) {
  const theme = useTheme();
  const tint = getCategoryTint(theme, category.color);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: theme.surface, borderColor: theme.border, opacity: pressed ? 0.85 : 1 },
      ]}>
      <View style={[styles.icon, { backgroundColor: tint.bg }]}>
        <ThemedText style={styles.iconGlyph}>{category.icon}</ThemedText>
      </View>
      <View style={styles.body}>
        <ThemedText type="smallBold">{category.title}</ThemedText>
        <ThemedText type="small" themeColor="textSecondary" style={styles.sub} numberOfLines={1}>
          {category.subtitle}
        </ThemedText>
        <View style={styles.trackWrap}>
          <ProgressBar pct={stats.pct} color={tint.fg} trackColor={theme.surfaceAlt} height={4} />
        </View>
      </View>
      <ThemedText type="small" themeColor="textFaint" style={styles.count}>
        {stats.done}/{stats.total}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 16,
    padding: 12,
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconGlyph: {
    fontSize: 18,
  },
  body: {
    flex: 1,
    minWidth: 0,
  },
  sub: {
    marginTop: 1,
  },
  trackWrap: {
    marginTop: 8,
  },
  count: {
    fontVariant: ['tabular-nums'],
    fontWeight: '700',
  },
});
