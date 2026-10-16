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

// Display text lives in tools_data.<id>.{title,subtitle,badge} (fr.ts / en.ts).
const TOOLS = [
  {
    id: "drug-doses",
    route: "/drug-doses",
    color: "#0F766E",
  },
  {
    id: "ctcae-grading",
    route: "/ctcae-grading",
    color: "#DC2626",
  },
  {
    id: "neoadjuvant-response",
    route: "/neoadjuvant-response?caseId=latest",
    color: "#059669",
  },
  {
    id: "recurrence-decision",
    route: "/recurrence-decision",
    color: "#B91C1C",
  },
  {
    id: "dose-calculator",
    route: "/dose-calculator",
    color: "#1A7B6E",
  },
  {
    id: "cdk46-calculator",
    route: "/cdk46-calculator",
    color: "#8B5CF6",
  },
  {
    id: "cdk46-metastatic-calculator",
    route: "/cdk46-metastatic-calculator",
    color: "#F97316",
  },
  {
    id: "her2-metastatic-calculator",
    route: "/her2-metastatic-calculator",
    color: "#0EA5E9",
  },
  {
    id: "tnbc-hub",
    route: "/tnbc-hub",
    color: "#DC2626",
  },
  {
    id: "g8-calculator",
    route: "/g8-calculator",
    color: "#0D9488",
  },
  {
    id: "geriatric-breast-cancer",
    route: "/geriatric-breast-cancer",
    color: "#0D9488",
  },
  {
    id: "pregnancy-breast-cancer",
    route: "/pregnancy-breast-cancer",
    color: "#BE185D",
  },
  {
    id: "bone-metastasis",
    route: "/bone-metastasis",
    color: "#B45309",
  },
  {
    id: "brain-metastasis",
    route: "/brain-metastasis",
    color: "#4F46E5",
  },
  {
    id: "brca-pathway",
    route: "/brca-pathway",
    color: "#D946EF",
  },
  {
    id: "olaparib-calculator",
    route: "/olaparib-calculator",
    color: "#E05A8C",
  },
  {
    id: "capecitabine-calculator",
    route: "/capecitabine-calculator",
    color: "#0EA8A0",
  },
  {
    id: "tdm1-calculator",
    route: "/tdm1-calculator",
    color: "#8B5CF6",
  },
  {
    id: "pembrolizumab-calculator",
    route: "/pembrolizumab-calculator",
    color: "#06B6D4",
  },
  {
    id: "cardiotoxicity",
    route: "/cardiotoxicity",
    color: "#DC2626",
  },
  {
    id: "drug-interactions",
    route: "/drug-interactions",
    color: "#7C3AED",
  },
  {
    id: "radiotherapy",
    route: "/radiotherapy",
    color: "#EA580C",
  },
  {
    id: "followup-surveillance",
    route: "/followup-surveillance",
    color: "#0369A1",
  },
  {
    id: "adverse-effects",
    route: "/adverse-effects",
    color: "#B45309",
  },
  {
    id: "breast-reconstruction",
    route: "/breast-reconstruction",
    color: "#BE185D",
  },
  {
    id: "toxicity",
    route: "/toxicity",
    color: "#D64E7B",
  },
  {
    id: "stage-calculator",
    route: "/stage-calculator",
    color: "#1A7B6E",
  },
  {
    id: "predict-breast",
    route: "/predict-breast",
    externalUrl: "https://breast.v3.predict.cam/",
    color: "#1A7B6E",
  },
  {
    id: "prognosis",
    route: "/prognosis",
    color: "#3B82F6",
  },
  {
    id: "npi-calculator",
    route: "/npi-calculator",
    color: "#6366F1",
  },
  {
    id: "rt-dose-calculator",
    route: "/rt-dose-calculator",
    color: "#EA580C",
  },
  {
    id: "oncology-emergency",
    route: "/oncology-emergency",
    color: "#EF4444",
  },
  {
    id: "quiz",
    route: "/quiz",
    color: "#8B5CF6",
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
