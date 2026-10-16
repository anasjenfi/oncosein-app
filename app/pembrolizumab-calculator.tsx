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
  sublabel,
  options,
  value,
  onChange,
  colors,
  accent,
}: {
  label: string;
  sublabel?: string;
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
      {sublabel && (
        <Text style={[rg.sublabel, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          {sublabel}
        </Text>
      )}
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
  label: { fontSize: 12, letterSpacing: 0.4, marginBottom: 4, textTransform: 'uppercase' },
  sublabel: { fontSize: 11, marginBottom: 8, lineHeight: 16 },
  row: { flexDirection: 'row', flexWrap: 'wrap' },
  btn: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 10, borderWidth: 1.5, marginRight: 8, marginBottom: 8 },
  btnText: { fontSize: 13 },
});

const ACCENT = '#06B6D4';

type Her2 = 'negative' | 'positive';
type TripleNeg = 'yes' | 'no';
type Setting = 'neoadjuvant' | 'adjuvant_only';
type Stage = 'eligible' | 'small_node_neg' | 'ineligible';
type Ecog = 'zero_one' | 'two_plus';
type AutoImmune = 'none' | 'controlled' | 'active';
type PcrStatus = 'pcr' | 'non_pcr' | 'unknown';

interface Result {
  eligible: boolean;
  partial?: boolean;
  title: string;
  subtitle: string;
  color: string;
  sections: { heading: string; items: string[] }[];
  evidence: string;
  warning?: string;
}

