import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';

type SectionType = {
  id: string;
  title: string;
  icon: string;
  color: string;
  rows: { key: string; val: string; risk: string; action: string }[];
};

// TNM/AJCC/ACR codes in `key` are stable data — copied verbatim, never translated.
const buildSections = (t: (k: string) => string): SectionType[] => {
  const mk = (
    id: string,
    icon: string,
    color: string,
    rows: { k: string; r?: boolean; a?: boolean }[],
  ): SectionType => ({
    id,
    title: t(`reference.sec.${id}.title`),
    icon,
    color,
    rows: rows.map((row, i) => ({
      key: row.k,
      val: t(`reference.sec.${id}.r${i}v`),
      risk: row.r ? t(`reference.sec.${id}.r${i}r`) : '',
      action: row.a ? t(`reference.sec.${id}.r${i}a`) : '',
    })),
  });
  return [
    mk('birads', 'image-outline', '#3B82F6', [
      { k: 'ACR 0', r: true, a: true },
      { k: 'ACR 1', r: true, a: true },
      { k: 'ACR 2', r: true, a: true },
      { k: 'ACR 3', r: true, a: true },
      { k: 'ACR 4A', r: true, a: true },
      { k: 'ACR 4B', r: true, a: true },
      { k: 'ACR 4C', r: true, a: true },
      { k: 'ACR 5', r: true, a: true },
      { k: 'ACR 6', r: true, a: true },
    ]),
    mk('tnm', 'layers-outline', '#1A7B6E', [
      { k: 'T1' }, { k: '  T1a' }, { k: '  T1b' }, { k: '  T1c' },
      { k: 'T2' }, { k: 'T3' }, { k: 'T4' }, { k: '  T4d' },
      { k: 'N0' }, { k: 'N1' }, { k: 'N2' }, { k: 'N3' },
      { k: 'M0' }, { k: 'M1' },
    ]),
    mk('ajcc_stages', 'trending-up-outline', '#1A7B6E', [
      { k: 'Stade IA', r: true, a: true },
      { k: 'Stade IIA', r: true, a: true },
      { k: 'Stade IIB', r: true, a: true },
      { k: 'Stade IIIA', r: true, a: true },
      { k: 'Stade IIIB', r: true, a: true },
      { k: 'Stade IIIC', r: true, a: true },
      { k: 'Stade IV', r: true, a: true },
    ]),
    mk('grade', 'stats-chart-outline', '#8B5CF6', [
      { k: 'Grade I', r: true, a: true },
      { k: 'Grade II', r: true, a: true },
      { k: 'Grade III', r: true, a: true },
    ]),
    mk('subtypes', 'pulse-outline', '#D64E7B', [
      { k: 'Luminal A', r: true, a: true },
      { k: 'Luminal B HER2−', r: true, a: true },
      { k: 'Luminal B HER2+', r: true, a: true },
      { k: 'HER2 enrichi', r: true, a: true },
      { k: 'Triple négatif', r: true, a: true },
    ]),
    mk('her2', 'flash-outline', '#F59E0B', [
      { k: 'IHC 0', a: true },
      { k: 'IHC 1+', a: true },
      { k: 'IHC 2+', a: true },
      { k: 'IHC 3+', a: true },
      { k: 'FISH ratio ≥ 2', a: true },
      { k: 'FISH ratio < 2' },
    ]),
    mk('protocols', 'water-outline', '#EC4899', [
      { k: 'AC-T', a: true },
      { k: 'TC × 4-6', a: true },
      { k: 'TCH × 6', a: true },
      { k: 'KEYNOTE-522', a: true },
      { k: 'CREATE-X', a: true },
      { k: 'OlympiA', a: true },
    ]),
  ];
};

const buildNccn = (t: (k: string) => string) => {
  const mk = (i: number, color: string, n: number) => ({
    sub: t(`reference.nccn.s${i}.sub`),
    color,
    items: Array.from({ length: n }, (_, j) => t(`reference.nccn.s${i}.i${j}`)),
  });
  return [
    mk(0, '#16A34A', 5),
    mk(1, '#F59E0B', 4),
    mk(2, '#8B5CF6', 5),
    mk(3, '#EF4444', 5),
    mk(4, '#6B7280', 5),
  ];
};

const buildEsmo = (t: (k: string) => string) => {
  const mk = (i: number, color: string, n: number) => ({
    sub: t(`reference.esmo.s${i}.sub`),
    color,
    items: Array.from({ length: n }, (_, j) => t(`reference.esmo.s${i}.i${j}`)),
  });
  return [
    mk(0, '#0369A1', 7),
    mk(1, '#7C3AED', 5),
    mk(2, '#D64E7B', 5),
    mk(3, '#DC2626', 5),
    mk(4, '#0D9488', 5),
  ];
};

