import { Ionicons } from '@expo/vector-icons';
import type { Href } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ExternalLink } from '@/components/external-link';
import { ThemedText } from '@/components/themed-text';
import type { ChecklistItem } from '@/data/checklist-data';
import { useTheme } from '@/hooks/use-theme';

interface Props {
  item: ChecklistItem;
  checked: boolean;
  onToggle: () => void;
}

export function ChecklistItemCard({ item, checked, onToggle }: Props) {
  const theme = useTheme();
  const [open, setOpen] = useState(false);

  const tagColor =
    item.tag === 'urgent'
      ? { fg: theme.warn, bg: theme.warnSoft }
      : item.tag === 'soon'
        ? { fg: theme.gold, bg: theme.goldSoft }
        : null;

  return (
    <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <Pressable style={styles.row} onPress={() => setOpen((o) => !o)}>
        <Pressable
          onPress={onToggle}
          hitSlop={8}
          style={[
            styles.checkbox,
            { borderColor: theme.border },
            checked && { backgroundColor: theme.success, borderColor: theme.success },
          ]}>
          {checked && <Ionicons name="checkmark" size={14} color="#fff" />}
        </Pressable>

        <View style={styles.titleWrap}>
          <ThemedText
            type="smallBold"
            style={checked ? { color: theme.textFaint, textDecorationLine: 'line-through' } : undefined}>
            {item.title}
          </ThemedText>
          {tagColor && (
            <View style={[styles.chip, { backgroundColor: tagColor.bg }]}>
              <ThemedText style={[styles.chipText, { color: tagColor.fg }]}>{item.tagLabel}</ThemedText>
            </View>
          )}
        </View>

        <Ionicons
          name="chevron-forward"
          size={18}
          color={theme.textFaint}
          style={{ transform: [{ rotate: open ? '90deg' : '0deg' }] }}
        />
      </Pressable>

      {open && (
        <View style={styles.detail}>
          <ThemedText type="small" themeColor="textSecondary" style={styles.desc}>
            {item.description}
          </ThemedText>
          {item.links.map((link) => (
            <ExternalLink
              key={link.url}
              href={link.url as Href & string}
              style={[styles.linkChip, { backgroundColor: theme.accentSoft }]}>
              <Ionicons name="open-outline" size={13} color={theme.accentStrong} />
              <ThemedText type="small" style={{ color: theme.accentStrong, fontWeight: '600' }}>
                {link.label}
              </ThemedText>
            </ExternalLink>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 16,
    marginBottom: 10,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 11,
    padding: 13,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 7,
    borderWidth: 2,
    marginTop: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleWrap: {
    flex: 1,
    gap: 6,
  },
  chip: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  chipText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  detail: {
    paddingHorizontal: 14,
    paddingBottom: 14,
    paddingLeft: 47,
    gap: 8,
  },
  desc: {
    lineHeight: 19,
  },
  linkChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
});
