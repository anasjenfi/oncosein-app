import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Alert,
  Linking,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import EmergencyFAB from "@/components/EmergencyFAB";
import GlobalSearchModal from "@/components/GlobalSearchModal";
import { MedicalIcon } from "@/components/MedicalIcons";
import { useColors } from "@/hooks/useColors";
import { usePatient } from "@/context/PatientContext";
import { useLanguage } from "@/context/LanguageContext";
import { useOffline } from "@/context/OfflineContext";

const TOOLS = [
  {
    id: "drug-doses",
    route: "/drug-doses",
    color: "#0F766E",
    title: "Référence Doses — Hors Ligne",
    subtitle: "37 agents · Chimio · Anti-HER2 · CDK4/6i · PARP · Immuno · HT · Ciblés · Surveillance · Précautions",
    badge: "Recherche",
  },
  {
    id: "ctcae-grading",
    route: "/ctcae-grading",
    color: "#DC2626",
    title: "Toxicités NCI-CTCAE v6",
    subtitle: "15 toxicités · Grades 1-4 · CTCAE v6.0 (MedDRA 28.0) · Juillet 2025 · Hors ligne",
    badge: "CTCAE v6",
  },
  {
    id: "neoadjuvant-response",
    route: "/neoadjuvant-response?caseId=latest",
    color: "#059669",
    title: "Évaluation Post-Néoadjuvant",
    subtitle: "pCR vs Résidu · T-DM1 · Capécitabine · Pembrolizumab · Olaparib · Abemaciclib · KATHERINE · CREATE-X · KEYNOTE-522 · OlympiA",
    badge: "Post-NAC",
  },
  {
    id: "recurrence-decision",
    route: "/recurrence-decision",
    color: "#B91C1C",
    title: "Récurrence / Métastatique",
    subtitle: "Sous-type · Ligne · 1er/2ème/3ème+ · T-DXd · T-DM1 · CDK4/6i · PARP · Pembro · Endocrine · Chemio",
    badge: "Métastatique",
  },
  {
    id: "dose-calculator",
    route: "/dose-calculator",
    color: "#1A7B6E",
    title: "Calculateur de Doses",
    subtitle: "11 protocoles · BSA Mosteller · Calvert (Carboplatine) · T-DM1 · Olaparib",
    badge: "BSA + CrCl",
  },
  {
    id: "cdk46-calculator",
    route: "/cdk46-calculator",
    color: "#8B5CF6",
    title: "CDK4/6 Inhibiteurs Adjuvants",
    subtitle: "Abemaciclib (monarchE) · Ribociclib (NATALEE) · Éligibilité selon N+, grade, Ki67",
    badge: "RH+/HER2-",
  },
  {
    id: "cdk46-metastatic-calculator",
    route: "/cdk46-metastatic-calculator",
    color: "#F97316",
    title: "CDK4/6 Inhibiteurs Métastatique",
    subtitle: "Palbociclib · Ribociclib · Abemaciclib · OS HR 0,75–0,76 · ESR1 · PIK3CA",
    badge: "Métastatique",
  },
  {
    id: "her2-metastatic-calculator",
    route: "/her2-metastatic-calculator",
    color: "#0EA5E9",
    title: "HER2+/HER2-Low Métastatique",
    subtitle: "CLEOPATRA · DESTINY-Breast03/04 · HER2CLIMB · Tucatinib · Séquence par ligne",
    badge: "HER2+",
  },
  {
    id: "tnbc-hub",
    route: "/tnbc-hub",
    color: "#DC2626",
    title: "Triple Négatif — Hub Thérapeutique",
    subtitle: "KEYNOTE-522 · CREATE-X · ASCENT · DESTINY-Breast06 · Séquence néo/adj/mét",
    badge: "Triple Négatif",
  },
  {
    id: "g8-calculator",
    route: "/g8-calculator",
    color: "#0D9488",
    title: "Score G8 — Calculateur Interactif",
    subtitle: "8 items · Score max 17 · ≤ 14 → EGS complète · SIOG/ESMO Grade A · Bellera 2012",
    badge: "≥ 65 ans",
  },
  {
    id: "geriatric-breast-cancer",
    route: "/geriatric-breast-cancer",
    color: "#0D9488",
    title: "Oncogériatrie — ≥ 60 Ans",
    subtitle: "G8 · EGS · SIOG Fit/Vulnérable/Fragile · Chimio adaptée · G-CSF · ESMO/NCCN 2024",
    badge: "≥ 60 ans",
  },
  {
    id: "pregnancy-breast-cancer",
    route: "/pregnancy-breast-cancer",
    color: "#BE185D",
    title: "Grossesse & Cancer du Sein",
    subtitle: "Agents sûrs T2-T3 · CI absolues · POSITIVE Trial · GnRH agoniste · Fertilité",
    badge: "Grossesse",
  },
  {
    id: "bone-metastasis",
    route: "/bone-metastasis",
    color: "#B45309",
    title: "Métastases Osseuses",
    subtitle: "Mirels · Acide zolédronique · Dénosumab · ONJ · Compression médullaire · Hypercalcémie",
    badge: "MO",
  },
  {
    id: "brain-metastasis",
    route: "/brain-metastasis",
    color: "#4F46E5",
    title: "Métastases Cérébrales",
    subtitle: "SRS vs WBRT · GPA Breast · Tucatinib HER2+ · T-DXd · LMC · Pénétrance BHE",
    badge: "MC",
  },
  {
    id: "brca-pathway",
    route: "/brca-pathway",
    color: "#D946EF",
    title: "Voie BRCA — PARP Inhibiteurs",
    subtitle: "gBRCA1/2 · Olaparib · Talazoparib · Cascade familiale · Risques cumulatifs",
    badge: "gBRCA+",
  },
  {
    id: "olaparib-calculator",
    route: "/olaparib-calculator",
    color: "#E05A8C",
    title: "Olaparib Adjuvant — OlympiA",
    subtitle: "Éligibilité iPARP · gBRCA1/2 · TN et RH+/HER2- · pCR · CPS-EG · pT/pN",
    badge: "gBRCA+",
  },
  {
    id: "capecitabine-calculator",
    route: "/capecitabine-calculator",
    color: "#0EA8A0",
    title: "Capécitabine Post-Néoadjuvant",
    subtitle: "CREATE-X · CBCSG010 · HER2- non-pCR · Dose BSA + ajustement CrCl",
    badge: "non-pCR",
  },
  {
    id: "tdm1-calculator",
    route: "/tdm1-calculator",
    color: "#8B5CF6",
    title: "T-DM1 Adjuvant — KATHERINE",
    subtitle: "HER2+ non-pCR · iDFS HR 0,50 · 14 cycles · Surveillance thrombo/hépato",
    badge: "HER2+",
  },
  {
    id: "pembrolizumab-calculator",
    route: "/pembrolizumab-calculator",
    color: "#06B6D4",
    title: "Pembrolizumab — KEYNOTE-522",
    subtitle: "Triple Négatif stade II–III · pCR 64,8 % · EFS HR 0,63 · OS HR 0,66",
    badge: "Triple Négatif",
  },
  {
    id: "cardiotoxicity",
    route: "/cardiotoxicity",
    color: "#DC2626",
    title: "Cardiotoxicité — Surveillance",
    subtitle: "LVEF · QTcF Fridericia · Ribociclib · T-DXd · Anthracyclines · HFA-ICOS · ESC 2022",
    badge: "LVEF + QTc",
  },
  {
    id: "drug-interactions",
    route: "/drug-interactions",
    color: "#7C3AED",
    title: "Interactions Médicamenteuses",
    subtitle: "CYP3A4 CDK4/6i · CYP2D6 Tamoxifène · QTc · Antifongiques · Antiépileptiques",
    badge: "CYP3A4/2D6",
  },
  {
    id: "radiotherapy",
    route: "/radiotherapy",
    color: "#EA580C",
    title: "Radiothérapie du Sein",
    subtitle: "FAST-Forward 26 Gy · START B · PMRT · Post-NAC · Boost · OAR · DIBH",
    badge: "RT",
  },
  {
    id: "followup-surveillance",
    route: "/followup-surveillance",
    color: "#0369A1",
    title: "Surveillance Post-Traitement",
    subtitle: "Calendrier par sous-type · HT prolongée MA.17R/ATLAS · Signaux alarme · Nutrition",
    badge: "Suivi",
  },
  {
    id: "adverse-effects",
    route: "/adverse-effects",
    color: "#B45309",
    title: "Effets Indésirables Ciblés",
    subtitle: "CDK4/6i · HT ostéoporose · T-DXd ILD · Pembro irAE · NCI-CTCAE v6",
    badge: "Par agent",
  },
  {
    id: "breast-reconstruction",
    route: "/breast-reconstruction",
    color: "#BE185D",
    title: "Reconstruction Mammaire",
    subtitle: "Immédiate vs différée · Implant vs DIEP/TRAM · Oncoplastie Gr I–IV · RT impact",
    badge: "Chirurgie",
  },
  {
    id: "toxicity",
    route: "/toxicity",
    color: "#D64E7B",
    title: "Suivi de Toxicité",
    subtitle: "9 agents · Schéma de surveillance · NCI-CTCAE · Cardiaque, osseux, hématologique",
    badge: "Par traitement",
  },
  {
    id: "stage-calculator",
    route: "/stage-calculator",
    color: "#1A7B6E",
    title: "Classificateur de Stade TNM",
    subtitle: "AJCC 8e éd. · T+N+M → Stade I–IV automatique · Survie 5 ans · NCCN/ESMO",
    badge: "AJCC Stade",
  },
  {
    id: "predict-breast",
    route: "/predict-breast",
    externalUrl: "https://breast.v3.predict.cam/",
    color: "#1A7B6E",
    title: "PREDICT Breast v3",
    subtitle: "Pronostic 5 et 10 ans · Bénéfice thérapeutique · Cambridge BCSP · SG / SSP",
    badge: "PREDICT",
  },
  {
    id: "prognosis",
    route: "/prognosis",
    color: "#3B82F6",
    title: "Estimateur de Pronostic",
    subtitle: "SG et SSP à 5 et 10 ans selon stade et sous-type moléculaire · Données SEER / EBCTCG",
    badge: "5-yr / 10-yr",
  },
  {
    id: "npi-calculator",
    route: "/npi-calculator",
    color: "#6366F1",
    title: "NPI — Nottingham Prognostic Index",
    subtitle: "Taille + Grade + Ganglions · 4 groupes pronostiques · SG à 5 ans",
    badge: "NPI",
  },
  {
    id: "rt-dose-calculator",
    route: "/rt-dose-calculator",
    color: "#EA580C",
    title: "RT — Protocoles & Doses OAR",
    subtitle: "6 protocoles · FAST-Forward · START B · PMRT · Dose OAR · BED · Alertes",
    badge: "RT dosimétrie",
  },
  {
    id: "oncology-emergency",
    route: "/oncology-emergency",
    color: "#EF4444",
    title: "Urgences Oncologiques",
    subtitle: "SMC · Hypercalcémie · Effusion pleurale · TVP · Neutropénie fébrile · Tamponnade",
    badge: "Urgences",
  },
  {
    id: "quiz",
    route: "/quiz",
    color: "#8B5CF6",
    title: "Quiz Clinique",
    subtitle: "15 questions · Guidelines ESMO/NCCN · Score · Explications détaillées",
    badge: "Formation",
  },
] as const;

