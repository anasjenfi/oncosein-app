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

const SECTIONS: Section[] = [
  {
    id: 'epidemio',
    icon: 'stats-chart-outline',
    title: 'Épidémiologie & Particularités',
    items: [
      { label: '~1 % de l\'ensemble des cancers du sein', detail: 'Incidence : 1/100 000 hommes/an en France · Moins bien documenté en Afrique du Nord', isKeyPoint: true },
      { label: 'Âge moyen au diagnostic : 65–68 ans', detail: 'Environ 5–10 ans plus tardif que chez la femme · Dépistage systématique absent', color: ACCENT },
      { label: 'Présentation plus avancée', detail: 'Stades localement avancés ou métastatiques plus fréquents au diagnostic · Absence de dépistage mammographique systématique', isWarning: true },
      { label: 'Proximité nipple-tumeur', detail: 'Volume mammaire réduit → atteinte fréquente du complexe aréolo-mamelonnaire · Invasion cutanée plus précoce', isWarning: true },
      { label: 'Pas de carcinome lobulaire (CLI) typique', detail: 'Les hommes n\'ont pas de lobules différenciés → CLI très rare (< 2 %) · Carcinome canalaire invasif (CCI) = 90 %+ des cas' },
    ],
  },
  {
    id: 'risks',
    icon: 'warning-outline',
    title: 'Facteurs de Risque Spécifiques',
    items: [
      { label: 'Mutation gBRCA2 — facteur génétique principal', detail: 'Retrouvée dans 10–15 % des cancers du sein masculins · Risque cumulatif BRCA2 chez l\'homme : 5–10 % · Risque cancer prostate augmenté (PSA annuel dès 40 ans)', isWarning: true },
      { label: 'Syndrome de Klinefelter (47,XXY)', detail: 'Risque cancer du sein × 20–50 · Gynécomastie bilatérale persistante · Hypogonadisme → déséquilibre œstrogènes/testostérone', color: '#EF4444' },
      { label: 'Gynécomastie persistante', detail: 'Facteur de risque modéré · Toute gynécomastie unilatérale douloureuse ou asymétrique → bilan oncologique' },
      { label: 'Hyperœstrogénisme', detail: 'Obésité (aromatisation périphérique des androgènes) · Cirrhose hépatique (métabolisme altéré des œstrogènes) · Alcoolisme chronique' },
      { label: 'Antécédent familial de cancer du sein (BRCA2)', detail: 'Enquête oncogénétique systématique si cancer du sein chez l\'homme · Tester gBRCA1/2 — gBRCA2 prédominant chez l\'homme' },
      { label: 'Rayonnements ionisants thoraciques', detail: 'Radiothérapie thoracique antérieure (lymphome de Hodgkin) · Délai d\'apparition : 10–20 ans' },
      { label: 'Traitement par œstrogènes (transgenre)', detail: 'Femme transgenre : risque de cancer du sein augmenté sous œstrogénothérapie longue durée' },
    ],
  },
  {
    id: 'presentation',
    icon: 'eye',
    title: 'Présentation Clinique',
    items: [
      { label: 'Masse rétro-aréolaire indolore — signe le plus fréquent', detail: 'Dure, irrégulière, souvent fixée · Diagnostic différentiel : gynécomastie (bilatérale, indolore, symétrique)', isKeyPoint: true },
      { label: 'Écoulement mamelonnaire sanglant ou séreux', detail: 'Unilatéral, spontané · Indication biopsie immédiate' },
      { label: 'Rétraction ou ulcération mamelonnaire', detail: 'Signe d\'envahissement du complexe aréolo-mamelonnaire → stade avancé local' },
      { label: 'Adénopathies axillaires palpables', detail: 'Fréquentes au diagnostic · Guident la décision de curage axillaire vs SLNB' },
      { label: 'Diagnostic différentiel principal : gynécomastie', detail: 'Gynécomastie : bilatérale, centrée sur le mamelon, tige glandulaire mobile · Cancer du sein chez l\'homme : masse excentrée, dure, fixée, irrégulière · En cas de doute : échographie + mammographie' },
    ],
  },
  {
    id: 'anapath',
    icon: 'document-text-outline',
    title: 'Anatomopathologie & Bilan',
    items: [
      { label: '90 % Carcinome Canalaire Invasif (CCI)', detail: 'Type histologique dominant · Mêmes grades SBR I–III que chez la femme', isKeyPoint: true },
      { label: '80–90 % RH+ (RE+ et/ou RP+)', detail: 'Taux de positivité plus élevé que chez la femme · Détermine l\'indication à l\'hormonothérapie · RP+ souvent plus élevé que chez la femme', color: '#D64E7B' },
      { label: '5–15 % HER2+', detail: 'Taux similaire à la femme · Indication trastuzumab ± pertuzumab (mêmes critères)' },
      { label: 'Triple Négatif (TN) rare : 5–10 %', detail: 'Pronostic moins favorable · Traitement similaire à la femme (chimiothérapie ± pembrolizumab si PD-L1 CPS ≥ 10)' },
      { label: 'Bilan d\'extension : identique à la femme', detail: 'TDM TAP + scintigraphie osseuse (ou TEP-TDM) si stade II–IV · IRM mammaire rarement indiquée (volume réduit) · Bilan hépatique, NFS, LDH, CA15-3' },
      { label: 'Oncogénétique systématique recommandée', detail: 'Tout cancer du sein chez l\'homme → consultation oncogénétique · Test gBRCA1/2 · Si BRCA2 muté : dépistage famille + PSA annuel dès 40 ans', isWarning: true },
    ],
  },
  {
    id: 'surgery',
    icon: 'cut-outline',
    title: 'Chirurgie',
    items: [
      { label: 'Mastectomie radicale modifiée (MRM) — standard', detail: 'Volume mammaire insuffisant pour chirurgie conservatrice dans la majorité des cas · Curage axillaire si N+ clinique ou SLNB positif', isKeyPoint: true },
      { label: 'Technique du ganglion sentinelle (SLNB) valide', detail: 'Mêmes indications que chez la femme (N0 clinique) · Colorimétrie + isotope ou fluorescence (ICG) · Évite curage systématique et ses complications' },
      { label: 'Chirurgie conservatrice exceptionnelle', detail: 'Uniquement si volume mammaire suffisant (rare) · Marges saines minimales 1 mm · Radiothérapie adjuvante obligatoire si traitement conservateur' },
      { label: 'Reconstruction mammaire : rarement demandée', detail: 'Selon souhait du patient · Prothèse ou lambeau si mastectomie totale de paroi · Impact psychologique à évaluer' },
    ],
  },
  {
    id: 'systemic',
    icon: 'pulse-outline',
    title: 'Traitements Systémiques — Par Sous-type',
    items: [
      { label: 'RH+ — Tamoxifène 20 mg/j × 5–10 ans : CHOIX PRIORITAIRE', detail: 'Preuve d\'efficacité la plus solide chez l\'homme · Réduction risque rechute ~30 % · Durée : 5 ans minimum → 10 ans si N+ ou haut risque · Effets indésirables : thrombose, bouffées vasomotrices, dysfonction érectile, troubles visuels, prise de poids', isKeyPoint: true, color: '#D64E7B' },
      { label: 'RH+ — Inhibiteurs d\'aromatase (IA) : INSUFFISANTS SEULS', detail: 'IA seul INADÉQUAT chez l\'homme : les testicules produisent ~20 % des œstrogènes → l\'IA ne bloque pas cette source · Si IA utilisé : OBLIGATOIREMENT associer agoniste GnRH (goséréline 3,6 mg SC/28j ou leuproréline) pour castration chimique', isWarning: true, color: '#EF4444' },
      { label: 'RH+ Métastatique — CDK4/6i + IA + GnRH agoniste', detail: 'Palbociclib / Ribociclib / Abemaciclib + IA + Goséréline · Données extrapolées de la femme (hommes exclus ou sous-représentés dans MONALEESA/MONARCH) · Séries de cas confirment l\'efficacité · Surveillance QTc obligatoire avec Ribociclib même en homme', color: '#8B5CF6' },
      { label: 'HER2+ — Double blocage Trastuzumab + Pertuzumab', detail: 'Mêmes indications que chez la femme · CLEOPATRA (extrapolation) · T-DM1 adjuvant si non-pCR après néoadjuvant (KATHERINE) · T-DXd en 2ème ligne métastatique (DESTINY-Breast03, extrapolation)' },
      { label: 'Triple Négatif — Chimiothérapie ± Pembrolizumab', detail: 'AC-T ou FEC-D néoadjuvant · Pembrolizumab si PD-L1 CPS ≥ 10 (KEYNOTE-522 extrapolé) · Capécitabine adjuvante si non-pCR (CREATE-X extrapolé) · Sacituzumab govitecan en métastatique (ASCENT)' },
      { label: 'gBRCA2 — Olaparib 300 mg × 2/j (OlympiA / OlympiAD)', detail: 'Critères identiques à la femme · Durée adjuvante : 1 an · Monitoring NFS mensuel × 6 mois puis trimestriel · Association PSA annuel dès 40 ans (BRCA2 + risque prostate)' },
      { label: 'Chimiothérapie — indications et protocoles', detail: 'Mêmes indications que la femme : N+, grade III, TN, HER2+, Ki67 élevé · AC × 4 → T × 4 (AC-T) · EC × 4 → D × 4 (FEC-D) · TC × 6 (alternative sans anthracyclines) · Dose BSA calculée identiquement · Préserver fertilité : cryopréservation spermatique AVANT initiation', color: '#1A7B6E' },
    ],
  },
  {
    id: 'radiotherapy',
    icon: 'flash-outline',
    title: 'Radiothérapie',
    items: [
      { label: 'Indications identiques à la femme', detail: 'Post-mastectomie si N+ (≥ 4 ou 1–3 + facteurs de risque) · Paroi thoracique après MRM · Stade III et localement avancé', isKeyPoint: true },
      { label: 'Irradiation pariétale post-MRM', detail: '50 Gy / 25 fr · Incluant la paroi et l\'axe ganglionnaire (sus-claviculaire ± mammaire interne) · Boost cicatriciel si marges proches' },
      { label: 'Attention cardiotoxicité', detail: 'Cancer du sein chez l\'homme souvent gauche dominant · Voir calculateur de toxicité radiothérapie pour surveillance cardiaque et cutanée' },
    ],
  },
  {
    id: 'followup',
    icon: 'calendar',
    title: 'Suivi Spécifique Homme',
    items: [
      { label: 'Examen clinique : M3, M6, M12 — puis annuel', detail: 'Palpation sein controlatéral et paroi · Adénopathies · Symptômes de rechute', isKeyPoint: true },
      { label: 'PSA annuel dès 40 ans (si gBRCA2)', detail: 'Risque cancer prostate augmenté en BRCA2 · PSA + Toucher rectal · Orientation urologie si PSA > 3 ng/mL', isWarning: true },
      { label: 'Fonction testiculaire sous tamoxifène', detail: 'Testostéronémie totale baseline et annuel · Dysfonction érectile (15–30 %) : sildenafil si demandé · Libido diminuée : psychologue si retentissement important · Réversible à l\'arrêt du tamoxifène' },
      { label: 'Gynécomastie controlatérale', detail: 'Examen annuel · Toute modification asymétrique → mammographie + biopsie' },
      { label: 'Ostéodensitométrie si IA + GnRH agoniste', detail: 'DEXA baseline · Puis à 2 ans et 5 ans · Si T-score < –2,5 : biphosphonate (acide zolédronique 4 mg IV/6 mois) ou denosumab' },
      { label: 'Mammographie annuelle controlatérale', detail: 'Dépistage sein controlatéral · Échographie si contexte difficile' },
      { label: 'Fertilité — cryopréservation spermatique', detail: 'AVANT toute chimiothérapie si désir de paternité · Référer CECOS (centre d\'étude et de conservation des œufs et du sperme) · Ne pas retarder la chimio de plus de 2–3 semaines' },
      { label: 'Oncogénétique familiale', detail: 'Test cascade proposé à tous les apparentés 1er degré (fils, filles, frères, sœurs) · Si gBRCA2 : filles — risque cancer du sein 45–65 % → surveillance IRM dès 30 ans' },
    ],
  },
  {
    id: 'psychosocial',
    icon: 'heart',
    title: 'Aspects Psychosociaux',
    items: [
      { label: 'Délai diagnostique souvent prolongé', detail: "Méconnaissance du Cancer du sein chez l'homme par les patients et parfois les soignants · Symptômes attribués à tort à une gynécomastie · Sensibilisation nécessaire", isWarning: true },
      { label: 'Stigmate et isolement', detail: 'Maladie perçue comme "féminine" → impact sur l\'image de soi, la virilité · Groupes de soutien spécifiques rares · Orientation psycho-oncologie systématique' },
      { label: 'Impact professionnel et social', detail: 'Alopécie, fatigue, port d\'un manchon (lymphœdème) → impact visible · Arrêt de travail souvent prolongé · Soutien social à évaluer' },
      { label: 'Soutien psychologique proposé à chaque consultation', detail: 'Psycho-oncologue ou psychiatre si troubles anxio-dépressifs · SSRI compatibles avec tamoxifène (éviter paroxétine et fluoxétine : inhibent CYP2D6 → réduisent efficacité tamoxifène)' },
    ],
  },
];

