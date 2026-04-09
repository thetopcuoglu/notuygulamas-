import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams, type Href } from 'expo-router';
import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FolderDetailHeader } from '@/components/library/FolderDetailHeader';
import { ItemGrid } from '@/components/library/ItemGrid';
import { LibraryTheme, Radii, Spacing } from '@/constants/theme';
import { useLibraryStore } from '@/store/useLibraryStore';
import type { Item } from '@/types';

const TAB_BAR_VISUAL = 49;

export default function FolderContentsScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const params = useLocalSearchParams<{ id?: string | string[]; name?: string | string[] }>();

  const folderId = String(
    Array.isArray(params.id) ? params.id[0] ?? '' : params.id ?? ''
  );
  const paramName = String(
    Array.isArray(params.name) ? params.name[0] ?? '' : params.name ?? ''
  );

  const items = useLibraryStore((s) => s.items);
  const createItem = useLibraryStore((s) => s.createItem);

  const displayName = useMemo(() => {
    if (paramName) return paramName;
    const found = items.find((i) => i.id === folderId);
    return found?.name ?? 'Klasör';
  }, [paramName, folderId, items]);

  const childItems = useLibraryStore((s) => s.getItemsByParent(folderId));

  const numColumns = width >= 900 ? 3 : 2;
  const horizontalPad = Spacing.xl;
  const gap = Spacing.md;
  const folderWidth = (width - horizontalPad * 2 - gap * (numColumns - 1)) / numColumns;

  const goBack = () => {
    router.back();
  };

  const onFolderPress = (item: Item) => {
    router.push({
      pathname: '/(tabs)/folder/[id]',
      params: { id: item.id, name: item.name },
    } as unknown as Href);
  };

  const onNotebookPress = (item: Item) => {
    router.push({
      pathname: '/notebook/[id]',
      params: { id: item.id },
    } as unknown as Href);
  };

  return (
    <View style={styles.root}>
      <FolderDetailHeader title={displayName} onBack={goBack} />

      <Pressable
        onPress={() => createItem('Alt Klasör', 'folder', folderId)}
        style={({ pressed }) => [styles.testBtn, pressed && { opacity: 0.85 }]}
        accessibilityRole="button"
        accessibilityLabel="Test alt klasörü ekle"
      >
        <Ionicons name="folder-open-outline" size={18} color={LibraryTheme.tint} />
        <Text style={styles.testBtnText}>Test Alt Klasör Ekle</Text>
      </Pressable>

      <ItemGrid
        items={childItems}
        numColumns={numColumns}
        folderWidth={folderWidth}
        horizontalPad={horizontalPad}
        emptyTitle="Henüz bir notun yok"
        emptySubtitle="Başlamak için sağ alttaki + butonuna tıkla"
        onFolderPress={onFolderPress}
        onNotebookPress={onNotebookPress}
      />

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Yeni not veya belge oluştur"
        onPress={() =>
          router.push({
            pathname: '/new',
            params: { parentId: folderId },
          } as unknown as Href)
        }
        style={[
          styles.fab,
          {
            bottom: insets.bottom + TAB_BAR_VISUAL + Spacing.md,
            right: horizontalPad,
          },
        ]}
      >
        <Ionicons name="add" size={26} color="#FFFFFF" />
        <Text style={styles.fabLabel}>Yeni</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: LibraryTheme.background,
  },
  testBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    marginHorizontal: Spacing.xl,
    marginBottom: Spacing.md,
    paddingVertical: Spacing.md,
    borderRadius: Radii.md,
    backgroundColor: LibraryTheme.groupedBackground,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: LibraryTheme.separator,
  },
  testBtnText: {
    fontSize: 16,
    fontWeight: '600',
    color: LibraryTheme.tint,
  },
  fab: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: LibraryTheme.tint,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    borderRadius: Radii.xl,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  fabLabel: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '600',
  },
});
