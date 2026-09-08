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

const SECTIONS = [
  {
    id: 'birads',
    title: 'BI-RADS — Classification ACR',
    icon: 'scan-outline',
    items: [
      { label: 'BI-RADS 0', desc: 'Incomplet — besoin d\'imagerie complémentaire', color: '#F59E0B' },
      { label: 'BI-RADS 1', desc: 'Négatif — pas d\'anomalie', color: '#22C55E' },
      { label: 'BI-RADS 2', desc: 'Bénign — anomalie bénigne (kyste, fibroadénome)', color: '#22C55E' },
      { label: 'BI-RADS 3', desc: 'Probablement bénign — < 2% risque · suivi 6 mois', color: '#3B82F6' },
      { label: 'BI-RADS 4A', desc: 'Suspicion faible — 2-10% risque · biopsie', color: '#F59E0B' },
      { label: 'BI-RADS 4B', desc: 'Suspicion intermédiaire — 10-50% risque', color: '#F59E0B' },
      { label: 'BI-RADS 4C', desc: 'Suspicion modérée — 50-95% risque', color: '#EF4444' },
      { label: 'BI-RADS 5', desc: 'Suspicion élevée — ≥ 95% risque · maligne', color: '#EF4444' },
      { label: 'BI-RADS 6', desc: 'Biopsie maligne prouvée — connu maligne', color: '#7C3AED' },
    ],
  },
  {
    id: 'irm',
    title: 'IRM Mammaire — Interprétation',
    icon: 'magnet-outline',
    items: [
      { label: 'Type I (progressif)', desc: 'Kystique/bénign · rehaussement progressif', color: '#22C55E' },
      { label: 'Type II (plateau)', desc: 'Bénign probable · plateau après pic', color: '#3B82F6' },
      { label: 'Type III (washout)', desc: 'Suspicion maligne · washout rapide', color: '#EF4444' },
      { label: 'Morphologie — Ovale', desc: 'Bénign · contours lisses', color: '#22C55E' },
      { label: 'Morphologie — Irrégulière', desc: 'Suspicion · contours irréguliers', color: '#EF4444' },
      { label: 'Enhancement — Rim', desc: 'Masse circulaire · nécrose centrale', color: '#F59E0B' },
      { label: 'Enhancement — Segmentaire', desc: 'DCIS · distribution segmentaire', color: '#7C3AED' },
      { label: 'Enhancement — Dendritique', desc: 'Inflammatoire · distribution dendritique', color: '#3B82F6' },
    ],
  },
  {
    id: 'sentinel',
    title: 'Ganglion Sentinelle — Mapping',
    icon: 'locate-outline',
    items: [
      { label: 'Injection isotope', desc: 'Technetium-99m · 1-2 mCi · J-1 ou J0', color: '#1A7B6E' },
      { label: 'Injection bleu', desc: 'Bleu isosulfan · 1-4 mL · péri-tumoral', color: '#0EA5E9' },
      { label: 'Identification', desc: 'Détecteur gamma + visualisation bleu', color: '#1A7B6E' },
      { label: 'Nombre ≥ 1', desc: 'Biposie du 1er ganglion sentinel', color: '#F59E0B' },
      { label: 'Ratio ≥ 10:1', desc: 'Ganglion sentinelle vs fond', color: '#22C55E' },
      { label: 'CLND si > 2 SLN+', desc: 'Curage axillaire si ≥ 2 SLN+', color: '#EF4444' },
      { label: 'AMAROS si 1-2 SLN+', desc: 'Radiothérapie axillaire vs curage', color: '#7C3AED' },
      { label: 'Micrométastase', desc: 'ITC < 0,2 mm · pas de CLND', color: '#3B82F6' },
    ],
  },
  {
    id: 'tumor',
    title: 'Tumeur — Quadrants & Cartographie',
    icon: 'apps-outline',
    items: [
      { label: 'Q1 — Externe Supérieur', desc: 'Quadrant le plus fréquent (40-50%)', color: '#1A7B6E' },
      { label: 'Q2 — Interne Supérieur', desc: '15-20% · drainage parasternal', color: '#0EA5E9' },
      { label: 'Q3 — Externe Inférieur', desc: '10-15% · éloigné du mamelon', color: '#3B82F6' },
      { label: 'Q4 — Interne Inférieur', desc: '5-10% · proche de la ligne médiane', color: '#7C3AED' },
      { label: 'Région sous-mamelonnaire', desc: 'Sous-mamelonnaire · drainage central', color: '#F59E0B' },
      { label: 'Région axillaire', desc: 'Extension axillaire · N+ probable', color: '#EF4444' },
    ],
  },
] as const;

export default function ImagingGuideScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const [expanded, setExpanded] = useState<string | null>(null);
  const topPad = Platform.OS === 'web' ? 67 : insets.top;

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
              Guide d'Imagerie
            </Text>
            <Text style={[styles.headerSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              BI-RADS · IRM · Ganglion sentinelle · Quadrants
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
            BI-RADS est une classification subjective. L'interprétation dépend du radiologue et de l'équipement. Tout BI-RADS ≥ 4 doit être confirmé par biopsie.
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
