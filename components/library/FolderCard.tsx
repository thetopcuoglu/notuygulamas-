import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { accentColor, formatItemDate, previewForItem } from '@/lib/itemDisplay';
import type { Item } from '@/types';
import { LibraryTheme, Radii } from '@/constants/theme';

type Props = {
  item: Item;
  onPress?: () => void;
};

export function FolderCard({ item, onPress }: Props) {
  const preview = previewForItem(item);
  const bg = preview.cardBg ?? accentColor(preview.accent);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.wrap, pressed && styles.pressed]}
    >
      <View style={[styles.preview, { backgroundColor: bg }]}>
        {preview.useGrid ? (
          <View style={styles.gridMock}>
            {[0, 1, 2, 3].map((i) => (
              <View key={i} style={styles.gridCell} />
            ))}
          </View>
        ) : (
          <Ionicons
            name={preview.icon}
            size={44}
            color="rgba(255,255,255,0.95)"
            style={styles.folderIcon}
          />
        )}
        {preview.starOnYellow ? (
          <View style={styles.starBadge}>
            <Ionicons
              name="star"
              size={14}
              color={preview.accent === 'yellow' ? LibraryTheme.star : '#FFFFFF'}
            />
          </View>
        ) : null}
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
  preview: {
    aspectRatio: 1.05,
    borderRadius: Radii.lg,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  gridMock: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 10,
    gap: 6,
  },
  gridCell: {
    width: '44%',
    height: '42%',
    borderRadius: Radii.sm,
    backgroundColor: 'rgba(255,255,255,0.35)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  folderIcon: {
    opacity: 0.95,
  },
  starBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: 12,
    padding: 4,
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
