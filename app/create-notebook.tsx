import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COVER_OPTIONS, DEFAULT_COVER, PAPER_OPTIONS } from '@/constants/createNotebook';
import { LibraryTheme, Radii, Spacing } from '@/constants/theme';
import { useLibraryStore } from '@/store/useLibraryStore';
import type { PaperStyle } from '@/types';

function PaperPreview({ style }: { style: PaperStyle }) {
  const cell = 9;
  const rows = 5;
  const cols = 4;

  if (style === 'blank') {
    return <View style={[previewStyles.inner, { backgroundColor: '#FAFAFA' }]} />;
  }

  if (style === 'ruled') {
    return (
      <View style={[previewStyles.inner, previewStyles.ruledBg]}>
        {Array.from({ length: 7 }).map((_, i) => (
          <View
            key={i}
            style={[
              previewStyles.ruledLine,
              { top: 8 + i * 7 },
            ]}
          />
        ))}
      </View>
    );
  }

  if (style === 'squared') {
    return (
      <View style={[previewStyles.inner, previewStyles.squaredBg]}>
        {Array.from({ length: rows + 1 }).map((_, r) => (
          <View
            key={`h${r}`}
            style={[previewStyles.gridLineH, { top: r * cell }]}
          />
        ))}
        {Array.from({ length: cols + 1 }).map((_, c) => (
          <View
            key={`v${c}`}
            style={[previewStyles.gridLineV, { left: c * cell }]}
          />
        ))}
      </View>
    );
  }

  /* dotted */
  return (
    <View style={[previewStyles.inner, previewStyles.dottedBg]}>
      {Array.from({ length: rows * cols }, (_, i) => {
        const r = Math.floor(i / cols);
        const c = i % cols;
        return (
          <View
            key={i}
            style={[
              previewStyles.dot,
              { left: 6 + c * cell, top: 6 + r * cell },
            ]}
          />
        );
      })}
    </View>
  );
}

const previewStyles = StyleSheet.create({
  inner: {
    width: '100%',
    height: '100%',
    borderRadius: 6,
    overflow: 'hidden',
    position: 'relative',
  },
  ruledBg: {
    backgroundColor: '#FDFDFD',
  },
  ruledLine: {
    position: 'absolute',
    left: 4,
    right: 4,
    height: StyleSheet.hairlineWidth,
    backgroundColor: 'rgba(0,0,122,0.22)',
  },
  squaredBg: {
    backgroundColor: '#FDFDFD',
  },
  gridLineH: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: StyleSheet.hairlineWidth,
    backgroundColor: 'rgba(0,0,122,0.18)',
  },
  gridLineV: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: StyleSheet.hairlineWidth,
    backgroundColor: 'rgba(0,0,122,0.18)',
  },
  dottedBg: {
    backgroundColor: '#FBFBFB',
  },
  dot: {
    position: 'absolute',
    width: 2,
    height: 2,
    borderRadius: 1,
    backgroundColor: 'rgba(60,60,67,0.35)',
  },
});

