import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams, type Href } from 'expo-router';
import { useEffect, useMemo, useRef } from 'react';
import {
  Animated,
  Dimensions,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { LibraryTheme, Radii, Spacing } from '@/constants/theme';

const { height: SCREEN_H } = Dimensions.get('window');

function NewBadge() {
  return (
    <View style={badgeStyles.wrap}>
      <Text style={badgeStyles.txt}>NEW</Text>
    </View>
  );
}

const badgeStyles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    top: 6,
    right: 6,
    backgroundColor: LibraryTheme.accentGreen,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  txt: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
});

type TileProps = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  badge?: boolean;
  onPress?: () => void;
};

function Tile({ icon, label, badge, onPress }: TileProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [tileStyles.box, pressed && tileStyles.pressed]}
    >
      {badge ? <NewBadge /> : null}
      <Ionicons name={icon} size={32} color={LibraryTheme.label} />
      <Text style={tileStyles.label} numberOfLines={2}>
        {label}
      </Text>
    </Pressable>
  );
}

const tileStyles = StyleSheet.create({
  box: {
    flex: 1,
    minHeight: 100,
    backgroundColor: LibraryTheme.groupedBackground,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  pressed: {
    opacity: 0.88,
    transform: [{ scale: 0.98 }],
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: LibraryTheme.label,
    textAlign: 'center',
  },
});

type RowItemProps = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  showDivider?: boolean;
  onPress?: () => void;
};

function RowItem({ icon, label, showDivider, onPress }: RowItemProps) {
  return (
    <>
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [rowStyles.row, pressed && { opacity: 0.7 }]}
      >
        <Ionicons name={icon} size={22} color={LibraryTheme.tint} />
        <Text style={rowStyles.rowLabel}>{label}</Text>
        <Ionicons name="chevron-forward" size={18} color={LibraryTheme.secondaryLabel} />
      </Pressable>
      {showDivider ? <View style={rowStyles.divider} /> : null}
    </>
  );
}

const rowStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.sm,
    gap: Spacing.md,
  },
  rowLabel: {
    flex: 1,
    fontSize: 17,
    fontWeight: '500',
    color: LibraryTheme.label,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: LibraryTheme.separator,
    marginLeft: Spacing.xxl + Spacing.md,
  },
});

export default function NewMenuScreen() {
  const insets = useSafeAreaInsets();
  const slide = useRef(new Animated.Value(SCREEN_H)).current;
  const params = useLocalSearchParams<{ parentId?: string | string[] }>();
  const parentIdParam = useMemo(() => {
    const raw = Array.isArray(params.parentId) ? params.parentId[0] : params.parentId;
    return raw !== undefined && raw !== null ? String(raw) : '';
  }, [params.parentId]);

  useEffect(() => {
    Animated.spring(slide, {
      toValue: 0,
      useNativeDriver: true,
      friction: 9,
      tension: 65,
    }).start();
  }, [slide]);

  const close = () => {
    Animated.timing(slide, {
      toValue: SCREEN_H,
      duration: 220,
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) router.back();
    });
  };

  const openCreateNotebook = () => {
    router.replace({
      pathname: '/create-notebook',
      params: { parentId: parentIdParam },
    } as unknown as Href);
  };

  return (
    <View style={styles.root}>
      <Pressable style={styles.backdrop} onPress={close} accessibilityLabel="Kapat" />
      <Animated.View
        style={[
          styles.sheet,
          {
            paddingBottom: Math.max(insets.bottom, Spacing.lg),
            transform: [{ translateY: slide }],
          },
        ]}
      >
        <View style={styles.handleWrap}>
          <View style={styles.handle} />
        </View>
        <Text style={styles.title}>NEW</Text>

        <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
          <View style={styles.gridRow}>
            <Tile icon="tablet-portrait-outline" label="Notebook" onPress={openCreateNotebook} />
            <Tile icon="document-text-outline" label="Text Doc" badge />
            <Tile icon="grid-outline" label="Whiteboard" badge />
          </View>
          <View style={[styles.gridRow, styles.gridRowTwo]}>
            <View style={styles.halfTile}>
              <Tile icon="download-outline" label="Import" />
            </View>
            <View style={styles.halfTile}>
              <Tile icon="mic-outline" label="Voice Note" />
            </View>
          </View>

          <View style={styles.listBlock}>
            <RowItem icon="create-outline" label="Quick Note" showDivider />
            <RowItem icon="albums-outline" label="Study Set" showDivider />
            <RowItem icon="image-outline" label="Image" showDivider />
            <RowItem icon="camera-outline" label="Take Photo" showDivider={false} />
          </View>
        </ScrollView>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.38)',
  },
  sheet: {
    backgroundColor: LibraryTheme.background,
    borderTopLeftRadius: Radii.sheet,
    borderTopRightRadius: Radii.sheet,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.sm,
    maxHeight: SCREEN_H * 0.88,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 24,
  },
  handleWrap: {
    alignItems: 'center',
    paddingBottom: Spacing.md,
  },
  handle: {
    width: 40,
    height: 5,
    borderRadius: 3,
    backgroundColor: 'rgba(60,60,67,0.3)',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: LibraryTheme.label,
    marginBottom: Spacing.lg,
    textAlign: 'center',
  },
  gridRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  gridRowTwo: {
    marginTop: Spacing.md,
  },
  halfTile: {
    flex: 1,
  },
  listBlock: {
    marginTop: Spacing.xl,
    borderRadius: Radii.md,
    overflow: 'hidden',
  },
});
