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

const SECTIONS = [
  {
    id: 'birads',
    title: 'Classification BI-RADS (ACR 2014)',
    icon: 'image-outline',
    color: '#3B82F6',
    rows: [
      { key: 'ACR 0', val: 'Évaluation incomplète', risk: '—', action: 'Imagerie complémentaire' },
      { key: 'ACR 1', val: 'Normal', risk: '0%', action: 'Surveillance annuelle' },
      { key: 'ACR 2', val: 'Bénin', risk: '0%', action: 'Surveillance annuelle' },
      { key: 'ACR 3', val: 'Probablement bénin', risk: '<2%', action: 'Contrôle à 4-6 mois' },
      { key: 'ACR 4A', val: 'Suspect faible', risk: '2-10%', action: 'Biopsie recommandée' },
      { key: 'ACR 4B', val: 'Suspect intermédiaire', risk: '10-50%', action: 'Biopsie recommandée' },
      { key: 'ACR 4C', val: 'Suspect fort', risk: '>50%', action: 'Biopsie urgente' },
      { key: 'ACR 5', val: 'Malin probable', risk: '≥95%', action: 'Biopsie en urgence' },
      { key: 'ACR 6', val: 'Malignité prouvée', risk: '100%', action: 'Bilan d\'extension' },
    ],
  },
  {
    id: 'tnm',
    title: 'Classification TNM (AJCC 2018)',
    icon: 'layers-outline',
    color: '#1A7B6E',
    rows: [
      { key: 'T1', val: 'Tumeur ≤ 2 cm', risk: '', action: '' },
      { key: '  T1a', val: 'Tumeur ≤ 0,5 cm', risk: '', action: '' },
      { key: '  T1b', val: 'Tumeur 0,5-1 cm', risk: '', action: '' },
      { key: '  T1c', val: 'Tumeur 1-2 cm', risk: '', action: '' },
      { key: 'T2', val: 'Tumeur 2-5 cm', risk: '', action: '' },
      { key: 'T3', val: 'Tumeur > 5 cm', risk: '', action: '' },
      { key: 'T4', val: 'Extension paroi/peau', risk: '', action: '' },
      { key: '  T4d', val: 'Cancer inflammatoire', risk: '', action: '' },
      { key: 'N0', val: 'Pas de ganglion', risk: '', action: '' },
      { key: 'N1', val: '1-3 ganglions axillaires', risk: '', action: '' },
      { key: 'N2', val: '4-9 ganglions / mammaire interne', risk: '', action: '' },
      { key: 'N3', val: '≥10 ganglions / sus-claviculaire', risk: '', action: '' },
      { key: 'M0', val: 'Pas de métastase', risk: '', action: '' },
      { key: 'M1', val: 'Métastase à distance', risk: '', action: '' },
    ],
  },
  {
    id: 'ajcc_stages',
    title: 'Stades AJCC 8e — T+N+M → Stade',
    icon: 'trending-up-outline',
    color: '#1A7B6E',
    rows: [
      { key: 'Stade IA', val: 'T1 · N0 · M0', risk: '~99 %', action: 'Chirurgie ± RT ± chimio selon biologie' },
      { key: 'Stade IIA', val: 'T1N1 ou T2N0 · M0', risk: '~81 %', action: 'Chimio ± RT · conservation possible' },
      { key: 'Stade IIB', val: 'T2N1 ou T3N0 · M0', risk: '~72 %', action: 'NAC si TNBC/HER2+ · PMRT si N+' },
      { key: 'Stade IIIA', val: 'T3·N1, T1–T3·N2 · M0', risk: '~57 %', action: 'NAC recommandée · PMRT Grade A' },
      { key: 'Stade IIIB', val: 'T4 N0-2 · M0', risk: '~46 %', action: 'NAC obligatoire · PMRT · CBS inflammatoire' },
      { key: 'Stade IIIC', val: 'Tout T · N3 · M0', risk: '~40 %', action: 'NAC · PMRT · RCP multi-disciplinaire' },
      { key: 'Stade IV', val: 'Tout T · Tout N · M1', risk: '~28 %', action: 'Traitement systémique · Soins palliatifs' },
    ],
  },
  {
    id: 'grade',
    title: 'Grade SBR (Scarff-Bloom-Richardson)',
    icon: 'stats-chart-outline',
    color: '#8B5CF6',
    rows: [
      { key: 'Grade I', val: 'Bien différencié', risk: 'Bas', action: 'Score 3-5 pts' },
      { key: 'Grade II', val: 'Modérément différencié', risk: 'Intermédiaire', action: 'Score 6-7 pts' },
      { key: 'Grade III', val: 'Peu différencié', risk: 'Haut', action: 'Score 8-9 pts' },
    ],
  },
  {
    id: 'subtypes',
    title: 'Sous-types moléculaires',
    icon: 'pulse-outline',
    color: '#D64E7B',
    rows: [
      { key: 'Luminal A', val: 'RE+ et/ou RP+, HER2−, Ki67 bas (<14%)', risk: 'Favorable', action: 'Hormonothérapie ± chimio si FR' },
      { key: 'Luminal B HER2−', val: 'RE+ et/ou RP+, HER2−, Ki67 élevé (≥20%)', risk: 'Intermédiaire', action: 'Chimiothérapie + Hormonothérapie' },
      { key: 'Luminal B HER2+', val: 'RE+ et/ou RP+, HER2+', risk: 'Intermédiaire', action: 'Chimio + Anti-HER2 + Hormonothérapie' },
      { key: 'HER2 enrichi', val: 'RE−, RP−, HER2+', risk: 'Défavorable', action: 'Chimiothérapie + Anti-HER2' },
      { key: 'Triple négatif', val: 'RE−, RP−, HER2−', risk: 'Défavorable', action: 'Chimiothérapie ± Immunothérapie' },
    ],
  },
  {
    id: 'her2',
    title: 'Évaluation HER2 (IHC/FISH)',
    icon: 'flash-outline',
    color: '#F59E0B',
    rows: [
      { key: 'IHC 0', val: 'Négatif', risk: '', action: 'Pas de surexpression' },
      { key: 'IHC 1+', val: 'Négatif', risk: '', action: 'Pas de surexpression' },
      { key: 'IHC 2+', val: 'Équivoque', risk: '', action: 'FISH / CISH obligatoire' },
      { key: 'IHC 3+', val: 'Positif', risk: '', action: 'Surexpression confirmée' },
      { key: 'FISH ratio ≥ 2', val: 'Amplifié = HER2+', risk: '', action: 'Traitement anti-HER2 indiqué' },
      { key: 'FISH ratio < 2', val: 'Non amplifié = HER2−', risk: '', action: '' },
    ],
  },
  {
    id: 'protocols',
    title: 'Protocoles de chimiothérapie',
    icon: 'water-outline',
    color: '#EC4899',
    rows: [
      { key: 'AC-T', val: 'Doxorubicine + Cyclophosphamide × 4 → Paclitaxel × 12 (hebdo)', risk: '', action: 'Référence adjuvant/néoadjuvant' },
      { key: 'TC × 4-6', val: 'Docétaxel 75 mg/m² + Cyclophosphamide 600 mg/m²', risk: '', action: 'Alternative sans anthracyclines' },
      { key: 'TCH × 6', val: 'Docétaxel + Carboplatine + Trastuzumab', risk: '', action: 'HER2+ sans anthracyclines' },
      { key: 'KEYNOTE-522', val: 'Pembrolizumab + AC-T (néoadjuvant) → Pembro × 9 (adjuvant)', risk: '', action: 'Triple négatif à haut risque' },
      { key: 'CREATE-X', val: 'Capécitabine × 8 cycles post-chirurgie', risk: '', action: 'Résidu tumoral après néoadjuvant (TN)' },
      { key: 'OlympiA', val: 'Olaparib × 12 mois adjuvant', risk: '', action: 'BRCA muté haut risque' },
    ],
  },
];

