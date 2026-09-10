import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Stack } from 'expo-router';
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

const TEAL = '#1A7B6E';
const AMBER = '#F59E0B';

const buildSections = (t: (k: string) => string) => [
  {
    id: 'birads',
    title: t('imagingGuide.birads.title'),
    icon: 'scan-outline',
    items: [
      { label: 'BI-RADS 0', desc: t('imagingGuide.birads.d0'), color: '#F59E0B' },
      { label: 'BI-RADS 1', desc: t('imagingGuide.birads.d1'), color: '#22C55E' },
      { label: 'BI-RADS 2', desc: t('imagingGuide.birads.d2'), color: '#22C55E' },
      { label: 'BI-RADS 3', desc: t('imagingGuide.birads.d3'), color: '#3B82F6' },
      { label: 'BI-RADS 4A', desc: t('imagingGuide.birads.d4a'), color: '#F59E0B' },
      { label: 'BI-RADS 4B', desc: t('imagingGuide.birads.d4b'), color: '#F59E0B' },
      { label: 'BI-RADS 4C', desc: t('imagingGuide.birads.d4c'), color: '#EF4444' },
      { label: 'BI-RADS 5', desc: t('imagingGuide.birads.d5'), color: '#EF4444' },
      { label: 'BI-RADS 6', desc: t('imagingGuide.birads.d6'), color: '#7C3AED' },
    ],
  },
  {
    id: 'irm',
    title: t('imagingGuide.irm.title'),
    icon: 'magnet-outline',
    items: [
      { label: t('imagingGuide.irm.l1'), desc: t('imagingGuide.irm.d1'), color: '#22C55E' },
      { label: t('imagingGuide.irm.l2'), desc: t('imagingGuide.irm.d2'), color: '#3B82F6' },
      { label: t('imagingGuide.irm.l3'), desc: t('imagingGuide.irm.d3'), color: '#EF4444' },
      { label: t('imagingGuide.irm.l4'), desc: t('imagingGuide.irm.d4'), color: '#22C55E' },
      { label: t('imagingGuide.irm.l5'), desc: t('imagingGuide.irm.d5'), color: '#EF4444' },
      { label: t('imagingGuide.irm.l6'), desc: t('imagingGuide.irm.d6'), color: '#F59E0B' },
      { label: t('imagingGuide.irm.l7'), desc: t('imagingGuide.irm.d7'), color: '#7C3AED' },
      { label: t('imagingGuide.irm.l8'), desc: t('imagingGuide.irm.d8'), color: '#3B82F6' },
    ],
  },
  {
    id: 'sentinel',
    title: t('imagingGuide.sentinel.title'),
    icon: 'locate-outline',
    items: [
      { label: t('imagingGuide.sentinel.l1'), desc: t('imagingGuide.sentinel.d1'), color: '#1A7B6E' },
      { label: t('imagingGuide.sentinel.l2'), desc: t('imagingGuide.sentinel.d2'), color: '#0EA5E9' },
      { label: t('imagingGuide.sentinel.l3'), desc: t('imagingGuide.sentinel.d3'), color: '#1A7B6E' },
      { label: t('imagingGuide.sentinel.l4'), desc: t('imagingGuide.sentinel.d4'), color: '#F59E0B' },
      { label: t('imagingGuide.sentinel.l5'), desc: t('imagingGuide.sentinel.d5'), color: '#22C55E' },
      { label: t('imagingGuide.sentinel.l6'), desc: t('imagingGuide.sentinel.d6'), color: '#EF4444' },
      { label: t('imagingGuide.sentinel.l7'), desc: t('imagingGuide.sentinel.d7'), color: '#7C3AED' },
      { label: t('imagingGuide.sentinel.l8'), desc: t('imagingGuide.sentinel.d8'), color: '#3B82F6' },
    ],
  },
  {
    id: 'tumor',
    title: t('imagingGuide.tumor.title'),
    icon: 'apps-outline',
    items: [
      { label: t('imagingGuide.tumor.l1'), desc: t('imagingGuide.tumor.d1'), color: '#1A7B6E' },
      { label: t('imagingGuide.tumor.l2'), desc: t('imagingGuide.tumor.d2'), color: '#0EA5E9' },
      { label: t('imagingGuide.tumor.l3'), desc: t('imagingGuide.tumor.d3'), color: '#3B82F6' },
      { label: t('imagingGuide.tumor.l4'), desc: t('imagingGuide.tumor.d4'), color: '#7C3AED' },
      { label: t('imagingGuide.tumor.l5'), desc: t('imagingGuide.tumor.d5'), color: '#F59E0B' },
      { label: t('imagingGuide.tumor.l6'), desc: t('imagingGuide.tumor.d6'), color: '#EF4444' },
    ],
  },
] as const;

