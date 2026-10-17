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
              style={[rg.btn, { borderColor: sel ? a : colors.border, backgroundColor: sel ? a + '18' : colors.card }]}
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

const ACCENT = '#F97316';

type RhStatus = 'positive' | 'negative';
type Her2Status = 'negative' | 'positive';
type MenoStatus = 'post' | 'pre';
type LineOfTherapy = 'first' | 'second' | 'post_cdk46';
type EsrMut = 'mutated' | 'wildtype' | 'unknown';
type Pik3caMut = 'mutated' | 'wildtype' | 'unknown';

interface DrugCard {
  drug: string;
  partner: string;
  dose: string;
  schedule: string;
  trial: string;
  pfsBenefit: string;
  osBenefit?: string;
  keyToxicity: string;
  monitoring: string[];
  color: string;
  preferred?: boolean;
}

interface CalcResult {
  type: 'ineligible' | 'agents' | 'post_progression';
  title: string;
  subtitle: string;
  color: string;
  drugs?: DrugCard[];
  alternativeItems?: string[];
  contextNote?: string;
  evidence?: string;
  warning?: string;
}

function buildFirstLineDrugs(meno: MenoStatus, t: (key: string) => string): DrugCard[] {
  const partner = meno === 'post'
    ? t('cdk46Met.firstlinedrugs.letrozoleOuAnastrozole1')
    : t('cdk46Met.firstlinedrugs.letrozole25Mg');

  return [
    {
      drug: 'Ribociclib',
      partner,
      dose: t('cdk46Met.firstlinedrugs.doseRibo'),
      schedule: t('cdk46Met.firstlinedrugs.cycle28Jours3'),
      trial: meno === 'post' ? 'MONALEESA-2' : 'MONALEESA-7',
      pfsBenefit: meno === 'post' ? t('cdk46Met.firstlinedrugs.pfsHr056') : t('cdk46Met.firstlinedrugs.pfsHr055'),
      osBenefit: meno === 'post' ? t('cdk46Met.firstlinedrugs.osHr076') : t('cdk46Met.firstlinedrugs.osHr071'),
      keyToxicity: t('cdk46Met.firstlinedrugs.neutropenieGr3459'),
      monitoring: [
        t('cdk46Met.firstlinedrugs.nfsJ1J14Cycle'),
        t('cdk46Met.firstlinedrugs.ecgQtcAvantInitiation'),
        t('cdk46Met.firstlinedrugs.qtc480MsSuspendre'),
        t('cdk46Met.firstlinedrugs.eviterInhibiteursCyp3a4Forts'),
      ],
      color: '#8B5CF6',
      preferred: true,
    },
    {
      drug: 'Abemaciclib',
      partner: meno === 'post' ? t('cdk46Met.firstlinedrugs.letrozoleOuAnastrozole1') : t('cdk46Met.firstlinedrugs.letrozole25Mg2'),
      dose: t('cdk46Met.firstlinedrugs.doseAbema'),
      schedule: t('cdk46Met.firstlinedrugs.continuSansSemaineD'),
      trial: 'MONARCH-3',
      pfsBenefit: t('cdk46Met.firstlinedrugs.pfsHr054'),
      osBenefit: t('cdk46Met.firstlinedrugs.osHr075'),
      keyToxicity: t('cdk46Met.firstlinedrugs.diarrheeGr3913'),
      monitoring: [
        t('cdk46Met.firstlinedrugs.nfsJ1J14J28'),
        t('cdk46Met.firstlinedrugs.loperamidePreventifDes1ere'),
        t('cdk46Met.firstlinedrugs.doseHoldSiDiarrhee'),
        t('cdk46Met.firstlinedrugs.asatAlatHepatotoxiciteGrade'),
      ],
      color: '#F59E0B',
    },
    {
      drug: 'Palbociclib',
      partner,
      dose: t('cdk46Met.firstlinedrugs.dosePalbo'),
      schedule: t('cdk46Met.firstlinedrugs.cycle28Jours3'),
      trial: 'PALOMA-2',
      pfsBenefit: t('cdk46Met.firstlinedrugs.pfsHr058'),
      osBenefit: t('cdk46Met.firstlinedrugs.osNonSignificatifDonnees'),
      keyToxicity: t('cdk46Met.firstlinedrugs.neutropenieGr3466'),
      monitoring: [
        t('cdk46Met.firstlinedrugs.nfsJ1J14J21'),
        t('cdk46Met.firstlinedrugs.doseHoldSiPlaquettes'),
        t('cdk46Met.firstlinedrugs.pasDeMonitoringEcg'),
        t('cdk46Met.firstlinedrugs.pasDeBeneficeOs'),
      ],
      color: '#3B82F6',
    },
  ];
}

