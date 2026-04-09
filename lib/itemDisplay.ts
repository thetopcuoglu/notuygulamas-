import type { Item } from '@/types';

import { LibraryTheme } from '@/constants/theme';

export type CardAccent = 'blue' | 'yellow' | 'green' | 'pink' | 'grid';

const ACCENTS: CardAccent[] = ['grid', 'yellow', 'green', 'pink', 'blue'];

function hashId(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) {
    h = (h * 31 + id.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

export function accentForItemId(id: string): CardAccent {
  return ACCENTS[hashId(id) % ACCENTS.length];
}

export function accentColor(accent: CardAccent): string {
  switch (accent) {
    case 'yellow':
      return LibraryTheme.accentYellow;
    case 'green':
      return LibraryTheme.accentGreen;
    case 'pink':
      return LibraryTheme.accentRose;
    case 'grid':
      return '#C5E3F5';
    case 'blue':
    default:
      return LibraryTheme.accentBlue;
  }
}

export function formatItemDate(ts: number): string {
  try {
    return new Date(ts).toLocaleDateString('tr-TR', {
      day: 'numeric',
      month: 'numeric',
      year: 'numeric',
    });
  } catch {
    return '';
  }
}

export type ItemPreview = {
  accent: CardAccent;
  useGrid: boolean;
  icon: 'folder' | 'book-outline' | 'document-text-outline';
  starOnYellow: boolean;
  cardBg?: string;
};

export function previewForItem(item: Item): ItemPreview {
  const accent = accentForItemId(item.id);
  if (item.type === 'pdf') {
    return {
      accent: 'pink',
      useGrid: false,
      icon: 'document-text-outline',
      starOnYellow: false,
      cardBg: '#FF8A80',
    };
  }
  if (item.type === 'notebook') {
    return {
      accent,
      useGrid: accent === 'grid',
      icon: 'book-outline',
      starOnYellow: accent === 'yellow',
    };
  }
  return {
    accent,
    useGrid: accent === 'grid',
    icon: 'folder',
    starOnYellow: accent === 'yellow',
  };
}