export default function ImagingGuideScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const [expanded, setExpanded] = useState<string | null>(null);
  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const SECTIONS = buildSections(t);

  const toggle = (id: string) => {
    Haptics.selectionAsync();
    setExpanded(prev => prev === id ? null : id);
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingTop: topPad + 16, paddingBottom: 100 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.header, { backgroundColor: TEAL + '12', borderColor: TEAL + '30' }]}>
          <Ionicons name="scan-circle-outline" size={28} color={TEAL} />
          <View style={{ marginLeft: 12, flex: 1 }}>
            <Text style={[styles.headerTitle, { color: TEAL, fontFamily: 'Inter-Bold' }]}>
              {t('imagingGuide.headerTitle')}
            </Text>
            <Text style={[styles.headerSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('imagingGuide.headerSub')}
            </Text>
          </View>
        </View>

        {SECTIONS.map((section) => {
          const isOpen = expanded === section.id;
          return (
            <View key={section.id} style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => toggle(section.id)}
                style={styles.cardHeader}
              >
                <View style={[styles.iconWrap, { backgroundColor: TEAL + '18' }]}>
                  <Ionicons name={section.icon as any} size={18} color={TEAL} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.cardTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
                    {section.title}
                  </Text>
                </View>
                <Ionicons
                  name={isOpen ? 'chevron-up' : 'chevron-down'}
                  size={18}
                  color={colors.mutedForeground}
                />
              </TouchableOpacity>

              {isOpen && (
                <View style={styles.cardBody}>
                  {section.items.map((item, i) => (
                    <View key={i} style={[styles.itemRow, { borderBottomColor: colors.border }]}>
                      <View style={[styles.itemDot, { backgroundColor: item.color }]} />
                      <View style={{ flex: 1 }}>
                        <Text style={[styles.itemLabel, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
                          {item.label}
                        </Text>
                        <Text style={[styles.itemDesc, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                          {item.desc}
                        </Text>
                      </View>
                    </View>
                  ))}
                </View>
              )}
            </View>
          );
        })}

        <View style={[styles.disclaimer, { backgroundColor: colors.warning + '12', borderColor: colors.warning + '40' }]}>
          <Ionicons name="information-circle-outline" size={14} color={colors.warning} style={{ marginTop: 1, marginRight: 8 }} />
          <Text style={[styles.disclaimerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {t('imagingGuide.disclaimer')}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { paddingHorizontal: 16 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 16,
  },
  headerTitle: { fontSize: 18 },
  headerSub: { fontSize: 12, marginTop: 2 },
  card: {
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 10,
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  cardTitle: { fontSize: 14, flex: 1 },
  cardBody: { paddingHorizontal: 14, paddingBottom: 14 },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 8,
    borderBottomWidth: 1,
  },
  itemDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 5,
    marginRight: 10,
  },
  itemLabel: { fontSize: 12, marginBottom: 1 },
  itemDesc: { fontSize: 11, lineHeight: 15 },
  disclaimer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 20,
  },
  disclaimerText: { flex: 1, fontSize: 11, lineHeight: 16 },
});