function buildSecondLineDrugs(t: (key: string) => string): DrugCard[] {
  return [
    {
      drug: 'Ribociclib',
      partner: t('cdk46Met.secondlinedrugs.fulvestrant500MgIm'),
      dose: t('cdk46Met.firstlinedrugs.doseRibo'),
      schedule: t('cdk46Met.secondlinedrugs.cycle28Jours'),
      trial: 'MONALEESA-3',
      pfsBenefit: t('cdk46Met.secondlinedrugs.pfsHr059'),
      osBenefit: t('cdk46Met.secondlinedrugs.osHr072'),
      keyToxicity: t('cdk46Met.secondlinedrugs.neutropenieGr3457'),
      monitoring: [
        t('cdk46Met.secondlinedrugs.nfsJ1J14Cycle'),
        t('cdk46Met.secondlinedrugs.ecgQtcAvantInitiation'),
        t('cdk46Met.secondlinedrugs.qtc480MsPause'),
        t('cdk46Met.secondlinedrugs.injectionFulvestrantSiteFessier'),
      ],
      color: '#8B5CF6',
      preferred: true,
    },
    {
      drug: 'Abemaciclib',
      partner: t('cdk46Met.secondlinedrugs.fulvestrant500MgIm'),
      dose: t('cdk46Met.firstlinedrugs.doseAbema'),
      schedule: t('cdk46Met.secondlinedrugs.continu'),
      trial: 'MONARCH-2',
      pfsBenefit: t('cdk46Met.secondlinedrugs.pfsHr055'),
      osBenefit: t('cdk46Met.secondlinedrugs.osHr076'),
      keyToxicity: t('cdk46Met.secondlinedrugs.diarrheeGr313Neutropenie'),
      monitoring: [
        t('cdk46Met.secondlinedrugs.nfsJ1J14J28'),
        t('cdk46Met.secondlinedrugs.loperamidePreventifDes1ere'),
        t('cdk46Met.secondlinedrugs.reduireDoseSiDiarrhee'),
        t('cdk46Met.secondlinedrugs.asatAlatAvantInitiation'),
      ],
      color: '#F59E0B',
    },
    {
      drug: 'Palbociclib',
      partner: 'Fulvestrant 500 mg IM',
      dose: t('cdk46Met.firstlinedrugs.dosePalbo'),
      schedule: t('cdk46Met.secondlinedrugs.cycle28Jours'),
      trial: 'PALOMA-3',
      pfsBenefit: t('cdk46Met.secondlinedrugs.pfsHr053'),
      osBenefit: t('cdk46Met.secondlinedrugs.osHr081'),
      keyToxicity: t('cdk46Met.secondlinedrugs.neutropenieGr3466'),
      monitoring: [
        t('cdk46Met.secondlinedrugs.nfsJ1J14J21'),
        t('cdk46Met.secondlinedrugs.doseHoldSiPnn'),
        t('cdk46Met.secondlinedrugs.pasDeMonitoringEcg'),
      ],
      color: '#3B82F6',
    },
  ];
}

