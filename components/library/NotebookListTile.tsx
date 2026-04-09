import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { formatItemDate } from '@/lib/itemDisplay';
import type { Item } from '@/types';
import { LibraryTheme, Radii } from '@/constants/theme';

const FALLBACK_COVER = '#5AC8FA';

type Props = {
  item: Item;
  onPress?: () => void;
};

export function NotebookListTile({ item, onPress }: Props) {
  const cover = item.coverColor ?? FALLBACK_COVER;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.wrap, pressed && styles.pressed]}
    >
      <View style={[styles.cover, { backgroundColor: cover }]}>
        <View style={styles.labelStrip} />
        <View style={styles.spineHint} />
      </View>
      <View style={styles.meta}>
        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={1}>
            {item.name}
          </Text>
          <Ionicons name="chevron-forward" size={14} color={LibraryTheme.tint} />
        </View>
        <Text style={styles.date}>{formatItemDate(item.updatedAt)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: '100%',
    padding: 6,
  },
  pressed: {
    opacity: 0.92,
    transform: [{ scale: 0.98 }],
  },
  cover: {
    aspectRatio: 1.05,
    borderRadius: Radii.lg,
    overflow: 'hidden',
    justifyContent: 'flex-start',
    paddingTop: 12,
    alignItems: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(0,0,0,0.08)',
  },
  labelStrip: {
    width: '72%',
    height: 14,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.92)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.12,
    shadowRadius: 2,
  },
  spineHint: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 5,
    backgroundColor: 'rgba(0,0,0,0.12)',
  },
  meta: {
    marginTop: 10,
    paddingHorizontal: 2,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: LibraryTheme.tint,
    letterSpacing: -0.2,
  },
  date: {
    marginTop: 4,
    fontSize: 13,
    color: LibraryTheme.secondaryLabel,
    fontWeight: '400',
  },
});
