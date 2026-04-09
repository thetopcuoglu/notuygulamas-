import {
  FlatList,
  ListRenderItem,
  StyleSheet,
  View,
} from 'react-native';

import { FolderCard } from '@/components/library/FolderCard';
import { EmptyLibraryState } from '@/components/library/EmptyLibraryState';
import { NotebookListTile } from '@/components/library/NotebookListTile';
import { Spacing } from '@/constants/theme';
import type { Item } from '@/types';

type Props = {
  items: Item[];
  numColumns: number;
  folderWidth: number;
  horizontalPad: number;
  emptyTitle: string;
  emptySubtitle: string;
  onFolderPress: (item: Item) => void;
  onNotebookPress: (item: Item) => void;
};

export function ItemGrid({
  items,
  numColumns,
  folderWidth,
  horizontalPad,
  emptyTitle,
  emptySubtitle,
  onFolderPress,
  onNotebookPress,
}: Props) {
  const renderItem: ListRenderItem<Item> = ({ item }) => (
    <View style={{ width: folderWidth }}>
      {item.type === 'notebook' ? (
        <NotebookListTile item={item} onPress={() => onNotebookPress(item)} />
      ) : (
        <FolderCard
          item={item}
          onPress={() => {
            if (item.type === 'folder') {
              onFolderPress(item);
            }
          }}
        />
      )}
    </View>
  );

  return (
    <FlatList
      data={items}
      key={numColumns}
      numColumns={numColumns}
      keyExtractor={(it) => it.id}
      renderItem={renderItem}
      ListEmptyComponent={
        <EmptyLibraryState title={emptyTitle} subtitle={emptySubtitle} />
      }
      columnWrapperStyle={
        numColumns > 1 && items.length > 0 ? styles.columnWrap : undefined
      }
      contentContainerStyle={[
        styles.listContent,
        { paddingHorizontal: horizontalPad },
        items.length === 0 && styles.listContentEmpty,
      ]}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingBottom: 120,
    paddingTop: Spacing.sm,
    flexGrow: 1,
  },
  listContentEmpty: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  columnWrap: {
    gap: Spacing.md,
  },
});
