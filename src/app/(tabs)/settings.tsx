import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useChecklistProgress } from '@/hooks/use-checklist-progress';
import { useTheme } from '@/hooks/use-theme';

type IconName = ComponentProps<typeof Ionicons>['name'];

function SettingsRow({
  icon,
  iconBg,
  iconColor,
  label,
  value,
  onPress,
  danger,
}: {
  icon: IconName;
  iconBg: string;
  iconColor: string;
  label: string;
  value?: string;
  onPress?: () => void;
  danger?: boolean;
}) {
  const theme = useTheme();
  return (
    <Pressable onPress={onPress} disabled={!onPress} style={styles.settingsRow}>
      <View style={[styles.settingsIcon, { backgroundColor: iconBg }]}>
        <Ionicons name={icon} size={14} color={iconColor} />
      </View>
      <ThemedText type="smallBold" style={[styles.rowLabel, danger && { color: theme.warn }]}>
        {label}
      </ThemedText>
      {value ? (
        <ThemedText type="small" themeColor="textFaint">
          {value}
        </ThemedText>
      ) : null}
    </Pressable>
  );
}

export default function SettingsScreen() {
  const theme = useTheme();
  const { resetProgress } = useChecklistProgress();

  function handleReset() {
    Alert.alert('Reset progress?', 'This clears every checked item. This can’t be undone.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Reset', style: 'destructive', onPress: resetProgress },
    ]);
  }

  return (
    <ThemedView style={styles.flex}>
      <SafeAreaView style={styles.flex} edges={['top']}>
        <ScrollView contentContainerStyle={styles.content}>
          <ThemedText type="small" themeColor="textFaint" style={styles.sectionLabel}>
            GENERAL
          </ThemedText>
          <View style={[styles.group, { backgroundColor: theme.surface, borderColor: theme.border }]}>
            <SettingsRow
              icon="refresh"
              iconBg={theme.warnSoft}
              iconColor={theme.warn}
              label="Reset progress"
              onPress={handleReset}
              danger
            />
            <View style={[styles.divider, { backgroundColor: theme.border }]} />
            <SettingsRow
              icon="globe-outline"
              iconBg={theme.accentSoft}
              iconColor={theme.accentStrong}
              label="Language"
              value="English"
            />
            <View style={[styles.divider, { backgroundColor: theme.border }]} />
            <SettingsRow
              icon="information-circle-outline"
              iconBg={theme.surfaceAlt}
              iconColor={theme.textSecondary}
              label="About Ankommen"
            />
          </View>

          <View style={[styles.roadmapCard, { backgroundColor: theme.accentSoft }]}>
            <ThemedText type="smallBold" style={{ color: theme.accentStrong }}>
              🤖 Coming later: AI arrival assistant
            </ThemedText>
            <ThemedText type="small" style={[styles.roadmapBody, { color: theme.accentStrong }]}>
              A free, open-source-model chat assistant is planned to answer your specific questions and point you to
              the right checklist item. Not included in this v1.
            </ThemedText>
          </View>

          <ThemedText type="small" themeColor="textFaint" style={styles.sectionLabel}>
            ABOUT
          </ThemedText>
          <ThemedText type="small" themeColor="textFaint" style={styles.disclaimer}>
            Ankommen is an independent, free app built specifically for non-EU international students settling in
            Germany. It links to official third-party sources (government offices, universities, insurers, banks) —
            always confirm details on the official site, as requirements vary by city and change over time. Ankommen
            is not affiliated with the German government or the Federal Office for Migration and Refugees' own
            "Ankommen" app for newcomers.
          </ThemedText>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: 18, paddingBottom: 28 },
  sectionLabel: { fontWeight: '700', letterSpacing: 1, marginBottom: 10, marginTop: 4 },
  group: { borderWidth: StyleSheet.hairlineWidth, borderRadius: 14, overflow: 'hidden', marginBottom: 16 },
  divider: { height: StyleSheet.hairlineWidth },
  settingsRow: { flexDirection: 'row', alignItems: 'center', gap: 11, paddingVertical: 12, paddingHorizontal: 14 },
  settingsIcon: { width: 26, height: 26, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  rowLabel: { flex: 1 },
  roadmapCard: { borderRadius: 14, padding: 13, marginBottom: 16, gap: 4 },
  roadmapBody: { lineHeight: 18, opacity: 0.85 },
  disclaimer: { lineHeight: 18 },
});