function computeResult(
  rh: RhStatus | null,
  her2: Her2Status | null,
  meno: MenoStatus | null,
  line: LineOfTherapy | null,
  esr: EsrMut | null,
  pik3ca: Pik3caMut | null,
  t: (key: string) => string,
): CalcResult | null {
  if (!rh || !her2) return null;

  if (rh === 'negative') {
    return {
      type: 'ineligible',
      title: t('cdk46Met.result.nonEligibleRecepteursHormonaux'),
      subtitle: t('cdk46Met.result.lesCdk46Inhibiteurs'),
      color: '#6B7280',
      alternativeItems: [
        t('cdk46Met.result.tripleNegatifChimiotherapiePembrolizumab'),
        'gBRCA+ → Olaparib/Talazoparib (OlympiAD / EMBRACA)',
        t('cdk46Met.result.tn2emeLigneSacituzumab'),
      ],
      evidence: t('cdk46Met.result.cdk46iIndiquesUniquement'),
    };
  }

  if (her2 === 'positive') {
    return {
      type: 'ineligible',
      title: t('cdk46Met.result.indicationSpecifiqueHer2'),
      subtitle: t('cdk46Met.result.enHer2LesCdk4'),
      color: '#F59E0B',
      alternativeItems: [
        t('cdk46Met.result.k1ereLigneHer2Pertuzumab'),
        t('cdk46Met.result.k2emeLigneHer2T'),
        t('cdk46Met.result.k3emeLigneHer2Trastuzumab'),
        t('cdk46Met.result.her2RhAbemaciclibFulvestrant'),
      ],
      evidence: 'CLEOPATRA · EMILIA · HER2CLIMB · DESTINY-Breast03',
    };
  }

  if (!meno || !line) return null;

  if (line === 'post_cdk46') {
    if (!esr || !pik3ca) return null;

    const items: string[] = [];

    if (esr === 'mutated') {
      items.push(
        t('cdk46Met.result.elacestrantEmeraldDegradeurEr'),
        t('cdk46Met.result.capivasertibFulvestrantCapitello291'),
      );
    } else if (esr === 'wildtype') {
      items.push(
        t('cdk46Met.result.fulvestrantSeulOuExemestane'),
        t('cdk46Met.result.capivasertibFulvestrantSiAkt1'),
      );
    } else {
      items.push(
        t('cdk46Met.result.effectuerSequencageEsr1Ctdna'),
        t('cdk46Met.result.siEsr1MuteElacestrant'),
        t('cdk46Met.result.siEsr1NonMute'),
      );
    }

    if (pik3ca === 'mutated') {
      items.push(
        t('cdk46Met.result.alpelisib300MgJ'),
        t('cdk46Met.result.inavolisibPalbociclibFulvestrantInavo120'),
      );
    } else if (pik3ca === 'unknown') {
      items.push(t('cdk46Met.result.testerPik3caTissuOu'));
    }

    items.push(
      t('cdk46Met.result.chimiotherapieSiProgressionRapide'),
      t('cdk46Met.result.gbrcaNonTesteTester'),
    );

    return {
      type: 'post_progression',
      title: t('cdk46Met.result.progressionSousCdk46'),
      subtitle: t('cdk46Met.result.strategiesApresCdk46i'),
      color: '#EF4444',
      alternativeItems: items,
      contextNote: esr === 'mutated'
        ? t('cdk46Met.result.mutationEsr1ConfirmeeElacestrant')
        : esr === 'wildtype'
        ? t('cdk46Met.result.esr1NonMuteVoie')
        : t('cdk46Met.result.profilMoleculaireIncompletRealiser'),
      evidence: 'EMERALD (Bidard, NEJM 2022) · CAPItello-291 (Turner, NEJM 2023) · SOLAR-1 · INAVO120',
    };
  }

  const drugs = line === 'first' ? buildFirstLineDrugs(meno, t) : buildSecondLineDrugs(t);
  const lineLabel = line === 'first' ? t('cdk46Met.result.k1ereLigne') : t('cdk46Met.result.k2emeLigneApresIa');
  const menoNote = meno === 'pre'
    ? t('cdk46Met.result.preMenopauseeSuppressionOvarienne')
    : '';

  return {
    type: 'agents',
    title: t('cdk46Met.result.cdk46InhibiteursRh').replace('{0}', String(lineLabel)),
    subtitle: t('cdk46Met.result.k3AgentsDisponiblesDonnees'),
    color: ACCENT,
    drugs,
    contextNote: menoNote || undefined,
    evidence: line === 'first'
      ? 'MONALEESA-2/7 · MONARCH-3 · PALOMA-2'
      : 'MONALEESA-3 · MONARCH-2 · PALOMA-3',
  };
}