export default function ReferenceScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { t } = useLanguage();
  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const [expanded, setExpanded] = useState<string | null>('birads');
  const [guideOpen, setGuideOpen] = useState<'nccn' | 'esmo' | null>(null);

  const toggle = (id: string) => setExpanded((prev) => (prev === id ? null : id));

  const SECTIONS = buildSections(t);
  const NCCN_SECTIONS = buildNccn(t);
  const ESMO_SECTIONS = buildEsmo(t);

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.background, paddingTop: topPad + 16, borderBottomColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.text, fontFamily: 'Inter-Bold' }]}>{t('reference.title')}</Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          {t('reference.subtitle')}
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingBottom: Platform.OS === 'web' ? 100 : 80 }]}
        showsVerticalScrollIndicator={false}
      >

        {/* ── NCCN 2024 Guidelines ─────────────────────────────── */}
        <TouchableOpacity
          style={[styles.guideHeader, { backgroundColor: '#16548E18', borderColor: '#16548E40' }]}
          onPress={() => setGuideOpen(guideOpen === 'nccn' ? null : 'nccn')}
          activeOpacity={0.8}
        >
          <View style={[styles.guideIcon, { backgroundColor: '#16548E' }]}>
            <Text style={[styles.guideIconTxt, { fontFamily: 'Inter-Bold' }]}>N</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.guideName, { color: '#16548E', fontFamily: 'Inter-Bold' }]}>{t('reference.nccn.name')}</Text>
            <Text style={[styles.guideSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('reference.nccn.tagline')}
            </Text>
          </View>
          <Ionicons name={guideOpen === 'nccn' ? 'chevron-up' : 'chevron-down'} size={18} color={colors.mutedForeground} />
        </TouchableOpacity>

        {guideOpen === 'nccn' && (
          <View style={[styles.guideBody, { backgroundColor: colors.card, borderColor: colors.border }]}>
            {NCCN_SECTIONS.map((sec, si) => (
              <View key={si} style={[styles.guideSection, { borderBottomColor: colors.border, borderBottomWidth: si < NCCN_SECTIONS.length - 1 ? 1 : 0 }]}>
                <View style={[styles.guideSectionDot, { backgroundColor: sec.color }]} />
                <View style={{ flex: 1 }}>
                  <Text style={[styles.guideSectionTitle, { color: sec.color, fontFamily: 'Inter-Bold' }]}>{sec.sub}</Text>
                  {sec.items.map((item, ii) => (
                    <View key={ii} style={styles.guideItem}>
                      <Text style={[styles.guideBullet, { color: sec.color }]}>•</Text>
                      <Text style={[styles.guideItemTxt, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{item}</Text>
                    </View>
                  ))}
                </View>
              </View>
            ))}
            <View style={[styles.guideRef, { borderTopColor: colors.border }]}>
              <Text style={[styles.guideRefTxt, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                {t('reference.nccn.ref')}
              </Text>
            </View>
          </View>
        )}

        {/* ── ESMO Guidelines ──────────────────────────────────── */}
        <TouchableOpacity
          style={[styles.guideHeader, { backgroundColor: '#B4530918', borderColor: '#B4530940', marginTop: 10 }]}
          onPress={() => setGuideOpen(guideOpen === 'esmo' ? null : 'esmo')}
          activeOpacity={0.8}
        >
          <View style={[styles.guideIcon, { backgroundColor: '#B45309' }]}>
            <Text style={[styles.guideIconTxt, { fontFamily: 'Inter-Bold' }]}>E</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.guideName, { color: '#B45309', fontFamily: 'Inter-Bold' }]}>{t('reference.esmo.name')}</Text>
            <Text style={[styles.guideSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('reference.esmo.tagline')}
            </Text>
          </View>
          <Ionicons name={guideOpen === 'esmo' ? 'chevron-up' : 'chevron-down'} size={18} color={colors.mutedForeground} />
        </TouchableOpacity>

        {guideOpen === 'esmo' && (
          <View style={[styles.guideBody, { backgroundColor: colors.card, borderColor: colors.border }]}>
            {ESMO_SECTIONS.map((sec, si) => (
              <View key={si} style={[styles.guideSection, { borderBottomColor: colors.border, borderBottomWidth: si < ESMO_SECTIONS.length - 1 ? 1 : 0 }]}>
                <View style={[styles.guideSectionDot, { backgroundColor: sec.color }]} />
                <View style={{ flex: 1 }}>
                  <Text style={[styles.guideSectionTitle, { color: sec.color, fontFamily: 'Inter-Bold' }]}>{sec.sub}</Text>
                  {sec.items.map((item, ii) => (
                    <View key={ii} style={styles.guideItem}>
                      <Text style={[styles.guideBullet, { color: sec.color }]}>•</Text>
                      <Text style={[styles.guideItemTxt, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{item}</Text>
                    </View>
                  ))}
                </View>
              </View>
            ))}
            <View style={[styles.guideRef, { borderTopColor: colors.border }]}>
              <Text style={[styles.guideRefTxt, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                {t('reference.esmo.ref')}
              </Text>
            </View>
          </View>
        )}

        {/* ── Existing sections ─── */}
        <View style={{ marginTop: 10 }}>
          {SECTIONS.map((sec) => {
            const isOpen = expanded === sec.id;
            return (
              <View key={sec.id} style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <TouchableOpacity
                  style={styles.sectionHeader}
                  onPress={() => toggle(sec.id)}
                  activeOpacity={0.75}
                >
                  <View style={[styles.secIconWrap, { backgroundColor: sec.color + '18' }]}>
                    <Ionicons name={sec.icon as any} size={16} color={sec.color} />
                  </View>
                  <Text style={[styles.sectionTitle, { color: colors.text, fontFamily: 'Inter-SemiBold', flex: 1 }]}>
                    {sec.title}
                  </Text>
                  <Ionicons
                    name={isOpen ? 'chevron-up' : 'chevron-down'}
                    size={18}
                    color={colors.mutedForeground}
                  />
                </TouchableOpacity>

                {isOpen && (
                  <View style={[styles.tableWrap, { borderTopColor: colors.border }]}>
                    {sec.rows.map((row, idx) => (
                      <View
                        key={idx}
                        style={[
                          styles.row,
                          { borderBottomColor: colors.border },
                          idx === sec.rows.length - 1 && { borderBottomWidth: 0 },
                        ]}
                      >
                        <Text style={[styles.rowKey, { color: sec.color, fontFamily: 'Inter-SemiBold', minWidth: row.key.startsWith('  ') ? 90 : 80 }]}>
                          {row.key}
                        </Text>
                        <View style={styles.rowContent}>
                          <Text style={[styles.rowVal, { color: colors.text, fontFamily: 'Inter-Regular' }]}>
                            {row.val}
                          </Text>
                          {row.action ? (
                            <Text style={[styles.rowAction, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                              {row.action}
                            </Text>
                          ) : null}
                        </View>
                        {row.risk ? (
                          <Text style={[styles.rowRisk, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
                            {row.risk}
                          </Text>
                        ) : null}
                      </View>
                    ))}
                  </View>
                )}
              </View>
            );
          })}
        </View>

        <View style={[styles.refBox, { backgroundColor: colors.muted, borderRadius: 12 }]}>
          <Text style={[styles.refTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
            {t('reference.sourcesTitle')}
          </Text>
          <Text style={[styles.refText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {t('reference.sourcesText')}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { paddingHorizontal: 20, paddingBottom: 14, borderBottomWidth: 1 },
  title: { fontSize: 28, letterSpacing: -0.5 },
  subtitle: { fontSize: 12, marginTop: 4 },
  scroll: { padding: 16 },
  guideHeader: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, borderWidth: 1.5, padding: 14 },
  guideIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  guideIconTxt: { color: '#FFF', fontSize: 18 },
  guideName: { fontSize: 12, marginBottom: 2 },
  guideSub: { fontSize: 10, lineHeight: 14 },
  guideBody: { borderRadius: 14, borderWidth: 1, overflow: 'hidden', marginTop: 4 },
  guideSection: { flexDirection: 'row', alignItems: 'flex-start', padding: 14 },
  guideSectionDot: { width: 4, borderRadius: 2, alignSelf: 'stretch', marginRight: 12, minHeight: 20 },
  guideSectionTitle: { fontSize: 11, marginBottom: 7 },
  guideItem: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 5 },
  guideBullet: { fontSize: 12, marginRight: 6, marginTop: 1 },
  guideItemTxt: { flex: 1, fontSize: 11, lineHeight: 17 },
  guideRef: { padding: 12, borderTopWidth: 1 },
  guideRefTxt: { fontSize: 10, lineHeight: 15 },
  section: { borderRadius: 16, borderWidth: 1, overflow: 'hidden', marginBottom: 10 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', padding: 14 },
  secIconWrap: { width: 32, height: 32, borderRadius: 9, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  sectionTitle: { fontSize: 13 },
  tableWrap: { borderTopWidth: 1 },
  row: { flexDirection: 'row', alignItems: 'flex-start', paddingHorizontal: 14, paddingVertical: 10, borderBottomWidth: 1 },
  rowKey: { fontSize: 12, paddingTop: 1 },
  rowContent: { flex: 1 },
  rowVal: { fontSize: 12, lineHeight: 17 },
  rowAction: { fontSize: 11, lineHeight: 15, marginTop: 2 },
  rowRisk: { fontSize: 11, paddingTop: 2 },
  refBox: { padding: 14, marginTop: 4 },
  refTitle: { fontSize: 13, marginBottom: 8 },
  refText: { fontSize: 11, lineHeight: 19 },
});
