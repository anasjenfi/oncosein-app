import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';

type Trial = {
  id: string;
  name: string;
  year: string;
  phase: string;
  indication: string;
  keyResult: string;
  ebm: string;
};

type Category = {
  id: string;
  title: string;
  titleEn: string;
  color: string;
  icon: string;
  trials: Trial[];
};

const buildCategories = (t: (k: string) => string): Category[] => {
  const mk = (catId: string, tr: [string, string, string, string][]): Trial[] =>
    tr.map(([id, name, year, phase]) => ({
      id, name, year, phase,
      indication: t(`trials.${catId}.${id}.ind`),
      keyResult: t(`trials.${catId}.${id}.res`),
      ebm: t(`trials.${catId}.${id}.ebm`),
    }));
  return [
    {
      id: 'tnbc', title: t('trials.tnbc.title'), titleEn: t('trials.tnbc.title'),
      color: '#EF4444', icon: 'shield-checkmark-outline',
      trials: mk('tnbc', [
        ['keynote522', 'KEYNOTE-522', '2022', 'Phase III'],
        ['keynote355', 'KEYNOTE-355', '2021', 'Phase III'],
        ['impassion130', 'IMpassion130', '2019', 'Phase III'],
        ['createx', 'CREATE-X', '2017', 'Phase III'],
      ]),
    },
    {
      id: 'her2', title: t('trials.her2.title'), titleEn: t('trials.her2.title'),
      color: '#8B5CF6', icon: 'cellular-outline',
      trials: mk('her2', [
        ['cleopatra', 'CLEOPATRA', '2015', 'Phase III'],
        ['aphinity', 'APHINITY', '2017', 'Phase III'],
        ['hera', 'HERA', '2006', 'Phase III'],
        ['bcirg006', 'BCIRG-006', '2011', 'Phase III'],
        ['emilia', 'EMILIA (TDM4450g)', '2013', 'Phase III'],
        ['katherine', 'KATHERINE', '2019', 'Phase III'],
        ['destinybreast03', 'DESTINY-Breast03', '2022', 'Phase III'],
        ['destinybreast04', 'DESTINY-Breast04', '2022', 'Phase III'],
      ]),
    },
    {
      id: 'luminal', title: t('trials.luminal.title'), titleEn: t('trials.luminal.title'),
      color: '#16A34A', icon: 'leaf-outline',
      trials: mk('luminal', [
        ['paloma2', 'PALOMA-2', '2016', 'Phase III'],
        ['paloma3', 'PALOMA-3', '2016', 'Phase III'],
        ['monarch2', 'MONARCH-2', '2017', 'Phase III'],
        ['monarch3', 'MONARCH-3', '2017', 'Phase III'],
        ['monarche', 'monarchE', '2023', 'Phase III'],
        ['monaleesa2', 'MONALEESA-2', '2016', 'Phase III'],
        ['monaleesa7', 'MONALEESA-7', '2019', 'Phase III'],
        ['monaleesa3', 'MONALEESA-3', '2018', 'Phase III'],
      ]),
    },
    {
      id: 'brca', title: t('trials.brca.title'), titleEn: t('trials.brca.title'),
      color: '#F59E0B', icon: 'dna-outline',
      trials: mk('brca', [
        ['olympia', 'OLYMPIA', '2021', 'Phase III'],
        ['olympiad', 'OlympiAD', '2017', 'Phase III'],
        ['embraca', 'EMBRACA', '2018', 'Phase III'],
        ['bylieve', 'BYLieve', '2020', 'Phase II'],
      ]),
    },
  ];
};