export default function Cdk46MetastaticCalculator() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [rh, setRh] = useState<RhStatus | null>(null);
  const [her2, setHer2] = useState<Her2Status | null>(null);
  const [meno, setMeno] = useState<MenoStatus | null>(null);
  const [line, setLine] = useState<LineOfTherapy | null>(null);
  const [esr, setEsr] = useState<EsrMut | null>(null);
  const [pik3ca, setPik3ca] = useState<Pik3caMut | null>(null);

  const result = computeResult(rh, her2, meno, line, esr, pik3ca, t);

  const topPad = Platform.OS === 'web' ? 67 : insets.top;
  const bottomPad = Platform.OS === 'web' ? 100 : insets.bottom + 20;

  const showHer2 = rh !== null;
  const showMeno = rh === 'positive' && her2 === 'negative';
  const showLine = showMeno && meno !== null;
  const showPostCdk = showLine && line === 'post_cdk46';
  const showEsr = showPostCdk;
  const showPik3ca = showPostCdk;

  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: t('nav.cdk46Metastatic'),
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
            <Ionicons name="pulse-outline" size={22} color="#FFFFFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[s.heroTitle, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>
              {t('toolScreens.cdk46mHeroTitle')}
            </Text>
            <Text style={[s.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('cdk46Met.ui.rhHer2PalbociclibRibociclib')}
            </Text>
          </View>
        </View>

        <View style={[s.statsRow]}>
          {[
            { label: 'Ribociclib OS', value: t('cdk46Met.ui.hr076'), sub: 'MONALEESA-2', color: '#8B5CF6' },
            { label: 'Abemaciclib OS', value: t('cdk46Met.ui.hr075'), sub: 'MONARCH-3', color: '#F59E0B' },
            { label: 'Palbociclib PFS', value: t('cdk46Met.ui.hr058'), sub: 'PALOMA-2', color: '#3B82F6' },
          ].map((stat, i) => (
            <View key={i} style={[s.statCard, { backgroundColor: colors.card, borderColor: colors.border, marginRight: i < 2 ? 8 : 0 }]}>
              <Text style={[s.statValue, { color: stat.color, fontFamily: 'Inter-Bold' }]}>{stat.value}</Text>
              <Text style={[s.statLabel, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{stat.label}</Text>
              <Text style={[s.statSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{stat.sub}</Text>
            </View>
          ))}
        </View>

        <View style={[s.formCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[s.formTitle, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
            {t('toolScreens.cdk46mProfileTitle')}
          </Text>

          <RadioGroup
            label={t('toolScreens.cdk46mRH')}
            sublabel={t('toolScreens.cdk46mRHsub')}
            options={[
              { value: 'positive' as RhStatus, label: t('cdk46Met.ui.rhReEtOu') },
              { value: 'negative' as RhStatus, label: 'RH−' },
            ]}
            value={rh}
            onChange={setRh}
            colors={colors}
            accent={ACCENT}
          />

          {showHer2 && (
            <RadioGroup
              label={t('toolScreens.cdk46mHER2')}
              options={[
                { value: 'negative' as Her2Status, label: t('cdk46Met.ui.her2Ihc01') },
                { value: 'positive' as Her2Status, label: t('cdk46Met.ui.her2Ihc3Ou') },
              ]}
              value={her2}
              onChange={setHer2}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showMeno && (
            <RadioGroup
              label={t('toolScreens.cdk46mMeno')}
              sublabel={t('toolScreens.cdk46mMenoSub')}
              options={[
                { value: 'post' as MenoStatus, label: t('cdk46Met.ui.postMenopausee') },
                { value: 'pre' as MenoStatus, label: t('cdk46Met.ui.prePeriMenopausee') },
              ]}
              value={meno}
              onChange={setMeno}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showLine && (
            <RadioGroup
              label={t('toolScreens.cdk46mLine')}
              options={[
                { value: 'first' as LineOfTherapy, label: t('cdk46Met.ui.k1ereLigneMetastatique') },
                { value: 'second' as LineOfTherapy, label: t('cdk46Met.ui.k2emeLigneApresIa') },
                { value: 'post_cdk46' as LineOfTherapy, label: t('cdk46Met.ui.progressionSousCdk46') },
              ]}
              value={line}
              onChange={setLine}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showEsr && (
            <RadioGroup
              label={t('toolScreens.cdk46mESR')}
              sublabel={t('toolScreens.cdk46mESRsub')}
              options={[
                { value: 'mutated' as EsrMut, label: t('cdk46Met.ui.esr1MuteD538gY537s') },
                { value: 'wildtype' as EsrMut, label: t('cdk46Met.ui.esr1NonMute') },
                { value: 'unknown' as EsrMut, label: t('cdk46Met.ui.nonTesteResultatInconnu') },
              ]}
              value={esr}
              onChange={setEsr}
              colors={colors}
              accent={ACCENT}
            />
          )}

          {showPik3ca && (
            <RadioGroup
              label={t('toolScreens.cdk46mPIK3CA')}
              sublabel={t('toolScreens.cdk46mPIK3CAsub')}
              options={[
                { value: 'mutated' as Pik3caMut, label: t('cdk46Met.ui.pik3caMute') },
                { value: 'wildtype' as Pik3caMut, label: t('cdk46Met.ui.pik3caNonMutePten') },
                { value: 'unknown' as Pik3caMut, label: t('cdk46Met.ui.nonTeste') },
              ]}
              value={pik3ca}
              onChange={setPik3ca}
              colors={colors}
              accent={ACCENT}
            />
          )}
        </View>

        {result?.contextNote && (
          <View style={[s.contextBanner, { backgroundColor: '#8B5CF615', borderColor: '#8B5CF635' }]}>
            <Ionicons name="information-circle-outline" size={14} color="#8B5CF6" style={{ marginRight: 8, marginTop: 1 }} />
            <Text style={[s.contextText, { color: '#8B5CF6', fontFamily: 'Inter-Medium' }]}>
              {result.contextNote}
            </Text>
          </View>
        )}

        {result?.type === 'ineligible' && (
          <View style={[s.ineligCard, { backgroundColor: result.color + '10', borderColor: result.color + '35' }]}>
            <View style={[s.ineligHeader, { borderBottomColor: result.color + '25' }]}>
              <View style={[s.ineligIcon, { backgroundColor: result.color }]}>
                <Ionicons name="close-circle-outline" size={18} color="#FFFFFF" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[s.ineligTitle, { color: result.color, fontFamily: 'Inter-Bold' }]}>
                  {result.title}
                </Text>
                <Text style={[s.ineligSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                  {result.subtitle}
                </Text>
              </View>
            </View>
            <View style={{ padding: 16 }}>
              {(result.alternativeItems ?? []).map((item, i) => (
                <View key={i} style={s.altRow}>
                  <View style={[s.altBullet, { backgroundColor: result.color }]} />
                  <Text style={[s.altText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{item}</Text>
                </View>
              ))}
              {result.evidence && (
                <Text style={[s.evidSmall, { color: colors.mutedForeground, fontFamily: 'Inter-Regular', marginTop: 8 }]}>
                  {result.evidence}
                </Text>
              )}
            </View>
          </View>
        )}

        {result?.type === 'post_progression' && (
          <View style={[s.ineligCard, { backgroundColor: '#EF444410', borderColor: '#EF444435' }]}>
            <View style={[s.ineligHeader, { borderBottomColor: '#EF444425' }]}>
              <View style={[s.ineligIcon, { backgroundColor: '#EF4444' }]}>
                <Ionicons name="warning-outline" size={18} color="#FFFFFF" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[s.ineligTitle, { color: '#EF4444', fontFamily: 'Inter-Bold' }]}>
                  {result.title}
                </Text>
                <Text style={[s.ineligSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                  {result.subtitle}
                </Text>
              </View>
            </View>
            <View style={{ padding: 16 }}>
              <Text style={[s.sectionHeading, { color: '#EF4444', fontFamily: 'Inter-SemiBold', marginBottom: 10 }]}>
                {t('toolScreens.cdk46mOptions')}
              </Text>
              {(result.alternativeItems ?? []).map((item, i) => (
                <View key={i} style={s.altRow}>
                  <View style={[s.altBullet, { backgroundColor: '#EF4444' }]} />
                  <Text style={[s.altText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{item}</Text>
                </View>
              ))}
              {result.evidence && (
                <View style={[s.evidRow, { borderTopColor: '#EF444425', marginTop: 12 }]}>
                  <Ionicons name="book-outline" size={11} color={colors.mutedForeground} style={{ marginRight: 6 }} />
                  <Text style={[s.evidSmall, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                    {result.evidence}
                  </Text>
                </View>
              )}
            </View>
          </View>
        )}

        {result?.type === 'agents' && result.drugs && (
          <>
            <View style={[s.eligBanner, { backgroundColor: ACCENT + '10', borderColor: ACCENT + '30' }]}>
              <Ionicons name="checkmark-circle-outline" size={16} color={ACCENT} style={{ marginRight: 8 }} />
              <Text style={[s.eligBannerText, { color: ACCENT, fontFamily: 'Inter-SemiBold' }]}>
                {result.title}
              </Text>
            </View>

            {result.drugs.map((drug, di) => (
              <View key={di} style={[s.drugCard, { backgroundColor: colors.card, borderColor: drug.preferred ? drug.color + '60' : colors.border, borderWidth: drug.preferred ? 1.5 : 1 }]}>
                {drug.preferred && (
                  <View style={[s.preferredBanner, { backgroundColor: drug.color + '12', borderBottomColor: drug.color + '25' }]}>
                    <View style={[s.preferredDot, { backgroundColor: drug.color }]} />
                    <Text style={[s.preferredText, { color: drug.color, fontFamily: 'Inter-SemiBold' }]}>
                      {t('cdk46Met.ui.prefereDonneesOsLes')}
                    </Text>
                  </View>
                )}

                <View style={[s.drugHeader, { backgroundColor: drug.color + '08', borderBottomColor: colors.border }]}>
                  <View style={[s.drugIconWrap, { backgroundColor: drug.color + '20' }]}>
                    <Ionicons name="pulse-outline" size={16} color={drug.color} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[s.drugName, { color: drug.color, fontFamily: 'Inter-Bold' }]}>
                      {drug.drug}
                    </Text>
                    <Text style={[s.drugPartner, { color: colors.text, fontFamily: 'Inter-Medium' }]}>
                      + {drug.partner}
                    </Text>
                  </View>
                  <View style={[s.trialBadge, { backgroundColor: drug.color + '15' }]}>
                    <Text style={[s.trialBadgeText, { color: drug.color, fontFamily: 'Inter-SemiBold' }]}>
                      {drug.trial}
                    </Text>
                  </View>
                </View>

                <View style={s.drugBody}>
                  <View style={s.doseRow}>
                    <View style={s.doseBlock}>
                      <Text style={[s.doseLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>DOSE</Text>
                      <Text style={[s.doseValue, { color: colors.text, fontFamily: 'Inter-Bold' }]}>{drug.dose}</Text>
                      <Text style={[s.schedText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{drug.schedule}</Text>
                    </View>
                    <View style={[s.divider, { backgroundColor: colors.border }]} />
                    <View style={s.doseBlock}>
                      <Text style={[s.doseLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>{t('cdk46Met.ui.efficacite')}</Text>
                      <Text style={[s.pfsBenefit, { color: drug.color, fontFamily: 'Inter-SemiBold' }]}>{drug.pfsBenefit}</Text>
                      {drug.osBenefit && (
                        <Text style={[s.osBenefit, { color: colors.text, fontFamily: 'Inter-Medium' }]}>{drug.osBenefit}</Text>
                      )}
                    </View>
                  </View>

                  <View style={[s.toxRow, { backgroundColor: '#EF444408', borderColor: '#EF444420', borderWidth: 1 }]}>
                    <Ionicons name="alert-circle-outline" size={12} color="#EF4444" style={{ marginRight: 6 }} />
                    <Text style={[s.toxText, { color: '#EF4444', fontFamily: 'Inter-Medium' }]}>
                      {drug.keyToxicity}
                    </Text>
                  </View>

                  <Text style={[s.monitorLabel, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>
                    SURVEILLANCE
                  </Text>
                  {drug.monitoring.map((m, mi) => (
                    <View key={mi} style={s.monitorRow}>
                      <View style={[s.monitorBullet, { backgroundColor: drug.color }]} />
                      <Text style={[s.monitorText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{m}</Text>
                    </View>
                  ))}
                </View>
              </View>
            ))}

            <View style={[s.refBox, { backgroundColor: colors.muted, borderRadius: 12, padding: 12, marginBottom: 12 }]}>
              <Ionicons name="book-outline" size={12} color={colors.mutedForeground} style={{ marginRight: 6 }} />
              <Text style={[s.refText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                {result.evidence}
              </Text>
            </View>
          </>
        )}

        <View style={[s.disclaimerBox, { backgroundColor: colors.muted }]}>
          <Ionicons name="information-circle-outline" size={12} color={colors.mutedForeground} style={{ marginRight: 7, marginTop: 1 }} />
          <Text style={[s.disclaimerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {t('cdk46Met.ui.outilDAideA')}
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
  statCard: { flex: 1, borderRadius: 12, borderWidth: 1, padding: 10, alignItems: 'center' },
  statValue: { fontSize: 16 },
  statLabel: { fontSize: 10, marginTop: 2, textAlign: 'center' },
  statSub: { fontSize: 9, marginTop: 1 },
  formCard: { borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 16 },
  formTitle: { fontSize: 17, marginBottom: 18 },
  contextBanner: { flexDirection: 'row', alignItems: 'flex-start', padding: 12, borderRadius: 12, borderWidth: 1, marginBottom: 14 },
  contextText: { flex: 1, fontSize: 12, lineHeight: 17 },
  eligBanner: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 14 },
  eligBannerText: { fontSize: 13, flex: 1, lineHeight: 18 },
  ineligCard: { borderRadius: 16, borderWidth: 1.5, overflow: 'hidden', marginBottom: 16 },
  ineligHeader: { flexDirection: 'row', alignItems: 'flex-start', padding: 16, borderBottomWidth: 1 },
  ineligIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: 12, marginTop: 2 },
  ineligTitle: { fontSize: 14 },
  ineligSub: { fontSize: 12, marginTop: 3, lineHeight: 17 },
  altRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8 },
  altBullet: { width: 5, height: 5, borderRadius: 2.5, marginTop: 7, marginRight: 10, flexShrink: 0 },
  altText: { flex: 1, fontSize: 13, lineHeight: 19 },
  evidRow: { flexDirection: 'row', alignItems: 'flex-start', paddingTop: 10, borderTopWidth: 1 },
  evidSmall: { flex: 1, fontSize: 10, lineHeight: 15 },
  sectionHeading: { fontSize: 11, letterSpacing: 0.5, textTransform: 'uppercase' },
  drugCard: { borderRadius: 16, overflow: 'hidden', marginBottom: 14 },
  preferredBanner: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 7, borderBottomWidth: 1 },
  preferredDot: { width: 6, height: 6, borderRadius: 3, marginRight: 7 },
  preferredText: { fontSize: 11, letterSpacing: 0.5 },
  drugHeader: { flexDirection: 'row', alignItems: 'center', padding: 12, borderBottomWidth: 1 },
  drugIconWrap: { width: 34, height: 34, borderRadius: 9, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  drugName: { fontSize: 16 },
  drugPartner: { fontSize: 12, marginTop: 2, lineHeight: 17 },
  trialBadge: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: 10 },
  trialBadgeText: { fontSize: 11 },
  drugBody: { padding: 12 },
  doseRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 },
  doseBlock: { flex: 1 },
  divider: { width: 1, marginHorizontal: 12, alignSelf: 'stretch' },
  doseLabel: { fontSize: 9, letterSpacing: 0.6, textTransform: 'uppercase', marginBottom: 3 },
  doseValue: { fontSize: 15 },
  schedText: { fontSize: 11, marginTop: 2, lineHeight: 16 },
  pfsBenefit: { fontSize: 12, lineHeight: 18 },
  osBenefit: { fontSize: 11, marginTop: 3, lineHeight: 16 },
  toxRow: { flexDirection: 'row', alignItems: 'center', padding: 8, borderRadius: 8, marginBottom: 10 },
  toxText: { flex: 1, fontSize: 12 },
  monitorLabel: { fontSize: 9, letterSpacing: 0.6, textTransform: 'uppercase', marginBottom: 6 },
  monitorRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 5 },
  monitorBullet: { width: 4, height: 4, borderRadius: 2, marginTop: 7, marginRight: 8, flexShrink: 0 },
  monitorText: { flex: 1, fontSize: 12, lineHeight: 18 },
  refBox: { flexDirection: 'row', alignItems: 'flex-start' },
  refText: { flex: 1, fontSize: 10, lineHeight: 15 },
  disclaimerBox: { flexDirection: 'row', alignItems: 'flex-start', padding: 12, borderRadius: 12, marginBottom: 16 },
  disclaimerText: { flex: 1, fontSize: 11, lineHeight: 16 },
  backBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 14, borderWidth: 1.5 },
  backBtnText: { fontSize: 15 },
});
