import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Stack } from 'expo-router';
import React, { useMemo, useState } from 'react';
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

const RED = '#EF4444';
const AMBER = '#F59E0B';
const TEAL = '#1A7B6E';

// `urgency` stays a raw FR discriminant (DATA) — the badge label is localized below.
const buildEmergencies = (t: (key: string) => string) => [
  {
    id: 'smc',
    title: t('oncologyEmergency.smc.title'),
    icon: 'fitness-outline',
    color: RED,
    urgency: 'Urgence absolue',
    eval: [
      t('oncologyEmergency.smc.eval.e1'),
      t('oncologyEmergency.smc.eval.e2'),
      t('oncologyEmergency.smc.eval.e3'),
      t('oncologyEmergency.smc.eval.e4'),
    ],
    treatment: [
      t('oncologyEmergency.smc.treatment.t1'),
      t('oncologyEmergency.smc.treatment.t2'),
      t('oncologyEmergency.smc.treatment.t3'),
      t('oncologyEmergency.smc.treatment.t4'),
      t('oncologyEmergency.smc.treatment.t5'),
    ],
    warning: t('oncologyEmergency.smc.warning'),
    prognosis: t('oncologyEmergency.smc.prognosis'),
  },
  {
    id: 'hypercalcemia',
    title: t('oncologyEmergency.hypercalcemia.title'),
    icon: 'water-outline',
    color: AMBER,
    urgency: 'Urgence relative',
    eval: [
      t('oncologyEmergency.hypercalcemia.eval.e1'),
      t('oncologyEmergency.hypercalcemia.eval.e2'),
      t('oncologyEmergency.hypercalcemia.eval.e3'),
      t('oncologyEmergency.hypercalcemia.eval.e4'),
    ],
    treatment: [
      t('oncologyEmergency.hypercalcemia.treatment.t1'),
      t('oncologyEmergency.hypercalcemia.treatment.t2'),
      t('oncologyEmergency.hypercalcemia.treatment.t3'),
      t('oncologyEmergency.hypercalcemia.treatment.t4'),
      t('oncologyEmergency.hypercalcemia.treatment.t5'),
    ],
    warning: t('oncologyEmergency.hypercalcemia.warning'),
    prognosis: t('oncologyEmergency.hypercalcemia.prognosis'),
  },
  {
    id: 'pleural',
    title: t('oncologyEmergency.pleural.title'),
    icon: 'layers-outline',
    color: AMBER,
    urgency: 'Urgence relative',
    eval: [
      t('oncologyEmergency.pleural.eval.e1'),
      t('oncologyEmergency.pleural.eval.e2'),
      t('oncologyEmergency.pleural.eval.e3'),
    ],
    treatment: [
      t('oncologyEmergency.pleural.treatment.t1'),
      t('oncologyEmergency.pleural.treatment.t2'),
      t('oncologyEmergency.pleural.treatment.t3'),
      t('oncologyEmergency.pleural.treatment.t4'),
    ],
    warning: t('oncologyEmergency.pleural.warning'),
    prognosis: t('oncologyEmergency.pleural.prognosis'),
  },
  {
    id: 'thrombosis',
    title: t('oncologyEmergency.thrombosis.title'),
    icon: 'pulse-outline',
    color: RED,
    urgency: 'Urgence absolue',
    eval: [
      t('oncologyEmergency.thrombosis.eval.e1'),
      t('oncologyEmergency.thrombosis.eval.e2'),
      t('oncologyEmergency.thrombosis.eval.e3'),
      t('oncologyEmergency.thrombosis.eval.e4'),
    ],
    treatment: [
      t('oncologyEmergency.thrombosis.treatment.t1'),
      t('oncologyEmergency.thrombosis.treatment.t2'),
      t('oncologyEmergency.thrombosis.treatment.t3'),
      t('oncologyEmergency.thrombosis.treatment.t4'),
      t('oncologyEmergency.thrombosis.treatment.t5'),
    ],
    warning: t('oncologyEmergency.thrombosis.warning'),
    prognosis: t('oncologyEmergency.thrombosis.prognosis'),
  },
  {
    id: 'sepsis',
    title: t('oncologyEmergency.sepsis.title'),
    icon: 'thermometer-outline',
    color: RED,
    urgency: 'Urgence absolue',
    eval: [
      t('oncologyEmergency.sepsis.eval.e1'),
      t('oncologyEmergency.sepsis.eval.e2'),
      t('oncologyEmergency.sepsis.eval.e3'),
      t('oncologyEmergency.sepsis.eval.e4'),
    ],
    treatment: [
      t('oncologyEmergency.sepsis.treatment.t1'),
      t('oncologyEmergency.sepsis.treatment.t2'),
      t('oncologyEmergency.sepsis.treatment.t3'),
      t('oncologyEmergency.sepsis.treatment.t4'),
    ],
    warning: t('oncologyEmergency.sepsis.warning'),
    prognosis: t('oncologyEmergency.sepsis.prognosis'),
  },
  {
    id: 'pericardial',
    title: t('oncologyEmergency.pericardial.title'),
    icon: 'heart-outline',
    color: RED,
    urgency: 'Urgence absolue',
    eval: [
      t('oncologyEmergency.pericardial.eval.e1'),
      t('oncologyEmergency.pericardial.eval.e2'),
      t('oncologyEmergency.pericardial.eval.e3'),
    ],
    treatment: [
      t('oncologyEmergency.pericardial.treatment.t1'),
      t('oncologyEmergency.pericardial.treatment.t2'),
      t('oncologyEmergency.pericardial.treatment.t3'),
      t('oncologyEmergency.pericardial.treatment.t4'),
    ],
    warning: t('oncologyEmergency.pericardial.warning'),
    prognosis: t('oncologyEmergency.pericardial.prognosis'),
  },
];

