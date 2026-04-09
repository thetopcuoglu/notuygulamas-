import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { LibraryTheme, Radii, Spacing } from '@/constants/theme';

type Props = {
  onFilterPress?: () => void;
  onGridPress?: () => void;
  onCloudPress?: () => void;
};

export function LibraryToolbar({ onFilterPress, onGridPress, onCloudPress }: Props) {
  return (
    <View style={styles.row}>
      <Pressable onPress={onFilterPress} style={styles.leftChip}>
        <Ionicons name="options-outline" size={20} color={LibraryTheme.label} />
        <Text style={styles.allLabel}>All</Text>
        <Ionicons name="chevron-down" size={16} color={LibraryTheme.secondaryLabel} />
      </Pressable>
      <View style={styles.right}>
        <Pressable onPress={onGridPress} style={styles.iconBtn} hitSlop={8}>
          <Ionicons name="grid-outline" size={22} color={LibraryTheme.label} />
        </Pressable>
        <Pressable onPress={onCloudPress} style={styles.iconBtn} hitSlop={8}>
          <Ionicons name="cloud-upload-outline" size={22} color={LibraryTheme.label} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.md,
    backgroundColor: LibraryTheme.background,
  },
  leftChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: Radii.md,
    backgroundColor: LibraryTheme.groupedBackground,
  },
  allLabel: {
    fontSize: 17,
    fontWeight: '600',
    color: LibraryTheme.label,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  iconBtn: {
    padding: Spacing.sm,
    borderRadius: Radii.md,
  },
});