export default function MaleBreastCancer() {
  const colors = useColors();
  const { t } = useLanguage();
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
              Cancer du Sein Masculin
            </Text>
            <Text style={[s.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              Guide clinique complet · Particularités diagnostiques et thérapeutiques
            </Text>
          </View>
        </View>

        <View style={s.statsRow}>
          {[
            { label: 'des cas', value: '1 %', sub: 'Incidence chez l\'homme', color: ACCENT },
            { label: 'sont RH+', value: '85 %', sub: 'Taux plus élevé / femme', color: '#D64E7B' },
            { label: 'portent gBRCA2', value: '15 %', sub: 'Vs BRCA1 rare', color: '#8B5CF6' },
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
            Inhibiteur d'aromatase SEUL = INSUFFISANT chez l'homme. Toujours associer un agoniste GnRH (goséréline) si IA utilisé. Le tamoxifène reste le traitement hormonal de 1ère intention.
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
            Références : Giordano SH, NEJM 2018 · INCA Référentiel Cancer du sein chez l\'homme 2021 · ESMO Breast Cancer Guidelines 2023 · Gradishar et al., JCO 2022 · Référentiel Marocain ALD39 (2022)
          </Text>
        </View>

        <View style={[s.disclaimerBox, { backgroundColor: colors.muted }]}>
          <Ionicons name="information-circle-outline" size={12} color={colors.mutedForeground} style={{ marginRight: 7, marginTop: 1 }} />
          <Text style={[s.disclaimerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            Données extrapolées en grande partie de la femme — la plupart des essais thérapeutiques en oncologie mammaire excluent ou sous-représentent les hommes. Toute décision doit être validée en RCP.
          </Text>
        </View>

        <TouchableOpacity
          style={[s.backBtn, { borderColor: ACCENT, backgroundColor: ACCENT + '12' }]}
          onPress={() => router.back()}
          activeOpacity={0.8}
        >
          <Ionicons name="arrow-back-outline" size={16} color={ACCENT} style={{ marginRight: 8 }} />
          <Text style={[s.backBtnText, { color: ACCENT, fontFamily: 'Inter-SemiBold' }]}>
            Retour à l'accueil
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