const NCCN_SECTIONS = [
  {
    sub: 'Luminal A (RH+ / HER2− / Grade I–II / Ki67 bas)',
    color: '#16A34A',
    items: [
      'Chirurgie conservative préférentielle (tumorectomie + RT)',
      'Pas de chimiothérapie si N0 et bas risque génomique (RS < 26)',
      'Hormonothérapie 5–10 ans obligatoire : tamoxifène (préménopausée) ou IA (postménopausée)',
      'Extension HT 10 ans si N+ ou haut risque (ATLAS, MA.17R)',
      'CDK4/6 inhibiteur (abemaciclib) adjuvant si N2–N3 ou N1 + haut risque (monarchE)',
    ],
  },
  {
    sub: 'Luminal B HER2− (RH+ / HER2− / Ki67 élevé ou Grade III)',
    color: '#F59E0B',
    items: [
      'Chimiothérapie adjuvante recommandée (AC-T ou TC)',
      'Hormonothérapie 5–10 ans + CDK4/6i si N+ haut risque',
      'NAC si tumeur ≥ 2 cm ou N+ — évalue chimiosensibilité',
      'Si résidu post-NAC : capécitabine × 8 (CREATE-X)',
    ],
  },
  {
    sub: 'HER2+ (RH+ ou RH−)',
    color: '#8B5CF6',
    items: [
      'Chimiothérapie + trastuzumab + pertuzumab (TPHAC ou TCbHP)',
      'NAC systémique si stade II–III : pCR → trastuzumab + pertuzumab · non-pCR → T-DM1 × 14 cycles',
      'HER2+ N0 T1b : adjuvant TH × 1 an + HT si RH+',
      'T-DXd si rechute HER2+ après ≥ 1 ligne anti-HER2',
      'Surveillance LVEF trimestrielle obligatoire',
    ],
  },
  {
    sub: 'Triple Négatif (RE− / RP− / HER2−)',
    color: '#EF4444',
    items: [
      'NAC standard : pembrolizumab + AC-T (KEYNOTE-522) si stade II–III',
      'pCR → pembrolizumab × 9 cycles adjuvant',
      'Non-pCR → capécitabine (CREATE-X) ou olaparib si BRCA+ (OlympiA)',
      'Test BRCA tumoral systématique',
      'Olaparib adjuvant 12 mois si BRCA+ gBRCA muté haut risque',
    ],
  },
  {
    sub: 'Maladie Métastatique — Principes NCCN',
    color: '#6B7280',
    items: [
      'Biopsie de la métastase si accessible (discordance biologique ~20 %)',
      'RH+ HER2− : hormonothérapie + CDK4/6i en 1ère ligne',
      'HER2+ métastatique : THP → T-DXd → tucatinib/lapatinib si progression',
      'TNBC : chimiothérapie ± atézolizumab/pembrolizumab si PD-L1+',
      'BRCA muté : olaparib ou talazoparib en 2e ligne ou plus',
    ],
  },
];

