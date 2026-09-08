import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Stack, useRouter } from 'expo-router';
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

type Option<T extends string> = { value: T; label: string };

function RadioGroup<T extends string>({
  label,
  options,
  value,
  onChange,
  colors,
  accent,
}: {
  label: string;
  options: Option<T>[];
  value: T | null;
  onChange: (v: T) => void;
  colors: ReturnType<typeof useColors>;
  accent?: string;
}) {
  const a = accent ?? colors.primary;
  return (
    <View style={{ marginBottom: 18 }}>
      <Text style={[rg.label, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>
        {label}
      </Text>
      <View style={rg.row}>
        {options.map((o) => {
          const sel = value === o.value;
          return (
            <TouchableOpacity
              key={o.value}
              style={[
                rg.btn,
                { borderColor: sel ? a : colors.border, backgroundColor: sel ? a + '18' : colors.card },
              ]}
              onPress={() => { Haptics.selectionAsync(); onChange(o.value); }}
              activeOpacity={0.75}
            >
              <Text style={[rg.btnText, { color: sel ? a : colors.mutedForeground, fontFamily: sel ? 'Inter-SemiBold' : 'Inter-Regular' }]}>
                {o.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const rg = StyleSheet.create({
  label: { fontSize: 12, letterSpacing: 0.4, marginBottom: 8, textTransform: 'uppercase' },
  row: { flexDirection: 'row', flexWrap: 'wrap' },
  btn: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 10, borderWidth: 1.5, marginRight: 8, marginBottom: 8 },
  btnText: { fontSize: 13 },
});

const ACCENT = '#8B5CF6';

type Her2 = 'positive' | 'negative';
type PcrStatus = 'non_pcr' | 'pcr';
type NeoadjTras = 'yes' | 'no';
type PriorTdm1 = 'yes' | 'no';
type Lvef = 'adequate' | 'low';
type Timing = 'within12w' | 'beyond12w';

interface Result {
  eligible: boolean;
  title: string;
  subtitle: string;
  color: string;
  sections: { heading: string; items: string[] }[];
  evidence: string;
  warning?: string;
}

function compute(
  her2: Her2 | null,
  pcr: PcrStatus | null,
  tras: NeoadjTras | null,
  priorTdm1: PriorTdm1 | null,
  lvef: Lvef | null,
  timing: Timing | null,
): Result | null {
  if (!her2 || !pcr || !tras || !priorTdm1 || !lvef || !timing) return null;

  if (her2 === 'negative') {
    return {
      eligible: false,
      title: 'Non éligible — HER2 négatif',
      subtitle: 'T-DM1 (trastuzumab emtansine) est réservé aux tumeurs HER2+',
      color: '#6B7280',
      sections: [
        {
          heading: 'Alternative selon le sous-type',
          items: [
            'Triple Négatif non-pCR → Capécitabine adjuvante (CREATE-X)',
            'RH+/HER2− gBRCA+ non-pCR → Olaparib (OlympiA)',
            'RH+/HER2− → CDK4/6 inhibiteur adjuvant si haut risque (monarchE)',
          ],
        },
      ],
      evidence: 'KATHERINE (von Minckwitz, NEJM 2019) — HER2+ uniquement',
    };
  }

  if (pcr === 'pcr') {
    return {
      eligible: false,
      title: 'Non éligible — pCR atteinte',
      subtitle: 'KATHERINE concerne la maladie résiduelle invasive après néoadjuvant',
      color: '#22C55E',
      sections: [
        {
          heading: 'Conduite pour HER2+ en pCR',
          items: [
            'Trastuzumab adjuvant pour compléter 1 an total (± pertuzumab si haut risque)',
            'APHINITY : ajout pertuzumab adjuvant si pN+ ou RH− → iDFS HR 0.72',
            'RH+ : hormonothérapie adjuvante standard',
            'Nératinib adjuvant étendu (ExteNET) : HER2+ RH+ HR− après 1 an trastuzumab',
          ],
        },
      ],
      evidence: 'KATHERINE (von Minckwitz, NEJM 2019) + APHINITY (Piccart, NEJM 2017)',
    };
  }

  if (tras === 'no') {
    return {
      eligible: false,
      title: 'Non éligible — pas de trastuzumab en néoadjuvant',
      subtitle: 'KATHERINE requiert un traitement néoadjuvant incluant le trastuzumab',
      color: '#F59E0B',
      sections: [
        {
          heading: 'Conduite alternative',
          items: [
            'Initier trastuzumab adjuvant pour compléter 1 an',
            'HER2+ haut risque pN+ : envisager pertuzumab (APHINITY)',
            'RH+ : hormonothérapie adjuvante',
          ],
        },
      ],
      evidence: 'KATHERINE (von Minckwitz, NEJM 2019)',
    };
  }

  if (priorTdm1 === 'yes') {
    return {
      eligible: false,
      title: 'Non éligible — T-DM1 déjà reçu en néoadjuvant',
      subtitle: 'KATHERINE a exclu les patients ayant reçu T-DM1 dans le schéma néoadjuvant',
      color: '#EF4444',
      sections: [
        {
          heading: 'Alternatives à discuter en RCP',
          items: [
            'Trastuzumab adjuvant pour compléter la durée totale si non atteinte',
            'Essai clinique (TDM1 + tucatinib, lapatinib, etc.)',
            'RH+ : hormonothérapie ± CDK4/6 inhibiteur',
          ],
        },
      ],
      evidence: 'KATHERINE (von Minckwitz, NEJM 2019) — critère d\'exclusion',
    };
  }

  if (lvef === 'low') {
    return {
      eligible: false,
      title: 'Contre-indication — FEVG insuffisante',
      subtitle: 'FEVG < 45 % ou dysfonction cardiaque symptomatique contre-indique T-DM1',
      color: '#EF4444',
      sections: [
        {
          heading: 'Prise en charge cardiologique',
          items: [
            'Évaluation cardiologique urgente — optimiser traitement insuffisance cardiaque',
            'Réévaluer FEVG après 4–8 semaines de traitement optimal',
            'Si FEVG ≥ 50 % après récupération : réévaluer l\'éligibilité T-DM1',
            'Trastuzumab IV seul si FEVG 45–49 % avec surveillance rapprochée',
          ],
        },
      ],
      evidence: 'KATHERINE (von Minckwitz, NEJM 2019) — critère d\'exclusion FEVG < 45 %',
      warning: 'Contre-indication cardiologique — avis cardio-oncologie recommandé',
    };
  }

  if (timing === 'beyond12w') {
    return {
      eligible: true,
      title: 'Éligible T-DM1 — Initiation retardée',
      subtitle: 'KATHERINE : démarrage idéalement ≤ 12 semaines post-chirurgie. Délai dépassé — bénéfice probable maintenu mais données limitées.',
      color: '#F59E0B',
      sections: [
        {
          heading: 'Protocole T-DM1 — KATHERINE',
          items: [
            'T-DM1 (trastuzumab emtansine) 3,6 mg/kg IV toutes les 3 semaines',
            '14 cycles au total (≈ 42 semaines)',
            'Initiation dès que possible — discuter le rapport bénéfice/risque du délai en RCP',
            'Réduction dose : Palier 1 → 3,0 mg/kg · Palier 2 → 2,4 mg/kg · Arrêt si nouveau palier requis',
          ],
        },
        {
          heading: 'Surveillance sous T-DM1',
          items: [
            'Thrombocytopénie : NFS avant chaque cycle — dose hold si plaquettes < 75 000/μL',
            'Hépatotoxicité : ASAT/ALAT avant chaque cycle — réduire si grade ≥ 2',
            'Neuropathie : évaluation clinique chaque cycle',
            'FEVG : échocardiographie à M3, M6, M12 et fin de traitement',
            'Pneumopathie interstitielle : TDM thorax si dyspnée inexpliquée',
          ],
        },
        {
          heading: 'Efficacité KATHERINE',
          items: [
            'iDFS HR 0,50 (95 % IC 0,39–0,64) vs trastuzumab adjuvant',
            'iDFS à 3 ans : 88,3 % T-DM1 vs 77,0 % trastuzumab (Δ 11,3 %)',
            'Survie globale à 7 ans : HR 0,66 (analyse finale, ESMO 2023)',
            'Bénéfice maintenu quel que soit le statut RH, pN ou pertuzumab',
          ],
        },
      ],
      evidence: 'KATHERINE — von Minckwitz et al., NEJM 2019 · mise à jour ESMO 2023',
    };
  }

  return {
    eligible: true,
    title: 'Éligible T-DM1 adjuvant (KATHERINE)',
    subtitle: 'Maladie résiduelle invasive HER2+ après chimiothérapie néoadjuvante à base de trastuzumab',
    color: ACCENT,
    sections: [
      {
        heading: 'Protocole T-DM1 — KATHERINE',
        items: [
          'T-DM1 (trastuzumab emtansine) 3,6 mg/kg IV toutes les 3 semaines',
          '14 cycles au total (≈ 42 semaines)',
          'Démarrer dans les 12 semaines suivant la chirurgie',
          'Réduction dose : Palier 1 → 3,0 mg/kg · Palier 2 → 2,4 mg/kg · Arrêt si 3ème palier requis',
          'Pas de préparation BSA — dosage en mg/kg (poids réel si ≤ 100 kg)',
        ],
      },
      {
        heading: 'Surveillance sous T-DM1',
        items: [
          'Thrombocytopénie (toxicité la plus spécifique) : NFS avant chaque cycle',
          '  · Interruption si Plaquettes < 75 000/μL (grade ≥ 3)',
          '  · Reprise à dose réduite après récupération ≥ grade 1',
          'Hépatotoxicité : ASAT/ALAT avant chaque cycle',
          '  · Palier −1 si grade 2 ; interruption si grade ≥ 3',
          'Neuropathie périphérique : évaluation clinique à chaque cycle',
          'FEVG : ETT à M3, M6, M12 (fin du traitement)',
          'Pneumopathie interstitielle : TDM si dyspnée inexpliquée → arrêt si confirmé',
        ],
      },
      {
        heading: 'Efficacité KATHERINE',
        items: [
          'iDFS HR 0,50 (95 % IC 0,39–0,64, p < 0,001)',
          'iDFS à 3 ans : 88,3 % T-DM1 vs 77,0 % trastuzumab seul (Δ +11,3 %)',
          'Survie globale à 7 ans : HR 0,66 — bénéfice OS confirmé (ESMO 2023)',
          'Bénéfice homogène : RH+ et RH−, pN0 et pN+, ±pertuzumab en néoadjuvant',
        ],
      },
      {
        heading: 'Combinaisons et associations',
        items: [
          'RH+ : hormonothérapie adjuvante après complétion T-DM1 (séquentielle)',
          'Pertuzumab : ne pas associer T-DM1 + pertuzumab (KAITLIN — absence de bénéfice)',
          'Radiothérapie : peut être administrée en concurrence avec T-DM1 (données limitées)',
          'gBRCA+ : tester si non fait — olaparib adjuvant après T-DM1 possible (OlympiA)',
        ],
      },
    ],
    evidence: 'KATHERINE — von Minckwitz et al., NEJM 2019 · mise à jour 7 ans ESMO 2023',
  };
}

export default function Tdm1Calculator() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [her2, setHer2] = useState<Her2 | null>(null);
  const [pcr, setPcr] = useState<PcrStatus | null>(null);
  const [tras, setTras] = useState<NeoadjTras | null>(null);
  const [priorTdm1, setPriorTdm1] = useState<PriorTdm1 | null>(null);
  const [lvef, setLvef] = useState<Lvef | null>(null);
  const [timing, setTiming] = useState<Timing | null>(null);

  const result = compute(her2, pcr, tras, priorTdm1, lvef, timing);

  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const bottomPad = Platform.OS === 'web' ? 100 : insets.bottom + 20;

  const showPcr = her2 === 'positive';
  const showTras = showPcr && pcr === 'non_pcr';
  const showPriorTdm1 = showTras && tras === 'yes';
  const showLvef = showPriorTdm1 && priorTdm1 === 'no';
  const showTiming = showLvef && lvef === 'adequate';

  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: t('nav.tdm1'),
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: ACCENT,
          headerTitleStyle: { fontFamily: 'Inter-SemiBold', color: colors.text },
          headerShadowVisible: false,
        }}
      />

      <ScrollView
        contentContainerStyle={[s.scroll, { paddingTop: Platform.OS === 'web' ? topPad + 16 : 16, paddingBottom: bottomPad }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[s.heroCard, { backgroundColor: ACCENT + '10', borderColor: ACCENT + '30' }]}>
          <View style={[s.heroIconWrap, { backgroundColor: ACCENT }]}>
            <Ionicons name="radio-button-on-outline" size={22} color="#FFFFFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[s.heroTitle, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>
              T-DM1 Adjuvant — KATHERINE
            </Text>
            <Text style={[s.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              HER2+ · Maladie résiduelle après néoadjuvant · von Minckwitz, NEJM 2019
            </Text>
          </View>
        </View>

        <View style={[s.formCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[s.formTitle, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
            {t('toolScreens.tdm1Criteria')}
          </Text>

          <RadioGroup
            label={t('toolScreens.tdm1HER2')}
            options={[
              { value: 'positive' as Her2, label: 'HER2+ (IHC 3+ ou FISH+)' },
              { value: 'negative' as Her2, label: 'HER2−' },
            ]}
            value={her2}
            onChange={setHer2}
            colors={colors}
            accent={ACCENT}
          />

          {showPcr && (
            <RadioGroup
              label={t('toolScreens.tdm1PathResponse')}
              options={[
                { value: 'non_pcr' as PcrStatus, label: 'Non-pCR (maladie résiduelle invasive)' },
                { value: 'pcr' as PcrStatus, label: 'pCR (absence de maladie résiduelle)' },
              ]}
              value={pcr}
              onChange={setPcr}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showTras && (
            <RadioGroup
              label={t('toolScreens.tdm1Trastuzumab')}
              options={[
                { value: 'yes' as NeoadjTras, label: 'Oui (±pertuzumab)' },
                { value: 'no' as NeoadjTras, label: t('common.no') },
              ]}
              value={tras}
              onChange={setTras}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showPriorTdm1 && (
            <RadioGroup
              label={t('toolScreens.tdm1PriorLabel')}
              options={[
                { value: 'no' as PriorTdm1, label: t('toolScreens.tdm1PriorNo') },
                { value: 'yes' as PriorTdm1, label: t('toolScreens.tdm1PriorYes') },
              ]}
              value={priorTdm1}
              onChange={setPriorTdm1}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showLvef && (
            <RadioGroup
              label={t('toolScreens.tdm1LVEF')}
              options={[
                { value: 'adequate' as Lvef, label: 'FEVG ≥ 50 % — normale' },
                { value: 'low' as Lvef, label: 'FEVG < 50 % ou dysfonction sympt.' },
              ]}
              value={lvef}
              onChange={setLvef}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showTiming && (
            <RadioGroup
              label={t('toolScreens.tdm1Timing')}
              options={[
                { value: 'within12w' as Timing, label: '≤ 12 semaines' },
                { value: 'beyond12w' as Timing, label: '> 12 semaines' },
              ]}
              value={timing}
              onChange={setTiming}
              colors={colors}
              accent={ACCENT}
            />
          )}
        </View>

        {result && (
          <View style={[s.resultCard, { backgroundColor: result.color + '10', borderColor: result.color + '40' }]}>
            <View style={[s.resultHeader, { borderBottomColor: result.color + '25' }]}>
              <View style={[s.resultIconWrap, { backgroundColor: result.color }]}>
                <Ionicons
                  name={result.eligible ? 'checkmark-circle-outline' : 'close-circle-outline'}
                  size={18}
                  color="#FFFFFF"
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[s.resultTitle, { color: result.color, fontFamily: 'Inter-Bold' }]}>
                  {result.title}
                </Text>
                <Text style={[s.resultSubtitle, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                  {result.subtitle}
                </Text>
              </View>
            </View>

            {result.warning && (
              <View style={[s.warningBanner, { backgroundColor: '#EF444415', borderColor: '#EF444435' }]}>
                <Ionicons name="warning-outline" size={14} color="#EF4444" style={{ marginRight: 8 }} />
                <Text style={[s.warningText, { color: '#EF4444', fontFamily: 'Inter-SemiBold' }]}>
                  {result.warning}
                </Text>
              </View>
            )}

            {result.sections.map((sec, si) => (
              <View key={si} style={s.sectionBlock}>
                <Text style={[s.sectionHeading, { color: result.color, fontFamily: 'Inter-SemiBold' }]}>
                  {sec.heading}
                </Text>
                {sec.items.map((item, ii) => (
                  <View key={ii} style={s.itemRow}>
                    {!item.startsWith('  ·') && !item.startsWith('  ') && (
                      <View style={[s.bullet, { backgroundColor: result.color }]} />
                    )}
                    <Text style={[
                      s.itemText,
                      { color: colors.text, fontFamily: 'Inter-Regular' },
                      (item.startsWith('  ·') || item.startsWith('  ')) && { color: colors.mutedForeground, paddingLeft: 16, fontSize: 12 },
                    ]}>
                      {item.startsWith('  ·') ? item.replace('  ·', '·') : item.startsWith('  ') ? item.trim() : item}
                    </Text>
                  </View>
                ))}
              </View>
            ))}

            <View style={[s.evidenceRow, { borderTopColor: result.color + '25' }]}>
              <Ionicons name="book-outline" size={11} color={colors.mutedForeground} style={{ marginRight: 6, marginTop: 1 }} />
              <Text style={[s.evidenceText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                {result.evidence}
              </Text>
            </View>
          </View>
        )}

        <View style={[s.disclaimerBox, { backgroundColor: colors.muted }]}>
          <Ionicons name="information-circle-outline" size={12} color={colors.mutedForeground} style={{ marginRight: 7, marginTop: 1 }} />
          <Text style={[s.disclaimerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            Outil d'aide à la décision — toute décision doit être validée en RCP. Vérifier les contre-indications complètes dans le RCP du médicament.
          </Text>
        </View>

        <TouchableOpacity
          style={[s.backBtn, { borderColor: ACCENT, backgroundColor: ACCENT + '12' }]}
          onPress={() => router.back()}
          activeOpacity={0.8}
        >
          <Ionicons name="arrow-back-outline" size={16} color={ACCENT} style={{ marginRight: 8 }} />
          <Text style={[s.backBtnText, { color: ACCENT, fontFamily: 'Inter-SemiBold' }]}>
            {t('toolScreens.tdm1BackBtn')}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 },
  scroll: { padding: 16 },
  heroCard: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 16 },
  heroIconWrap: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  heroTitle: { fontSize: 16 },
  heroSub: { fontSize: 12, marginTop: 3, lineHeight: 17 },
  formCard: { borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 16 },
  formTitle: { fontSize: 17, marginBottom: 18 },
  resultCard: { borderRadius: 16, borderWidth: 1.5, overflow: 'hidden', marginBottom: 16 },
  resultHeader: { flexDirection: 'row', alignItems: 'flex-start', padding: 16, borderBottomWidth: 1 },
  resultIconWrap: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: 12, marginTop: 2 },
  resultTitle: { fontSize: 15 },
  resultSubtitle: { fontSize: 12, marginTop: 3, lineHeight: 17 },
  warningBanner: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 16, marginTop: 12, padding: 10, borderRadius: 10, borderWidth: 1 },
  warningText: { fontSize: 12, flex: 1, lineHeight: 17 },
  sectionBlock: { paddingHorizontal: 16, paddingTop: 14 },
  sectionHeading: { fontSize: 11, letterSpacing: 0.5, textTransform: 'uppercase', marginBottom: 8 },
  itemRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 7 },
  bullet: { width: 5, height: 5, borderRadius: 2.5, marginTop: 7, marginRight: 10, flexShrink: 0 },
  itemText: { flex: 1, fontSize: 13, lineHeight: 19 },
  evidenceRow: { flexDirection: 'row', alignItems: 'flex-start', margin: 16, paddingTop: 12, borderTopWidth: 1 },
  evidenceText: { flex: 1, fontSize: 10, lineHeight: 15 },
  disclaimerBox: { flexDirection: 'row', alignItems: 'flex-start', padding: 12, borderRadius: 12, marginBottom: 16 },
  disclaimerText: { flex: 1, fontSize: 11, lineHeight: 16 },
  backBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 14, borderWidth: 1.5 },
  backBtnText: { fontSize: 15 },
});
