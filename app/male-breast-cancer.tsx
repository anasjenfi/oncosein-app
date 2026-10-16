import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Stack, useRouter } from 'expo-router';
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

const ACCENT = '#2563EB';

interface Section {
  id: string;
  icon: string;
  title: string;
  items: SectionItem[];
}

interface SectionItem {
  label: string;
  detail?: string;
  color?: string;
  isWarning?: boolean;
  isKeyPoint?: boolean;
}

const buildSECTIONS = (t: (key: string) => string): Section[] => [
  {
    id: 'epidemio',
    icon: 'stats-chart-outline',
    title: t('maleBc.sections.epidemiologieParticularites'),
    items: [
      { label: t('maleBc.sections.k1DeLEnsemble'), detail: t('maleBc.sections.incidence1100000'), isKeyPoint: true },
      { label: t('maleBc.sections.ageMoyenAuDiagnostic'), detail: t('maleBc.sections.environ510Ans'), color: ACCENT },
      { label: t('maleBc.sections.presentationPlusAvancee'), detail: t('maleBc.sections.stadesLocalementAvancesOu'), isWarning: true },
      { label: t('maleBc.sections.proximiteNippleTumeur'), detail: t('maleBc.sections.volumeMammaireReduitAtteinte'), isWarning: true },
      { label: t('maleBc.sections.pasDeCarcinomeLobulaire'), detail: t('maleBc.sections.lesHommesNOnt') },
    ],
  },
  {
    id: 'risks',
    icon: 'warning-outline',
    title: t('maleBc.sections.facteursDeRisqueSpecifiques'),
    items: [
      { label: t('maleBc.sections.mutationGbrca2FacteurGenetique'), detail: t('maleBc.sections.retrouveeDans1015'), isWarning: true },
      { label: t('maleBc.sections.syndromeDeKlinefelter47'), detail: t('maleBc.sections.risqueCancerDuSein'), color: '#EF4444' },
      { label: t('maleBc.sections.gynecomastiePersistante'), detail: t('maleBc.sections.facteurDeRisqueModere') },
      { label: t('maleBc.sections.hyperoestrogenisme'), detail: t('maleBc.sections.obesiteAromatisationPeripheriqueDes') },
      { label: t('maleBc.sections.antecedentFamilialDeCancer'), detail: t('maleBc.sections.enqueteOncogenetiqueSystematiqueSi') },
      { label: t('maleBc.sections.rayonnementsIonisantsThoraciques'), detail: t('maleBc.sections.radiotherapieThoraciqueAnterieureLymphome') },
      { label: t('maleBc.sections.traitementParOestrogenesTransgenre'), detail: t('maleBc.sections.femmeTransgenreRisqueDe') },
    ],
  },
  {
    id: 'presentation',
    icon: 'eye',
    title: t('maleBc.sections.presentationClinique'),
    items: [
      { label: t('maleBc.sections.masseRetroAreolaireIndolore'), detail: t('maleBc.sections.dureIrreguliereSouventFixee'), isKeyPoint: true },
      { label: t('maleBc.sections.ecoulementMamelonnaireSanglantOu'), detail: t('maleBc.sections.unilateralSpontaneIndicationBiopsie') },
      { label: t('maleBc.sections.retractionOuUlcerationMamelonnaire'), detail: t('maleBc.sections.signeDEnvahissementDu') },
      { label: t('maleBc.sections.adenopathiesAxillairesPalpables'), detail: t('maleBc.sections.frequentesAuDiagnosticGuident') },
      { label: t('maleBc.sections.diagnosticDifferentielPrincipalGynecomastie'), detail: t('maleBc.sections.gynecomastieBilateraleCentreeSur') },
    ],
  },
  {
    id: 'anapath',
    icon: 'document-text-outline',
    title: t('maleBc.sections.anatomopathologieBilan'),
    items: [
      { label: t('maleBc.sections.k90CarcinomeCanalaireInvasif'), detail: t('maleBc.sections.typeHistologiqueDominantMemes'), isKeyPoint: true },
      { label: t('maleBc.sections.k8090RhRe'), detail: t('maleBc.sections.tauxDePositivitePlus'), color: '#D64E7B' },
      { label: t('maleBc.sections.k515Her2'), detail: t('maleBc.sections.tauxSimilaireALa') },
      { label: t('maleBc.sections.tripleNegatifTnRare'), detail: t('maleBc.sections.pronosticMoinsFavorableTraitement') },
      { label: t('maleBc.sections.bilanDExtensionIdentique'), detail: t('maleBc.sections.tdmTapScintigraphieOsseuse') },
      { label: t('maleBc.sections.oncogenetiqueSystematiqueRecommandee'), detail: t('maleBc.sections.toutCancerDuSein'), isWarning: true },
    ],
  },
  {
    id: 'surgery',
    icon: 'cut-outline',
    title: t('maleBc.sections.chirurgie'),
    items: [
      { label: t('maleBc.sections.mastectomieRadicaleModifieeMrm'), detail: t('maleBc.sections.volumeMammaireInsuffisantPour'), isKeyPoint: true },
      { label: t('maleBc.sections.techniqueDuGanglionSentinelle'), detail: t('maleBc.sections.memesIndicationsQueChez') },
      { label: t('maleBc.sections.chirurgieConservatriceExceptionnelle'), detail: t('maleBc.sections.uniquementSiVolumeMammaire') },
      { label: t('maleBc.sections.reconstructionMammaireRarementDemandee'), detail: t('maleBc.sections.selonSouhaitDuPatient') },
    ],
  },
  {
    id: 'systemic',
    icon: 'pulse-outline',
    title: t('maleBc.sections.traitementsSystemiquesParSous'),
    items: [
      { label: t('maleBc.sections.rhTamoxifene20Mg'), detail: t('maleBc.sections.preuveDEfficaciteLa'), isKeyPoint: true, color: '#D64E7B' },
      { label: t('maleBc.sections.rhInhibiteursDAromatase'), detail: t('maleBc.sections.iaSeulInadequatChez'), isWarning: true, color: '#EF4444' },
      { label: t('maleBc.sections.rhMetastatiqueCdk46i'), detail: t('maleBc.sections.palbociclibRibociclibAbemaciclibIa'), color: '#8B5CF6' },
      { label: t('maleBc.sections.her2DoubleBlocageTrastuzumab'), detail: t('maleBc.sections.memesIndicationsQueChez2') },
      { label: t('maleBc.sections.tripleNegatifChimiotherapiePembrolizumab'), detail: t('maleBc.sections.acTOuFec') },
      { label: t('maleBc.sections.gbrca2Olaparib300Mg'), detail: t('maleBc.sections.criteresIdentiquesALa') },
      { label: t('maleBc.sections.chimiotherapieIndicationsEtProtocoles'), detail: t('maleBc.sections.memesIndicationsQueLa'), color: '#1A7B6E' },
    ],
  },
  {
    id: 'radiotherapy',
    icon: 'flash-outline',
    title: t('maleBc.sections.radiotherapie'),
    items: [
      { label: t('maleBc.sections.indicationsIdentiquesALa'), detail: t('maleBc.sections.postMastectomieSiN'), isKeyPoint: true },
      { label: t('maleBc.sections.irradiationParietalePostMrm'), detail: t('maleBc.sections.k50Gy25Fr') },
      { label: t('maleBc.sections.attentionCardiotoxicite'), detail: t('maleBc.sections.cancerDuSeinChez') },
    ],
  },
  {
    id: 'followup',
    icon: 'calendar',
    title: t('maleBc.sections.suiviSpecifiqueHomme'),
    items: [
      { label: t('maleBc.sections.examenCliniqueM3M6'), detail: t('maleBc.sections.palpationSeinControlateralEt'), isKeyPoint: true },
      { label: t('maleBc.sections.psaAnnuelDes40'), detail: t('maleBc.sections.risqueCancerProstateAugmente'), isWarning: true },
      { label: t('maleBc.sections.fonctionTesticulaireSousTamoxifene'), detail: t('maleBc.sections.testosteronemieTotaleBaselineEt') },
      { label: t('maleBc.sections.gynecomastieControlaterale'), detail: t('maleBc.sections.examenAnnuelTouteModification') },
      { label: t('maleBc.sections.osteodensitometrieSiIaGnrh'), detail: t('maleBc.sections.dexaBaselinePuisA') },
      { label: t('maleBc.sections.mammographieAnnuelleControlaterale'), detail: t('maleBc.sections.depistageSeinControlateralEchographie') },
      { label: t('maleBc.sections.fertiliteCryopreservationSpermatique'), detail: t('maleBc.sections.avantTouteChimiotherapieSi') },
      { label: t('maleBc.sections.oncogenetiqueFamiliale'), detail: t('maleBc.sections.testCascadeProposeA') },
    ],
  },
  {
    id: 'psychosocial',
    icon: 'heart',
    title: t('maleBc.sections.aspectsPsychosociaux'),
    items: [
      { label: t('maleBc.sections.delaiDiagnostiqueSouventProlonge'), detail: t('maleBc.sections.meconnaissanceDuCancerDu'), isWarning: true },
      { label: t('maleBc.sections.stigmateEtIsolement'), detail: t('maleBc.sections.maladiePercueCommeFeminine') },
      { label: t('maleBc.sections.impactProfessionnelEtSocial'), detail: t('maleBc.sections.alopecieFatiguePortD') },
      { label: t('maleBc.sections.soutienPsychologiqueProposeA'), detail: t('maleBc.sections.psychoOncologueOuPsychiatre') },
    ],
  },
];

