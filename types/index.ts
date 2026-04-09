export type ItemType = 'folder' | 'notebook' | 'pdf';

export type PaperStyle = 'blank' | 'ruled' | 'squared' | 'dotted';

export type Item = {
  id: string;
  name: string;
  type: ItemType;
  parentId: string | null;
  createdAt: number;
  updatedAt: number;
  /** Defter kapak rengi (hex), yalnızca type === 'notebook' */
  coverColor?: string;
  /** Sayfa şablonu, yalnızca type === 'notebook' */
  paperStyle?: PaperStyle;
};