function compute(
  her2: Her2 | null,
  tn: TripleNeg | null,
  setting: Setting | null,
  stage: Stage | null,
  ecog: Ecog | null,
  autoimmune: AutoImmune | null,
  pcr: PcrStatus | null,
  t: (key: string) => string,
): Result | null {
  if (!her2 || !tn) return null;

  if (her2 === 'positive' || tn === 'no') {
    return {
      eligible: false,
      title: t('pembroCalc.compute.nonEligibleSousType'),
      subtitle: t('pembroCalc.compute.keynote522EstSpecifique'),
      color: '#6B7280',
      sections: [
        {
          heading: t('pembroCalc.compute.alternativesSelonLeSous'),
          items: [
            t('pembroCalc.compute.her2TrastuzumabPertuzumabNeoadjuvant'),
            t('pembroCalc.compute.her2NonPcrT'),
            t('pembroCalc.compute.luminalHormonotherapieCdk46'),
            t('pembroCalc.compute.rhHer2GbrcaNon'),
          ],
        },
      ],
      evidence: t('pembroCalc.compute.keynote522SchmidNejm'),
    };
  }

  if (!setting) return null;

  if (setting === 'adjuvant_only') {
    return {
      eligible: false,
      title: t('pembroCalc.compute.nonIndiqueEnAdjuvant'),
      subtitle: t('pembroCalc.compute.keynote522AEtudie'),
      color: '#F59E0B',
      sections: [
        {
          heading: t('pembroCalc.compute.contexteKeynote522'),
          items: [
            t('pembroCalc.compute.lePembrolizumabEstInitie'),
            t('pembroCalc.compute.k8CyclesNeoadjuvants4'),
            t('pembroCalc.compute.adjuvant9CyclesDe'),
            t('pembroCalc.compute.pasDeDonneesPour'),
          ],
        },
        {
          heading: t('pembroCalc.compute.alternativePourTnAdjuvant'),
          items: [
            t('pembroCalc.compute.capecitabineSiHautRisque'),
            t('pembroCalc.compute.gbrcaOlaparibAdjuvantOlympia'),
            t('pembroCalc.compute.essaiCliniquePourPembrolizumab'),
          ],
        },
      ],
      evidence: t('pembroCalc.compute.keynote522SchmidNejm2'),
    };
  }

  if (!stage) return null;

  if (stage === 'small_node_neg') {
    return {
      eligible: false,
      title: t('pembroCalc.compute.horsCriteresKeynote522'),
      subtitle: t('pembroCalc.compute.keynote522NA'),
      color: '#6B7280',
      sections: [
        {
          heading: t('pembroCalc.compute.stadesNonCouvertsPar'),
          items: [
            t('pembroCalc.compute.ct1aN0Ct1bN0'),
            t('pembroCalc.compute.tnbcCt1cN0Donnees'),
            t('pembroCalc.compute.certainsCentresUtilisentLe'),
          ],
        },
      ],
      evidence: t('pembroCalc.compute.keynote522CriteresD'),
    };
  }

  if (stage === 'ineligible') {
    return {
      eligible: false,
      title: t('pembroCalc.compute.nonEligibleStadeNon'),
      subtitle: t('pembroCalc.compute.stadeMetastatiqueDEmblee'),
      color: '#EF4444',
      sections: [
        {
          heading: t('pembroCalc.compute.tnbcMetastatique'),
          items: [
            t('pembroCalc.compute.pembrolizumab200MgQ3w'),
            t('pembroCalc.compute.sacituzumabGovitecanAscent2eme'),
            t('pembroCalc.compute.gbrcaOlaparibOuTalazoparib'),
          ],
        },
      ],
      evidence: t('pembroCalc.compute.keynote355CortesLancet'),
    };
  }

  if (!ecog || !autoimmune) return null;

  if (ecog === 'two_plus') {
    return {
      eligible: false,
      title: t('pembroCalc.compute.nonEligiblePsEcog'),
      subtitle: t('pembroCalc.compute.keynote522ARequis'),
      color: '#EF4444',
      sections: [
        {
          heading: t('pembroCalc.compute.priseEnCharge'),
          items: [
            t('pembroCalc.compute.optimiserLeStatutGeneral'),
            t('pembroCalc.compute.reevaluerLEligibiliteApres'),
            t('pembroCalc.compute.siPsNeS'),
          ],
        },
      ],
      evidence: t('pembroCalc.compute.keynote522CriteresD2'),
    };
  }

  if (autoimmune === 'active') {
    return {
      eligible: false,
      title: t('pembroCalc.compute.contreIndicationRelativeMaladie'),
      subtitle: t('pembroCalc.compute.maladieAutoImmuneActive'),
      color: '#EF4444',
      sections: [
        {
          heading: t('pembroCalc.compute.evaluationEtAlternatives'),
          items: [
            t('pembroCalc.compute.avisImmunologueRhumatologiqueAvant'),
            t('pembroCalc.compute.siMaladieControlee10'),
            t('pembroCalc.compute.contreIndicationsAbsoluesTransplantation'),
            t('pembroCalc.compute.enCasDeContre'),
          ],
        },
      ],
      evidence: t('pembroCalc.compute.keynote522ExclusionDes'),
      warning: t('pembroCalc.compute.contreIndicationAvisMultidisciplinaire'),
    };
  }

  if (!pcr) return null;

  const pcrNote = pcr === 'pcr'
    ? t('pembroCalc.compute.pcrAtteinte648')
    : pcr === 'non_pcr'
    ? t('pembroCalc.compute.nonPcrContinuerPembrolizumab')
    : t('pembroCalc.compute.reponsePathologiqueNonEncore');

  return {
    eligible: true,
    title: t('pembroCalc.compute.eligiblePembrolizumabKeynote522'),
    subtitle: t('pembroCalc.compute.tripleNegatifStadeIi'),
    color: ACCENT,
    sections: [
      {
        heading: t('pembroCalc.compute.schemaNeoadjuvant8Cycles'),
        items: [
          t('pembroCalc.compute.cycles14Pembrolizumab'),
          t('pembroCalc.compute.paclitaxel80MgM'),
          t('pembroCalc.compute.alternativeCarboplatineAuc1'),
          t('pembroCalc.compute.cycles58Pembrolizumab'),
          t('pembroCalc.compute.doxorubicine60MgM'),
          t('pembroCalc.compute.puisChirurgieMastectomieOu'),
        ],
      },
      {
        heading: t('pembroCalc.compute.schemaAdjuvant9Cycles'),
        items: [
          t('pembroCalc.compute.pembrolizumab200MgIv'),
          `Note : ${pcrNote}`,
          t('pembroCalc.compute.totalPembrolizumab17Cycles'),
          t('pembroCalc.compute.gbrcaNonPcrOlaparib'),
        ],
      },
      {
        heading: t('pembroCalc.compute.efficaciteKeynote522'),
        items: [
          t('pembroCalc.compute.tauxDePcr64'),
          t('pembroCalc.compute.efsHr063'),
          t('pembroCalc.compute.survieGlobaleA5'),
          t('pembroCalc.compute.beneficeEfsHomogeneQuel'),
        ],
      },
      {
        heading: t('pembroCalc.compute.surveillanceDesToxicitesImmuno'),
        items: [
          t('pembroCalc.compute.pneumopathieInterstitielleTdmThorax'),
          t('pembroCalc.compute.endocrinopathiesTshGlycemieA'),
          t('pembroCalc.compute.hepatiteAsatAlatAvant'),
          t('pembroCalc.compute.coliteDiarrheeGrade1'),
          t('pembroCalc.compute.rashDermatologieSiGrade'),
          t('pembroCalc.compute.toutIraeGrade3'),
        ],
      },
      {
        heading: t('pembroCalc.compute.pointsPratiques'),
        items: [
          t('pembroCalc.compute.pdL1CpsNon'),
          t('pembroCalc.compute.corticoidesSystemiques10Mg'),
          t('pembroCalc.compute.vaccinsVivantsAttenuesContre'),
          t('pembroCalc.compute.grossesseContraceptionEfficaceObligatoire'),
        ],
      },
    ],
    evidence: t('pembroCalc.compute.keynote522SchmidEt'),
  };
}

