import type { PaperStyle } from '@/types';

export const COVER_OPTIONS: { id: string; color: string; label: string }[] = [
  { id: 'blue', color: '#5AC8FA', label: 'Mavi' },
  { id: 'red', color: '#FF3B30', label: 'Kırmızı' },
  { id: 'black', color: '#1C1C1E', label: 'Siyah' },
  { id: 'kraft', color: '#C4A574', label: 'Kraft' },
];

export const PAPER_OPTIONS: {
  style: PaperStyle;
  label: string;
}[] = [
  { style: 'blank', label: 'Boş' },
  { style: 'ruled', label: 'Çizgili' },
  { style: 'squared', label: 'Kareli' },
  { style: 'dotted', label: 'Noktalı' },
];

export const DEFAULT_COVER = COVER_OPTIONS[0].color;
