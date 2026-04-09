import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { LibraryTheme, Radii, Spacing } from '@/constants/theme';

type Props = {
  onSearchPress?: () => void;
  onBellPress?: () => void;
  onProfilePress?: () => void;
};

export function LibraryHeader({ onSearchPress, onBellPress, onProfilePress }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.bar, { paddingTop: insets.top + Spacing.sm }]}>
      <Text style={styles.title}>Library</Text>
      <View style={styles.actions}>
        <Pressable onPress={onSearchPress} style={styles.iconHit} hitSlop={10}>
          <Ionicons name="search-outline" size={24} color={LibraryTheme.label} />
        </Pressable>
        <Pressable onPress={onBellPress} style={styles.iconHit} hitSlop={10}>
          <Ionicons name="notifications-outline" size={24} color={LibraryTheme.label} />
        </Pressable>
        <Pressable onPress={onProfilePress} style={styles.profileOuter} hitSlop={6}>
          <View style={styles.profile}>
            <Ionicons name="person" size={18} color="#FFFFFF" />
          </View>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.md,
    backgroundColor: LibraryTheme.background,
  },
  title: {
    fontSize: 34,
    fontWeight: '700',
    letterSpacing: 0.3,
    color: LibraryTheme.label,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  iconHit: {
    padding: Spacing.sm,
    borderRadius: Radii.md,
  },
  profileOuter: {
    marginLeft: 4,
  },
  profile: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: LibraryTheme.accentPink,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
