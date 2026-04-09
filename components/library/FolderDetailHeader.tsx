import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { LibraryTheme, Radii, Spacing } from '@/constants/theme';

type Props = {
  title: string;
  onBack: () => void;
};

export function FolderDetailHeader({ title, onBack }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.bar, { paddingTop: insets.top + Spacing.sm }]}>
      <Pressable
        onPress={onBack}
        hitSlop={12}
        accessibilityRole="button"
        accessibilityLabel="Geri"
        style={({ pressed }) => [styles.backHit, pressed && styles.backPressed]}
      >
        <Ionicons name="chevron-back" size={28} color={LibraryTheme.tint} />
      </Pressable>
      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>
      <View style={styles.backHit} />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.sm,
    paddingBottom: Spacing.md,
    backgroundColor: LibraryTheme.background,
  },
  backHit: {
    minWidth: 44,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: Radii.md,
  },
  backPressed: {
    opacity: 0.55,
  },
  title: {
    flex: 1,
    fontSize: 17,
    fontWeight: '600',
    color: LibraryTheme.label,
    textAlign: 'center',
    marginHorizontal: Spacing.sm,
  },
});