export default function CreateNotebookScreen() {
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ parentId?: string | string[] }>();
  const createItem = useLibraryStore((s) => s.createItem);

  const parentId = useMemo(() => {
    const raw = Array.isArray(params.parentId) ? params.parentId[0] : params.parentId;
    if (raw === undefined || raw === null || raw === '') return null;
    return String(raw);
  }, [params.parentId]);

  const [title, setTitle] = useState('');
  const [coverColor, setCoverColor] = useState(DEFAULT_COVER);
  const [paperStyle, setPaperStyle] = useState<PaperStyle>('blank');

  const onCancel = () => {
    router.back();
  };

  const onCreate = () => {
    const name = title.trim() || 'Yeni Defter';
    createItem(name, 'notebook', parentId, {
      coverColor,
      paperStyle,
    });
    router.back();
  };

  return (
    <KeyboardAvoidingView
      style={[styles.root, { paddingTop: insets.top }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.header}>
        <View style={styles.headerSide}>
          <Pressable onPress={onCancel} hitSlop={12}>
            <Text style={styles.headerBtnTextMuted}>İptal</Text>
          </Pressable>
        </View>
        <Text style={styles.headerTitle}>Yeni Defter</Text>
        <View style={[styles.headerSide, styles.headerSideEnd]}>
          <Pressable onPress={onCreate} hitSlop={12}>
            <Text style={styles.headerBtnTextPrimary}>Oluştur</Text>
          </Pressable>
        </View>
      </View>

      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: insets.bottom + Spacing.xxl },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.fieldLabel}>Defter adı</Text>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="Örn. Matematik"
          placeholderTextColor={LibraryTheme.secondaryLabel}
          style={styles.input}
          returnKeyType="done"
        />

        <Text style={[styles.fieldLabel, styles.sectionSpacer]}>Kapak</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hScroll}
        >
          {COVER_OPTIONS.map((c) => {
            const selected = coverColor === c.color;
            return (
              <Pressable
                key={c.id}
                onPress={() => setCoverColor(c.color)}
                style={[styles.coverPick, selected && styles.coverPickSelected]}
              >
                <View style={[styles.coverSwatch, { backgroundColor: c.color }]}>
                  <View style={styles.coverLabelMini} />
                </View>
                <Text style={styles.coverLabel}>{c.label}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <Text style={[styles.fieldLabel, styles.sectionSpacer]}>Kağıt şablonu</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hScroll}
        >
          {PAPER_OPTIONS.map((p) => {
            const selected = paperStyle === p.style;
            return (
              <Pressable
                key={p.style}
                onPress={() => setPaperStyle(p.style)}
                style={[styles.paperPick, selected && styles.paperPickSelected]}
              >
                <View style={styles.paperThumb}>
                  <PaperPreview style={p.style} />
                </View>
                <Text style={styles.paperLabel}>{p.label}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: LibraryTheme.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: LibraryTheme.separator,
  },
  headerSide: {
    width: 88,
    justifyContent: 'center',
  },
  headerSideEnd: {
    alignItems: 'flex-end',
  },
  headerBtnTextMuted: {
    fontSize: 17,
    color: LibraryTheme.tint,
  },
  headerBtnTextPrimary: {
    fontSize: 17,
    fontWeight: '600',
    color: LibraryTheme.tint,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 17,
    fontWeight: '600',
    color: LibraryTheme.label,
  },
  scroll: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: LibraryTheme.secondaryLabel,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
    marginBottom: Spacing.sm,
  },
  sectionSpacer: {
    marginTop: Spacing.xl,
  },
  input: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: LibraryTheme.separator,
    borderRadius: Radii.md,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Platform.select({ ios: 14, default: 12 }),
    fontSize: 17,
    color: LibraryTheme.label,
    backgroundColor: LibraryTheme.groupedBackground,
  },
  hScroll: {
    gap: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  coverPick: {
    alignItems: 'center',
    padding: Spacing.sm,
    borderRadius: Radii.md,
    borderWidth: 3,
    borderColor: 'transparent',
  },
  coverPickSelected: {
    borderColor: LibraryTheme.tint,
    backgroundColor: 'rgba(0,122,255,0.06)',
  },
  coverSwatch: {
    width: 72,
    height: 96,
    borderRadius: Radii.md,
    overflow: 'hidden',
    alignItems: 'center',
    paddingTop: 10,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(0,0,0,0.1)',
  },
  coverLabelMini: {
    width: '70%',
    height: 10,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.9)',
  },
  coverLabel: {
    marginTop: Spacing.sm,
    fontSize: 13,
    fontWeight: '500',
    color: LibraryTheme.label,
  },
  paperPick: {
    alignItems: 'center',
    padding: Spacing.sm,
    borderRadius: Radii.md,
    borderWidth: 3,
    borderColor: 'transparent',
  },
  paperPickSelected: {
    borderColor: LibraryTheme.tint,
    backgroundColor: 'rgba(0,122,255,0.06)',
  },
  paperThumb: {
    width: 72,
    height: 96,
    borderRadius: Radii.md,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: LibraryTheme.separator,
  },
  paperLabel: {
    marginTop: Spacing.sm,
    fontSize: 13,
    fontWeight: '500',
    color: LibraryTheme.label,
  },
});