const ESMO_SECTIONS = [
  {
    sub: 'ESMO 2019 — Recommandations Adjuvantes (Grade de preuve)',
    color: '#0369A1',
    items: [
      'Grade A : RT obligatoire après chirurgie conservatrice',
      'Grade A : PMRT si T3-T4, N2-N3 ou R1',
      'Grade A : Trastuzumab 12 mois adjuvant si HER2+',
      'Grade A : Hormonothérapie 5 ans minimum si RH+',
      'Grade B : Extension HT 10 ans si N+ ou haut risque (MA.17R)',
      'Grade A : NAC si stade localement avancé (T3-T4 ou N2-N3)',
      'Grade B : Score G8 avant traitement si âge ≥ 65 ans (SIOG)',
    ],
  },
  {
    sub: 'ESMO 2020 — Maladie Métastatique HER2+',
    color: '#7C3AED',
    items: [
      'Pertuzumab + Trastuzumab + Taxane : 1ère ligne standard (CLEOPATRA)',
      'T-DXd (Enhertu) : 2e ligne après trastuzumab — OS HR 0,64 (DESTINY-Breast03)',
      'Tucatinib + Trastuzumab + Capécitabine : si MC (HER2CLIMB)',
      'Lapatinib + Capécitabine : 3e ligne ou plus si accès limité',
      'T-DM1 : alternative 2e ligne (standard historique)',
    ],
  },
  {
    sub: 'ESMO 2021 — CDK4/6 Inhibiteurs Métastatiques',
    color: '#D64E7B',
    items: [
      'CDK4/6i + IA (letrozole/anastrozole) : 1ère ligne RH+ HER2− post-méno',
      'CDK4/6i + fulvestrant : 1ère ou 2e ligne post-IA',
      'Palbociclib (PALOMA-2), Ribociclib (MONALEESA-2/3/7), Abemaciclib (MONARCH-3)',
      'Bénéfice OS démontré pour ribociclib (Grade I) et abemaciclib',
      'Abemaciclib + fulvestrant : après progression sous CDK4/6i antérieur (MAIA)',
    ],
  },
  {
    sub: 'ESMO 2022 — Cardio-Oncologie (ESC/ESMO)',
    color: '#DC2626',
    items: [
      'Évaluation cardiaque baseline obligatoire avant tout traitement cardiotoxique',
      'LVEF < 50 % : arrêt temporaire trastuzumab/pertuzumab — Grade A',
      'Cardiotoxicité trastuzumab : généralement réversible (≠ anthracyclines)',
      'QTcF > 500 ms sous ribociclib : arrêt immédiat — Grade A',
      'Cardioprotection (IEC + bêtabloquant) si risque élevé HFA-ICOS',
    ],
  },
  {
    sub: 'ESMO 2023 — Nouvelles Recommandations',
    color: '#0D9488',
    items: [
      'T-DXd approuvé HER2-low (IHC 1+ ou 2+ FISH−) — DESTINY-Breast04',
      'Capivasertib + fulvestrant si PIK3CA/AKT/PTEN muté après CDK4/6i (CAPItello-291)',
      'Elacestrant si mutation ESR1 après CDK4/6i + IA (EMERALD)',
      'Abemaciclib adjuvant : monarchE — EFS bénéfice prolongé à 5 ans',
      'Pembrolizumab néoadjuvant+adjuvant TNBC stade II–III : standard ESMO Grade A',
    ],
  },
];