function TrialCard({ trial, color }: { trial: Trial; color: string }) {
  const colors = useColors();
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  return (
    <TouchableOpacity
      style={[styles.trialCard, { borderColor: color + '25', borderLeftColor: color, backgroundColor: colors.card }]}
      onPress={() => setOpen(o => !o)}
      activeOpacity={0.82}
    >
      <View style={styles.trialHeader}>
        <View style={styles.trialTitleRow}>
          <Text style={[styles.trialName, { color, fontFamily: 'Inter-Bold' }]}>{trial.name}</Text>
          <View style={[styles.trialBadge, { backgroundColor: color + '15' }]}>
            <Text style={[styles.trialBadgeText, { color, fontFamily: 'Inter-SemiBold' }]}>{trial.phase} · {trial.year}</Text>
          </View>
        </View>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={14} color={colors.mutedForeground} />
      </View>
      <Text style={[styles.trialInd, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{trial.indication}</Text>
      {open && (
        <>
          <View style={[styles.trialResultBox, { backgroundColor: color + '08' }]}>
            <Text style={[styles.trialResultLabel, { color, fontFamily: 'Inter-SemiBold' }]}>{t('toolScreens.keyResults')}</Text>
            <Text style={[styles.trialResultText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{trial.keyResult}</Text>
          </View>
          <View style={styles.trialEbmRow}>
            <Ionicons name="checkmark-circle-outline" size={12} color={color} style={{ marginRight: 5, marginTop: 1 }} />
            <Text style={[styles.trialEbmText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{trial.ebm}</Text>
          </View>
        </>
      )}
    </TouchableOpacity>
  );
}

function CategorySection({ cat, lang }: { cat: Category; lang: string }) {
  const colors = useColors();
  const [open, setOpen] = useState(true);
  const title = lang === 'en' ? cat.titleEn : cat.title;
  return (
    <View style={styles.catSection}>
      <TouchableOpacity
        style={[styles.catHeader, { backgroundColor: cat.color + '12', borderColor: cat.color + '30' }]}
        onPress={() => setOpen(o => !o)}
        activeOpacity={0.8}
      >
        <View style={[styles.catIconWrap, { backgroundColor: cat.color + '20' }]}>
          <Ionicons name={cat.icon as any} size={16} color={cat.color} />
        </View>
        <Text style={[styles.catTitle, { color: cat.color, fontFamily: 'Inter-Bold' }]}>{title}</Text>
        <View style={[styles.catCount, { backgroundColor: cat.color + '20' }]}>
          <Text style={[styles.catCountText, { color: cat.color, fontFamily: 'Inter-SemiBold' }]}>{cat.trials.length}</Text>
        </View>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={14} color={cat.color} style={{ marginLeft: 8 }} />
      </TouchableOpacity>
      {open && (
        <View style={styles.catTrials}>
          {cat.trials.map(trial => (
            <TrialCard key={trial.id} trial={trial} color={cat.color} />
          ))}
        </View>
      )}
    </View>
  );
}

export default function TrialsScreen() {
  const colors = useColors();
  const router = useRouter();
  const { language, t } = useLanguage();
  const CATEGORIES = buildCategories(t);

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()} activeOpacity={0.7}>
          <Ionicons name="arrow-back" size={20} color={colors.text} />
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={[styles.headerTitle, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
            {t('trials.headerTitle')}
          </Text>
          <Text style={[styles.headerSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {t('trials.headerSub')}
          </Text>
        </View>
        <View style={[styles.headerBadge, { backgroundColor: '#2563EB18' }]}>
          <Ionicons name="flask-outline" size={16} color="#2563EB" />
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.tapHint, { backgroundColor: colors.primary + '10', borderColor: colors.primary + '30' }]}>
          <Ionicons name="information-circle-outline" size={13} color={colors.primary} style={{ marginRight: 6 }} />
          <Text style={[styles.tapHintText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {t('trials.tapHint')}
          </Text>
        </View>

        {CATEGORIES.map(cat => (
          <CategorySection key={cat.id} cat={cat} lang={language} />
        ))}

        <View style={[styles.disclaimer, { backgroundColor: colors.warning + '12', borderColor: colors.warning + '40' }]}>
          <Ionicons name="warning-outline" size={13} color={colors.warning} style={{ marginRight: 8, marginTop: 1 }} />
          <Text style={[styles.disclaimerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {t('trials.disclaimer')}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, paddingTop: 52, borderBottomWidth: 1 },
  backBtn: { marginRight: 12, padding: 4 },
  headerTitle: { fontSize: 17 },
  headerSub: { fontSize: 11, marginTop: 1 },
  headerBadge: { width: 34, height: 34, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginLeft: 8 },
  scroll: { padding: 16, paddingBottom: 40 },
  tapHint: { flexDirection: 'row', alignItems: 'center', padding: 10, borderRadius: 10, borderWidth: 1, marginBottom: 16 },
  tapHintText: { flex: 1, fontSize: 11, lineHeight: 16 },
  catSection: { marginBottom: 16 },
  catHeader: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 12, borderWidth: 1, marginBottom: 8 },
  catIconWrap: { width: 30, height: 30, borderRadius: 9, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  catTitle: { flex: 1, fontSize: 13 },
  catCount: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 },
  catCountText: { fontSize: 11 },
  catTrials: { gap: 8 },
  trialCard: { borderRadius: 12, borderWidth: 1, borderLeftWidth: 3, padding: 12, marginBottom: 2 },
  trialHeader: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 4 },
  trialTitleRow: { flex: 1, flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 6 },
  trialName: { fontSize: 14 },
  trialBadge: { paddingHorizontal: 7, paddingVertical: 2, borderRadius: 8 },
  trialBadgeText: { fontSize: 10 },
  trialInd: { fontSize: 12, lineHeight: 18, marginBottom: 4 },
  trialResultBox: { borderRadius: 8, padding: 10, marginTop: 8, marginBottom: 6 },
  trialResultLabel: { fontSize: 11, marginBottom: 4 },
  trialResultText: { fontSize: 12, lineHeight: 18 },
  trialEbmRow: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 2 },
  trialEbmText: { flex: 1, fontSize: 11, lineHeight: 16 },
  disclaimer: { flexDirection: 'row', alignItems: 'flex-start', padding: 12, borderRadius: 12, borderWidth: 1, marginTop: 4 },
  disclaimerText: { flex: 1, fontSize: 11, lineHeight: 16 },
});