export default function OncologyEmergencyScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const EMERGENCIES = useMemo(() => buildEmergencies(t), [t]);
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
        <View style={[styles.header, { backgroundColor: RED + '12', borderColor: RED + '30' }]}>
          <Ionicons name="medical-outline" size={28} color={RED} />
          <View style={{ marginLeft: 12, flex: 1 }}>
            <Text style={[styles.headerTitle, { color: RED, fontFamily: 'Inter-Bold' }]}>
              {t('toolScreens.emergencyTitle')}
            </Text>
            <Text style={[styles.headerSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('toolScreens.emergencySub')}
            </Text>
          </View>
        </View>

        {EMERGENCIES.map((em) => {
          const isOpen = expanded === em.id;
          return (
            <View key={em.id} style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => toggle(em.id)}
                style={styles.cardHeader}
              >
                <View style={[styles.iconWrap, { backgroundColor: em.color + '18' }]}>
                  <Ionicons name={em.icon as any} size={18} color={em.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.cardTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
                    {em.title}
                  </Text>
                  <Text style={[styles.urgencyBadge, { color: em.color, fontFamily: 'Inter-SemiBold' }]}>
                    {em.urgency === 'Urgence absolue' ? t('toolScreens.urgencyAbsolute') : t('toolScreens.urgencyRelative')}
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
                  {/* Évaluation */}
                  <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: TEAL, fontFamily: 'Inter-SemiBold' }]}>
                      <Ionicons name="search-outline" size={12} color={TEAL} />  {t('toolScreens.evaluation')}
                    </Text>
                    {em.eval.map((item, i) => (
                      <View key={i} style={styles.bulletRow}>
                        <View style={[styles.bullet, { backgroundColor: TEAL }]} />
                        <Text style={[styles.bulletText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>
                          {item}
                        </Text>
                      </View>
                    ))}
                  </View>

                  {/* Traitement */}
                  <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: RED, fontFamily: 'Inter-SemiBold' }]}>
                      <Ionicons name="medical-outline" size={12} color={RED} />  {t('toolScreens.treatment')}
                    </Text>
                    {em.treatment.map((item, i) => (
                      <View key={i} style={styles.bulletRow}>
                        <View style={[styles.bullet, { backgroundColor: RED }]} />
                        <Text style={[styles.bulletText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>
                          {item}
                        </Text>
                      </View>
                    ))}
                  </View>

                  {/* Warning */}
                  <View style={[styles.warningBox, { backgroundColor: AMBER + '12', borderColor: AMBER + '30' }]}>
                    <Ionicons name="warning-outline" size={14} color={AMBER} style={{ marginTop: 1, marginRight: 8 }} />
                    <Text style={[styles.warningText, { color: colors.text, fontFamily: 'Inter-Medium' }]}>
                      {em.warning}
                    </Text>
                  </View>

                  {/* Pronostic */}
                  <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>
                      <Ionicons name="trending-up-outline" size={12} color={colors.mutedForeground} />  {t('toolScreens.prognosis')}
                    </Text>
                    <Text style={[styles.progText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>
                      {em.prognosis}
                    </Text>
                  </View>
                </View>
              )}
            </View>
          );
        })}

        <View style={[styles.disclaimer, { backgroundColor: colors.warning + '12', borderColor: colors.warning + '40' }]}>
          <Ionicons name="alert-circle-outline" size={14} color={colors.warning} style={{ marginTop: 1, marginRight: 8 }} />
          <Text style={[styles.disclaimerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {t('toolScreens.emergencyDisclaimer')}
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
  urgencyBadge: { fontSize: 11, marginTop: 2 },
  cardBody: { paddingHorizontal: 14, paddingBottom: 14 },
  section: { marginBottom: 12 },
  sectionTitle: { fontSize: 12, marginBottom: 8, marginTop: 4 },
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 5 },
  bullet: { width: 4, height: 4, borderRadius: 2, marginTop: 6, marginRight: 8, flexShrink: 0 },
  bulletText: { flex: 1, fontSize: 12, lineHeight: 17 },
  warningBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 10,
  },
  warningText: { flex: 1, fontSize: 12, lineHeight: 17 },
  progText: { fontSize: 12, lineHeight: 17 },
  disclaimer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 6,
    marginBottom: 20,
  },
  disclaimerText: { flex: 1, fontSize: 11, lineHeight: 16 },
});