type SectionType = {
  id: string;
  title: string;
  icon: string;
  color: string;
  rows: { key: string; val: string; risk: string; action: string }[];
};

export default function ReferenceScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { t } = useLanguage();
  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const [expanded, setExpanded] = useState<string | null>('birads');
  const [guideOpen, setGuideOpen] = useState<'nccn' | 'esmo' | null>(null);

  const toggle = (id: string) => setExpanded((prev) => (prev === id ? null : id));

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
            <Text style={[styles.guideName, { color: '#16548E', fontFamily: 'Inter-Bold' }]}>NCCN 2024 — National Comprehensive Cancer Network</Text>
            <Text style={[styles.guideSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              Recommandations par sous-type · Adjuvant · Métastatique · Principes thérapeutiques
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
                NCCN Clinical Practice Guidelines in Oncology — Breast Cancer v4.2024. National Comprehensive Cancer Network, Inc. 2024.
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
            <Text style={[styles.guideName, { color: '#B45309', fontFamily: 'Inter-Bold' }]}>ESMO 2019-2023 — European Society for Medical Oncology</Text>
            <Text style={[styles.guideSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              Grades de preuve A–D · Adjuvant · HER2+ · CDK4/6i · Cardio-oncologie · 2023 updates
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
                Senkus E, et al. Ann Oncol 2019 · Cardoso F, et al. Ann Oncol 2020 · Gennari A, et al. Ann Oncol 2021 · Lyon AR, et al. Eur Heart J 2022 · Curigliano G, et al. Ann Oncol 2023
              </Text>
            </View>
          </View>
        )}

        {/* ── Existing sections ─── */}
        <View style={{ marginTop: 10 }}>
          {(SECTIONS as SectionType[]).map((sec) => {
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
            Sources
          </Text>
          <Text style={[styles.refText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {'•'} NCCN Guidelines Breast Cancer v4.2024{'\n'}
            {'•'} ESMO Early Breast Cancer Guidelines — Senkus E, et al. Ann Oncol 2019{'\n'}
            {'•'} ESMO Advanced Breast Cancer — Cardoso F, et al. Ann Oncol 2020{'\n'}
            {'•'} ESC/ESMO Cardio-Oncology — Lyon AR, et al. Eur Heart J 2022{'\n'}
            {'•'} Référentiel National Marocain — Cancer du Sein, ANAM/SMSM 2022{'\n'}
            {'•'} ONCOLOGIK — Sein v23/12/2024{'\n'}
            {'•'} AJCC Cancer Staging Manual, 8e édition, 2018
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
