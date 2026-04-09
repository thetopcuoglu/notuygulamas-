import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { libraryPersistStorage } from '@/store/mmkvPersistStorage';
import type { Item, ItemType, PaperStyle } from '@/types';

function generateId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

function collectDescendantIds(items: Item[], rootId: string): Set<string> {
  const ids = new Set<string>();
  const walk = (id: string) => {
    ids.add(id);
    for (const it of items) {
      if (it.parentId === id) walk(it.id);
    }
  };
  walk(rootId);
  return ids;
}

export type CreateNotebookOptions = {
  coverColor?: string;
  paperStyle?: PaperStyle;
};

type LibraryState = {
  items: Item[];
  createItem: (
    name: string,
    type: ItemType,
    parentId: string | null,
    notebook?: CreateNotebookOptions
  ) => void;
  deleteItem: (id: string) => void;
  renameItem: (id: string, newName: string) => void;
  getItemsByParent: (parentId: string | null) => Item[];
};

export const useLibraryStore = create<LibraryState>()(
  persist(
    (set, get) => ({
      items: [],

      createItem: (name, type, parentId, notebook) => {
        const now = Date.now();
        const item: Item = {
          id: generateId(),
          name: name.trim() || 'Adsız',
          type,
          parentId,
          createdAt: now,
          updatedAt: now,
        };
        if (type === 'notebook' && notebook) {
          if (notebook.coverColor) item.coverColor = notebook.coverColor;
          if (notebook.paperStyle) item.paperStyle = notebook.paperStyle;
        }
        set((s) => ({ items: [...s.items, item] }));
      },

      deleteItem: (id) => {
        const { items } = get();
        const toRemove = collectDescendantIds(items, id);
        set({
          items: items.filter((i) => !toRemove.has(i.id)),
        });
      },

      renameItem: (id, newName) => {
        const trimmed = newName.trim();
        if (!trimmed) return;
        const now = Date.now();
        set((s) => ({
          items: s.items.map((i) =>
            i.id === id ? { ...i, name: trimmed, updatedAt: now } : i
          ),
        }));
      },

      getItemsByParent: (parentId) => {
        const { items } = get();
        return items.filter((i) => {
          if (parentId === null) return i.parentId === null;
          return i.parentId === parentId;
        });
      },
    }),
    {
      name: 'notdefterim-library-store',
      storage: createJSONStorage(() => libraryPersistStorage),
      partialize: (state) => ({ items: state.items }),
      version: 1,
    }
  )
);