export default function ToolsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { favorites, toggleFavorite, isFavorite, trackRecent } = usePatient();
  const { t } = useLanguage();
  const { isOffline } = useOffline();
  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const favTools = TOOLS.filter((tool) => favorites.includes(tool.id));
  const [searchOpen, setSearchOpen] = React.useState(false);

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingTop: topPad + 16, paddingBottom: 100 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={[styles.headerSection, { justifyContent: 'space-between' }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
            <View style={[styles.logoRing, { backgroundColor: "#1A7B6E18", borderColor: "#1A7B6E40", borderWidth: 1 }]}>
              <Ionicons name="construct-outline" size={22} color="#1A7B6E" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.title, { color: colors.text, fontFamily: "Inter-Bold" }]}>
                {t('tabs.tools')}
              </Text>
              <Text style={[styles.subtitle, { color: colors.mutedForeground, fontFamily: "Inter-Regular" }]}>
                {t('tools.sectionLabel')}
              </Text>
            </View>
          </View>
          <TouchableOpacity
            style={[styles.searchBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => setSearchOpen(true)}
            activeOpacity={0.7}
          >
            <Ionicons name="search-outline" size={18} color={colors.mutedForeground} />
          </TouchableOpacity>
        </View>

        {favTools.length > 0 && (
          <>
            <Text style={[styles.sectionLabel, { color: colors.mutedForeground, fontFamily: "Inter-Medium" }]}>
              ⭐ {t('tools.favorites')}
            </Text>
            <View style={[styles.favGrid, { marginBottom: 20 }]}>
              {favTools.map((tool) => {
                const toolTitle = t(`tools_data.${tool.id}.title`);
                return (
                  <TouchableOpacity
                    key={tool.id}
                    style={[styles.favCard, { backgroundColor: colors.card, borderColor: tool.color + '40', borderWidth: 1 }]}
                    onPress={() => router.push(tool.route as any)}
                    activeOpacity={0.78}
                  >
                    <MedicalIcon id={tool.id} color={tool.color} size={22} />
                    <Text style={[styles.favLabel, { color: colors.text, fontFamily: "Inter-Medium" }]} numberOfLines={2}>
                      {toolTitle.split(' — ')[0].split(' · ')[0]}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </>
        )}

        <Text style={[styles.sectionLabel, { color: colors.mutedForeground, fontFamily: "Inter-Medium" }]}>
          {t('tools.sectionLabel')}
        </Text>

        {TOOLS.map((tool, i) => {
          const fav = isFavorite(tool.id);
          const toolTitle = t(`tools_data.${tool.id}.title`);
          const toolSubtitle = t(`tools_data.${tool.id}.subtitle`);
          const toolBadge = t(`tools_data.${tool.id}.badge`);
          return (
            <TouchableOpacity
              key={tool.id}
              style={[
                styles.toolCard,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                  marginBottom: i < TOOLS.length - 1 ? 10 : 20,
                },
              ]}
              onPress={() => {
                if ("externalUrl" in tool && (tool as any).externalUrl) {
                  if (isOffline) {
                    Alert.alert(
                      t('offline.linkTitle'),
                      t('offline.linkMsg'),
                      [{ text: t('common.close') }]
                    );
                    return;
                  }
                  trackRecent(tool.route);
                  Linking.openURL((tool as any).externalUrl);
                } else {
                  trackRecent(tool.route);
                  router.push(tool.route as any);
                }
              }}
              activeOpacity={0.78}
            >
              <View style={[styles.cardIconWrap, { backgroundColor: tool.color + "18" }]}>
                <MedicalIcon id={tool.id} color={tool.color} size={28} />
              </View>

              <View style={{ flex: 1, minWidth: 0 }}>
                <View style={styles.cardTitleRow}>
                  <Text
                    style={[styles.cardTitle, { color: colors.text, fontFamily: "Inter-SemiBold" }]}
                    numberOfLines={1}
                  >
                    {toolTitle}
                  </Text>
                </View>
                <View style={[styles.badge, { backgroundColor: tool.color + "18" }]}>
                  <Text style={[styles.badgeText, { color: tool.color, fontFamily: "Inter-SemiBold" }]}>
                    {toolBadge}
                  </Text>
                </View>
                <Text
                  style={[styles.cardSub, { color: colors.mutedForeground, fontFamily: "Inter-Regular" }]}
                  numberOfLines={2}
                >
                  {toolSubtitle}
                </Text>
              </View>

              <View style={{ alignItems: 'center' }}>
                <TouchableOpacity
                  onPress={(e) => { e.stopPropagation(); toggleFavorite(tool.id); }}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  style={{ marginBottom: 4 }}
                >
                  <Ionicons name={fav ? "star" : "star-outline"} size={16} color={fav ? "#F59E0B" : colors.mutedForeground} />
                </TouchableOpacity>
                <Ionicons
                  name={"externalUrl" in tool && tool.externalUrl ? "open-outline" : "chevron-forward"}
                  size={16}
                  color={colors.mutedForeground}
                  style={{ marginLeft: 8, flexShrink: 0 }}
                />
              </View>
            </TouchableOpacity>
          );
        })}

        <View
          style={[
            styles.disclaimerBox,
            { backgroundColor: colors.warning + "12", borderColor: colors.warning + "40", borderWidth: 1 },
          ]}
        >
          <Ionicons name="warning-outline" size={14} color={colors.warning} style={{ marginTop: 1, marginRight: 8 }} />
          <Text style={[styles.disclaimer, { color: colors.mutedForeground, fontFamily: "Inter-Regular" }]}>
            {t('tools.disclaimer')}
          </Text>
        </View>
      </ScrollView>

      {/* Global search overlay */}
      <GlobalSearchModal visible={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Emergency quick-access button */}
      <EmergencyFAB bottomOffset={Platform.OS === 'ios' ? insets.bottom : 0} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { paddingHorizontal: 16 },
  headerSection: { flexDirection: "row", alignItems: "center", marginBottom: 22, justifyContent: 'space-between' },
  searchBtn: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center', borderWidth: 1, marginLeft: 8, flexShrink: 0 },
  logoRing: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  title: { fontSize: 24, letterSpacing: -0.5 },
  subtitle: { fontSize: 12, marginTop: 2 },
  sectionLabel: { fontSize: 11, letterSpacing: 1, marginBottom: 12 },
  toolCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
  },
  cardIconWrap: {
    width: 54,
    height: 54,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13,
    flexShrink: 0,
  },
  cardTitleRow: { flexDirection: "row", alignItems: "center", marginBottom: 3 },
  cardTitle: { fontSize: 14, flex: 1 },
  badge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 8,
    alignSelf: "flex-start",
    marginBottom: 4,
  },
  badgeText: { fontSize: 10 },
  cardSub: { fontSize: 11, lineHeight: 16 },
  favGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  favCard: { width: '47%', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 8, borderRadius: 14 },
  favLabel: { fontSize: 11, textAlign: 'center', marginTop: 6, lineHeight: 15 },
  disclaimerBox: { flexDirection: "row", padding: 12, borderRadius: 12, alignItems: "flex-start" },
  disclaimer: { flex: 1, fontSize: 11, lineHeight: 16 },
});
