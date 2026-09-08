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

const RED = '#EF4444';
const AMBER = '#F59E0B';
const TEAL = '#1A7B6E';

const EMERGENCIES = [
  {
    id: 'smc',
    title: 'Syndrome Médullaire Compressif (SMC)',
    icon: 'fitness-outline',
    color: RED,
    urgency: 'Urgence absolue',
    eval: [
      'Bilan clinique : force motrice des 4 membres, sensibilité (lésionnelle), sphinctériens (vessie/rectum)',
      'IRM rachis entier (cervical + dorsal + lombaire) avec injection — à faire dans les 24h',
      'TDM TAP si suspicion métastatique non documentée',
      'Calcium émie, NFS, créatinine, ionogramme',
    ],
    treatment: [
      'Dexaméthasone 10 mg IV/PO 4×/j — dose de charge puis 4 mg 4×/j',
      'Radiothérapie externe : 20 Gy/5 fr ou 30 Gy/10 fr (délai < 24h)',
      'Chirurgie de décompression si compression unique, stade précoce, ou antécédent de RT',
      'Biphosphonate/dénosumab si atteinte osseuse sous-jacente',
      'Antalgiques palier III (morphine PCA si nécessaire)',
    ],
    warning: 'Retard > 48h = risque de paraplégie irréversible',
    prognosis: 'Si ambulatoire présent = récupération motrice dans 80% après traitement',
  },
  {
    id: 'hypercalcemia',
    title: 'Hypercalcémie Maligne',
    icon: 'water-outline',
    color: AMBER,
    urgency: 'Urgence relative',
    eval: [
      'Calcium corrigé = Ca mesuré + 0,8 × (4 – albumine)',
      'Si Ca corrigé > 3,5 mmol/L = urgence absolue',
      'NFS, créatinine, ionogramme, phosphore, magnésium',
      'TDM TAP si bilan d\'extension incomplet',
    ],
    treatment: [
      'Hydratation IV : NaCl 0,9% 3-4 L/j — surveillance diurèse, poids, œdème',
      'Acide zolédronique 4 mg IV en 15 min (ou ibandronate 6 mg)',
      'Si Ca > 3,5 mmol/L : élévation franche → calcitonine 4-8 UI/kg SC/IM',
      'Dénosumab 120 mg SC (alternative si insuffisance rénale)',
      'Corticoïdes si lymphome/sarcélose (dexaméthasone 4-8 mg/j)',
    ],
    warning: 'Surveillance : diurèse > 2 L/j, ionogramme q12h, éviter loop diurétiques en 1ère intention',
    prognosis: 'Calcium normalisé dans 2-4 jours avec zolédronique',
  },
  {
    id: 'pleural',
    title: 'Effusion Pleurale Maligne',
    icon: 'layers-outline',
    color: AMBER,
    urgency: 'Urgence relative',
    eval: [
      'Radiographie thorax + échographie pleurale',
      'Ponction pleurale à visée diagnostique : cytologie, biochimie (LDH, protéines)',
      'TDM thorax si épaississement pleural ou masse',
    ],
    treatment: [
      'Drainage thoracique (petit cathéter) si dyspnée significative',
      'Pleurodèse chimique si récidive après 2 drainages : talc 4-5 g (efficacité 80-90%)',
      'Alternatives : drain pleural à domicile (PleurX) ou cathéter à domicile',
      'Traitement systémique de la tumeur sous-jacente',
    ],
    warning: 'Contre-indication pleurodèse si expectoration de vie < 1 mois, trapped lung',
    prognosis: 'Pleurodèse talc : 90% de succès à 1 mois',
  },
  {
    id: 'thrombosis',
    title: 'Thrombose Veineuse / Trousseau',
    icon: 'pulse-outline',
    color: RED,
    urgency: 'Urgence absolue',
    eval: [
      'Score de Wells (TVP) ou Geneva (EP) — clinique + D-dimères',
      'Échographie veineuse si membre inférieur suspect',
      'TDM thoracique si suspicion d\'EP (embolie pulmonaire)',
      'NFS, bilan hémostase (INR, aPTT, fibrinogène)',
    ],
    treatment: [
      'Héparine de bas poids moléculaire (HBPM) : enoxaparine 1 mg/kg SC 2×/j',
      'Alternative : fondaparinux 7,5 mg SC/j (si HIT)',
      'Anticoagulation orale : apixaban 10 mg 2×/j 7j puis 5 mg 2×/j',
      'Alternative : rivaroxaban 15 mg 2×/j 21j puis 20 mg/j',
      'Filtre cave si CI anticoagulation (saignement actif)',
    ],
    warning: 'Surveillance : hémorragie, thrombopénie (HIT), intervalle QT si apixaban',
    prognosis: 'Risque récidive TVP 30% en 10 ans sans traitement prolongé',
  },
  {
    id: 'sepsis',
    title: 'Neutropénie Fébrile / Sepsis',
    icon: 'thermometer-outline',
    color: RED,
    urgency: 'Urgence absolue',
    eval: [
      'Température > 38,3°C une fois ou > 38,0°C à 2 reprises à 1h d\'intervalle',
      'NFS — neutrophiles < 500/μl ou < 1000/μl avec déclin prévu < 500',
      'Hémocultures × 2 (aérobies + anaérobies) — avant antibiotiques',
      'ECBU, PCR, cultures selon site (peau, cathéter)',
    ],
    treatment: [
      'Antibiothérapie empirique dans l\'heure : céfépime 2 g IV 3×/j ou piperacilline-tazobactam 4,5 g IV 4×/j',
      'Si choc septique : ajout vancomycine 1 g IV 2×/j',
      'G-CSF (filgrastim 300 μg SC/j) si neutropénie profonde prévue > 7 jours',
      'Cultures dirigées après 48h puis adaptation antibiothérapie',
    ],
    warning: 'Toute fièvre en chimiothérapie = neutropénie fébrile jusqu\'à preuve contraire',
    prognosis: 'Mortalité 5-10% si traitement précoce, 50% si retard > 24h',
  },
  {
    id: 'pericardial',
    title: 'Tamponnade Cardiaque',
    icon: 'heart-outline',
    color: RED,
    urgency: 'Urgence absolue',
    eval: [
      'Clinique : dyspnée, tachycardie, hypotension, pouls paradoxal > 10 mmHg',
      'Échographie cardiaque (urgence) : épanchement péricardique + signes de compression',
      'ECG : microvoltage, alternance électrique',
    ],
    treatment: [
      'Ponction péricardique évacuatrice (sous échographie) — à faire dans l\'heure',
      'Drainage cathéter péricardique (1-2 jours) si récidive',
      'Péricardectomie subxiphoïdienne si épanchement récidivant',
      'Traitement systémique de la maladie sous-jacente',
    ],
    warning: 'Toute dyspnée aiguë chez patiente cancéreuse = éliminer tamponnade',
    prognosis: 'Récupération hémodynamique immédiate après ponction dans 90%',
  },
] as const;

export default function OncologyEmergencyScreen() {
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