export default function PembrolizumabCalculator() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [her2, setHer2] = useState<Her2 | null>(null);
  const [tn, setTn] = useState<TripleNeg | null>(null);
  const [setting, setSetting] = useState<Setting | null>(null);
  const [stage, setStage] = useState<Stage | null>(null);
  const [ecog, setEcog] = useState<Ecog | null>(null);
  const [autoimmune, setAutoimmune] = useState<AutoImmune | null>(null);
  const [pcr, setPcr] = useState<PcrStatus | null>(null);

  const result = compute(her2, tn, setting, stage, ecog, autoimmune, pcr, t);

  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const bottomPad = Platform.OS === 'web' ? 100 : insets.bottom + 20;

  const showTn = her2 === 'negative';
  const showSetting = showTn && tn === 'yes';
  const showStage = showSetting && setting === 'neoadjuvant';
  const showEcog = showStage && stage === 'eligible';
  const showAutoimmune = showEcog && ecog === 'zero_one';
  const showPcr = showAutoimmune && (autoimmune === 'none' || autoimmune === 'controlled');

  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: t('nav.pembrolizumab'),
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
            <Ionicons name="shield-outline" size={22} color="#FFFFFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[s.heroTitle, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>
              {t('pembroCalc.ui.pembrolizumabAdjuvantKeynote522')}
            </Text>
            <Text style={[s.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('pembroCalc.ui.tripleNegatifStadeIi')}
            </Text>
          </View>
        </View>

        <View style={[s.statsRow]}>
          {[
            { label: 'pCR', value: t('pembroCalc.ui.k648'), sub: t('pembroCalc.ui.vs512'), color: ACCENT },
            { label: 'EFS HR', value: t('pembroCalc.ui.k063'), sub: t('pembroCalc.ui.p0001'), color: '#22C55E' },
            { label: 'OS HR', value: t('pembroCalc.ui.k066'), sub: t('pembroCalc.ui.k5Ans'), color: '#8B5CF6' },
          ].map((stat, i) => (
            <View key={i} style={[s.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[s.statValue, { color: stat.color, fontFamily: 'Inter-Bold' }]}>{stat.value}</Text>
              <Text style={[s.statLabel, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{stat.label}</Text>
              <Text style={[s.statSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{stat.sub}</Text>
            </View>
          ))}
        </View>

        <View style={[s.formCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[s.formTitle, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
            {t('toolScreens.tdm1Criteria')}
          </Text>

          <RadioGroup
            label={t('toolScreens.olapHER2')}
            options={[
              { value: 'negative' as Her2, label: t('pembroCalc.ui.her2Ihc12') },
              { value: 'positive' as Her2, label: 'HER2+' },
            ]}
            value={her2}
            onChange={setHer2}
            colors={colors}
            accent={ACCENT}
          />

          {showTn && (
            <RadioGroup
              label={t('toolScreens.pembroRH')}
              sublabel={t('pembroCalc.ui.tripleNegatifReEt')}
              options={[
                { value: 'yes' as TripleNeg, label: t('pembroCalc.ui.reRpTripleNegatif') },
                { value: 'no' as TripleNeg, label: t('pembroCalc.ui.reOuRpNon') },
              ]}
              value={tn}
              onChange={setTn}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showSetting && (
            <RadioGroup
              label={t('toolScreens.pembroClinCtx')}
              options={[
                { value: 'neoadjuvant' as Setting, label: t('pembroCalc.ui.traitementNeoadjuvantPrevuOu') },
                { value: 'adjuvant_only' as Setting, label: t('pembroCalc.ui.adjuvantPurChirurgiePremiere') },
              ]}
              value={setting}
              onChange={setSetting}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showStage && (
            <RadioGroup
              label={t('pembroCalc.ui.stadeCliniqueTnm')}
              sublabel={t('pembroCalc.ui.keynote522Ct1cN1')}
              options={[
                { value: 'eligible' as Stage, label: t('pembroCalc.ui.ct1cNOuCt2') },
                { value: 'small_node_neg' as Stage, label: t('pembroCalc.ui.ct1aBN0Ou') },
                { value: 'ineligible' as Stage, label: t('pembroCalc.ui.metastatiqueStadeIv') },
              ]}
              value={stage}
              onChange={setStage}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showEcog && (
            <RadioGroup
              label="Performance status ECOG"
              options={[
                { value: 'zero_one' as Ecog, label: 'ECOG 0–1' },
                { value: 'two_plus' as Ecog, label: 'ECOG ≥ 2' },
              ]}
              value={ecog}
              onChange={setEcog}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showAutoimmune && (
            <RadioGroup
              label={t('pembroCalc.ui.maladieAutoImmuneConnue')}
              sublabel={t('pembroCalc.ui.lupusPrMiciThyroidite')}
              options={[
                { value: 'none' as AutoImmune, label: t('pembroCalc.ui.aucune') },
                { value: 'controlled' as AutoImmune, label: t('pembroCalc.ui.controlee10MgPrednisone') },
                { value: 'active' as AutoImmune, label: t('pembroCalc.ui.activeOuImmunosuppr10') },
              ]}
              value={autoimmune}
              onChange={setAutoimmune}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showPcr && (
            <RadioGroup
              label={t('toolScreens.pembroPathResponse')}
              sublabel={t('pembroCalc.ui.siChirurgieDejaRealisee')}
              options={[
                { value: 'unknown' as PcrStatus, label: t('pembroCalc.ui.preOperatoireInconnue') },
                { value: 'pcr' as PcrStatus, label: t('pembroCalc.ui.pcrObtenue') },
                { value: 'non_pcr' as PcrStatus, label: t('pembroCalc.ui.nonPcrMaladieResiduelle') },
              ]}
              value={pcr}
              onChange={setPcr}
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
                    {!item.startsWith('  ') && (
                      <View style={[s.bullet, { backgroundColor: result.color }]} />
                    )}
                    <Text style={[
                      s.itemText,
                      { color: colors.text, fontFamily: 'Inter-Regular' },
                      item.startsWith('  ') && { color: colors.mutedForeground, paddingLeft: 16, fontSize: 12 },
                    ]}>
                      {item.startsWith('  ') ? item.trim() : item}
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
            {t('pembroCalc.ui.outilDAideA')}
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
  heroCard: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 12 },
  heroIconWrap: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  heroTitle: { fontSize: 15 },
  heroSub: { fontSize: 12, marginTop: 3, lineHeight: 17 },
  statsRow: { flexDirection: 'row', marginBottom: 14 },
  statCard: { flex: 1, borderRadius: 12, borderWidth: 1, padding: 12, alignItems: 'center', marginRight: 8 },
  statValue: { fontSize: 18 },
  statLabel: { fontSize: 11, marginTop: 2 },
  statSub: { fontSize: 10, marginTop: 1 },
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
