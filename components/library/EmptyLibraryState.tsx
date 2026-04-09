import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { LibraryTheme, Spacing } from '@/constants/theme';

type Props = {
  title: string;
  subtitle: string;
};

export function EmptyLibraryState({ title, subtitle }: Props) {
  return (
    <View style={styles.wrap}>
      <View style={styles.iconCircle}>
        <Ionicons name="document-text-outline" size={48} color={LibraryTheme.secondaryLabel} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    paddingVertical: Spacing.xxl * 2,
    paddingHorizontal: Spacing.xl,
  },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: LibraryTheme.groupedBackground,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xl,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: LibraryTheme.label,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  subtitle: {
    fontSize: 16,
    color: LibraryTheme.secondaryLabel,
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 280,
  },
});