export default function MaleBreastCancer() {
  const colors = useColors();
  const { t } = useLanguage();
  const SECTIONS = useMemo(() => buildSECTIONS(t), [t]);
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(['epidemio', 'systemic'])
  );

  const toggleSection = (id: string) => {
    Haptics.selectionAsync();
    setExpandedSections((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const bottomPad = Platform.OS === 'web' ? 100 : insets.bottom + 20;

  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: t('nav.maleCancer'),
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: ACCENT,
          headerTitleStyle: { fontFamily: 'Inter-SemiBold', color: colors.text },
          headerShadowVisible: false,
        }}
      />

      <ScrollView
        contentContainerStyle={[s.scroll, { paddingTop: 16, paddingBottom: bottomPad }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[s.heroCard, { backgroundColor: ACCENT + '10', borderColor: ACCENT + '30' }]}>
          <View style={[s.heroIconWrap, { backgroundColor: ACCENT }]}>
            <Ionicons name="person-outline" size={22} color="#FFFFFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[s.heroTitle, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>
              {t('maleBc.ui.cancerDuSeinMasculin')}
            </Text>
            <Text style={[s.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('maleBc.ui.guideCliniqueCompletParticularites')}
            </Text>
          </View>
        </View>

        <View style={s.statsRow}>
          {[
            { label: t('maleBc.ui.desCas'), value: t('maleBc.ui.k1'), sub: t('maleBc.ui.incidenceChezLHomme'), color: ACCENT },
            { label: t('maleBc.ui.sontRh'), value: t('maleBc.ui.k85'), sub: t('maleBc.ui.tauxPlusEleveFemme'), color: '#D64E7B' },
            { label: t('maleBc.ui.portentGbrca2'), value: t('maleBc.ui.k15'), sub: t('maleBc.ui.vsBrca1Rare'), color: '#8B5CF6' },
          ].map((stat, i) => (
            <View key={i} style={[s.statCard, { backgroundColor: colors.card, borderColor: colors.border, marginRight: i < 2 ? 8 : 0 }]}>
              <Text style={[s.statValue, { color: stat.color, fontFamily: 'Inter-Bold' }]}>{stat.value}</Text>
              <Text style={[s.statLabel, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{stat.label}</Text>
              <Text style={[s.statSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{stat.sub}</Text>
            </View>
          ))}
        </View>

        <View style={[s.alertBox, { backgroundColor: '#EF444410', borderColor: '#EF444435' }]}>
          <Ionicons name="warning-outline" size={14} color="#EF4444" style={{ marginRight: 8, marginTop: 1 }} />
          <Text style={[s.alertText, { color: '#EF4444', fontFamily: 'Inter-Medium' }]}>
            {t('maleBc.ui.inhibiteurDAromataseSeul')}
          </Text>
        </View>

        {SECTIONS.map((section) => {
          const expanded = expandedSections.has(section.id);
          return (
            <View key={section.id} style={[s.sectionCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <TouchableOpacity
                style={s.sectionHeader}
                onPress={() => toggleSection(section.id)}
                activeOpacity={0.75}
              >
                <View style={[s.sectionIconWrap, { backgroundColor: ACCENT + '15' }]}>
                  <Ionicons name={section.icon as any} size={15} color={ACCENT} />
                </View>
                <Text style={[s.sectionTitle, { color: colors.text, fontFamily: 'Inter-Bold', flex: 1 }]}>
                  {section.title}
                </Text>
                <Ionicons
                  name={expanded ? 'chevron-up' : 'chevron-down'}
                  size={18}
                  color={colors.mutedForeground}
                />
              </TouchableOpacity>

              {expanded && (
                <View style={[s.sectionBody, { borderTopColor: colors.border }]}>
                  {section.items.map((item, idx) => {
                    const isLast = idx === section.items.length - 1;
                    const dotColor = item.color ?? (item.isWarning ? '#EF4444' : item.isKeyPoint ? ACCENT : colors.mutedForeground);
                    const bgColor = item.isWarning ? '#EF444408' : item.isKeyPoint ? ACCENT + '08' : 'transparent';
                    const borderColor = item.isWarning ? '#EF444420' : item.isKeyPoint ? ACCENT + '20' : 'transparent';
                    return (
                      <View
                        key={idx}
                        style={[
                          s.itemRow,
                          { backgroundColor: bgColor, borderColor, borderWidth: bgColor !== 'transparent' ? 1 : 0, borderRadius: 10 },
                          !isLast && { marginBottom: 8 },
                        ]}
                      >
                        <View style={[s.itemDot, { backgroundColor: dotColor }]} />
                        <View style={{ flex: 1 }}>
                          <Text style={[s.itemLabel, { color: item.isWarning ? '#EF4444' : item.isKeyPoint ? ACCENT : colors.text, fontFamily: item.isKeyPoint || item.isWarning ? 'Inter-SemiBold' : 'Inter-Medium' }]}>
                            {item.label}
                          </Text>
                          {item.detail && (
                            <Text style={[s.itemDetail, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                              {item.detail}
                            </Text>
                          )}
                        </View>
                      </View>
                    );
                  })}
                </View>
              )}
            </View>
          );
        })}

        <View style={[s.evidBox, { backgroundColor: colors.muted, borderRadius: 12 }]}>
          <Ionicons name="book-outline" size={12} color={colors.mutedForeground} style={{ marginRight: 8 }} />
          <Text style={[s.evidText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {t('maleBc.ui.referencesGiordanoShNejm')}
          </Text>
        </View>

        <View style={[s.disclaimerBox, { backgroundColor: colors.muted }]}>
          <Ionicons name="information-circle-outline" size={12} color={colors.mutedForeground} style={{ marginRight: 7, marginTop: 1 }} />
          <Text style={[s.disclaimerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {t('maleBc.ui.donneesExtrapoleesEnGrande')}
          </Text>
        </View>

        <TouchableOpacity
          style={[s.backBtn, { borderColor: ACCENT, backgroundColor: ACCENT + '12' }]}
          onPress={() => router.back()}
          activeOpacity={0.8}
        >
          <Ionicons name="arrow-back-outline" size={16} color={ACCENT} style={{ marginRight: 8 }} />
          <Text style={[s.backBtnText, { color: ACCENT, fontFamily: 'Inter-SemiBold' }]}>
            {t('maleBc.ui.retourALAccueil')}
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
  heroTitle: { fontSize: 16 },
  heroSub: { fontSize: 12, marginTop: 3, lineHeight: 17 },
  statsRow: { flexDirection: 'row', marginBottom: 14 },
  statCard: { flex: 1, borderRadius: 12, borderWidth: 1, padding: 10, alignItems: 'center' },
  statValue: { fontSize: 16 },
  statLabel: { fontSize: 9, marginTop: 2, textAlign: 'center' },
  statSub: { fontSize: 9, marginTop: 1, textAlign: 'center' },
  alertBox: { flexDirection: 'row', alignItems: 'flex-start', padding: 12, borderRadius: 12, borderWidth: 1.5, marginBottom: 16 },
  alertText: { flex: 1, fontSize: 12, lineHeight: 18 },
  sectionCard: { borderRadius: 16, borderWidth: 1, overflow: 'hidden', marginBottom: 10 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', padding: 14 },
  sectionIconWrap: { width: 32, height: 32, borderRadius: 9, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  sectionTitle: { fontSize: 14 },
  sectionBody: { padding: 14, borderTopWidth: 1 },
  itemRow: { flexDirection: 'row', alignItems: 'flex-start', padding: 8 },
  itemDot: { width: 5, height: 5, borderRadius: 2.5, marginTop: 7, marginRight: 10, flexShrink: 0 },
  itemLabel: { fontSize: 13, lineHeight: 19, marginBottom: 3 },
  itemDetail: { fontSize: 11, lineHeight: 17 },
  evidBox: { flexDirection: 'row', alignItems: 'flex-start', padding: 12, marginBottom: 12 },
  evidText: { flex: 1, fontSize: 10, lineHeight: 15 },
  disclaimerBox: { flexDirection: 'row', alignItems: 'flex-start', padding: 12, borderRadius: 12, marginBottom: 16 },
  disclaimerText: { flex: 1, fontSize: 11, lineHeight: 16 },
  backBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 14, borderWidth: 1.5 },
  backBtnText: { fontSize: 15 },
});
