import { Ionicons } from "@expo/vector-icons";
import { Stack } from "expo-router";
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
import { useColors } from "@/hooks/useColors";
import { useOffline } from "@/context/OfflineContext";
import { useLanguage } from "@/context/LanguageContext";

const AC = "#1A7B6E";
const AL = "#1A7B6E12";
const AB = "#1A7B6E30";
const PREDICT_URL = "https://breast.v3.predict.cam/";

const FEATURES = [
  { icon: "stats-chart-outline" as const, text: "Survie globale à 5 et 10 ans selon le profil tumoral" },
  { icon: "flask-outline" as const, text: "Bénéfice estimé de chaque traitement (hormonothérapie, chimiothérapie, trastuzumab, bisphosphonates)" },
  { icon: "people-outline" as const, text: "Calibré sur données Cambridge BCSP + validation internationale" },
  { icon: "shield-checkmark-outline" as const, text: "Algorithme PREDICT v3 · Cambridge Breast Cancer Study Group" },
];

export default function PredictBreastScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const { isOffline } = useOffline();
  const pb = Platform.OS === "web" ? 100 : insets.bottom + 24;

  function openPredict() {
    if (isOffline) {
      Alert.alert(
        t('offline.linkTitle'),
        t('offline.linkMsg'),
        [{ text: t('common.close') }]
      );
      return;
    }
    Linking.openURL(PREDICT_URL).catch(() => {
      Alert.alert(
        "Impossible d'ouvrir le lien",
        "Vérifiez votre connexion internet, puis réessayez.\n\n" + PREDICT_URL,
        [{ text: "OK" }]
      );
    });
  }

  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: t('nav.predict'),
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: AC,
          headerTitleStyle: { fontFamily: "Inter-SemiBold", color: colors.text, fontSize: 14 },
          headerShadowVisible: false,
        }}
      />

      <ScrollView
        contentContainerStyle={[s.scroll, { paddingBottom: pb }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={[s.hero, { backgroundColor: AL, borderColor: AB }]}>
          <View style={[s.heroIcon, { backgroundColor: AC }]}>
            <Ionicons name="stats-chart-outline" size={28} color="#FFF" />
          </View>
          <Text style={[s.heroTitle, { color: AC, fontFamily: "Inter-Bold" }]}>
            PREDICT Breast
          </Text>
          <Text style={[s.heroSub, { color: colors.mutedForeground, fontFamily: "Inter-Regular" }]}>
            Outil pronostique officiel — Cambridge University
          </Text>
          <View style={[s.heroBadge, { backgroundColor: AC + "20", borderColor: AC + "40" }]}>
            <Text style={[s.heroBadgeTxt, { color: AC, fontFamily: "Inter-SemiBold" }]}>
              PREDICT v3 · breast.predict.cam
            </Text>
          </View>
        </View>

        {/* Description card */}
        <View style={[s.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[s.cardHead, { borderBottomColor: colors.border }]}>
            <Ionicons name="information-circle-outline" size={14} color={AC} style={{ marginRight: 7 }} />
            <Text style={[s.cardTitle, { color: AC, fontFamily: "Inter-SemiBold" }]}>
              À propos de PREDICT Breast
            </Text>
          </View>
          <View style={s.cardBody}>
            <Text style={[s.desc, { color: colors.text, fontFamily: "Inter-Regular" }]}>
              PREDICT Breast est l'outil de référence pour estimer le pronostic et le bénéfice thérapeutique après chirurgie d'un cancer du sein invasif. Développé et maintenu par l'Université de Cambridge, il est mis à jour en continu avec les dernières données cliniques.
            </Text>
            {FEATURES.map((f, i) => (
              <View key={i} style={[s.featureRow, { borderTopColor: colors.border }]}>
                <View style={[s.featureIconWrap, { backgroundColor: AL }]}>
                  <Ionicons name={f.icon} size={14} color={AC} />
                </View>
                <Text style={[s.featureTxt, { color: colors.text, fontFamily: "Inter-Regular" }]}>
                  {f.text}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Info note */}
        <View style={[s.noteBox, { backgroundColor: colors.warning + "12", borderColor: colors.warning + "40" }]}>
          <Ionicons name="wifi-outline" size={14} color={colors.warning} style={{ marginTop: 1, marginRight: 8, flexShrink: 0 }} />
          <Text style={[s.noteTxt, { color: colors.mutedForeground, fontFamily: "Inter-Regular" }]}>
            Connexion internet requise. L'outil officiel est hébergé par l'Université de Cambridge et sera ouvert dans votre navigateur.
          </Text>
        </View>

        {/* Launch button */}
        <TouchableOpacity
          style={[s.launchBtn, { backgroundColor: AC }]}
          onPress={openPredict}
          activeOpacity={0.85}
        >
          <Ionicons name="open-outline" size={18} color="#FFF" style={{ marginRight: 10 }} />
          <Text style={[s.launchTxt, { fontFamily: "Inter-Bold" }]}>
            {t('toolScreens.predictOpenBtn')}
          </Text>
        </TouchableOpacity>

        <Text style={[s.urlTxt, { color: colors.mutedForeground, fontFamily: "Inter-Regular" }]}>
          {PREDICT_URL}
        </Text>

        {/* Reference */}
        <View style={[s.refBox, { backgroundColor: colors.muted, borderColor: colors.border }]}>
          <Text style={[s.refTitle, { color: colors.mutedForeground, fontFamily: "Inter-SemiBold" }]}>
            RÉFÉRENCE
          </Text>
          <Text style={[s.refTxt, { color: colors.mutedForeground, fontFamily: "Inter-Regular" }]}>
            Candido dos Reis FJ et al. Individualized prediction of breast cancer survival. Breast Cancer Res. 2017;19(1):58. · Wishart GC et al. PREDICT: a new UK prognostic model. Breast Cancer Res. 2010;12(1):R1.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 },
  scroll: { paddingHorizontal: 16, paddingTop: 16 },

  hero: {
    alignItems: "center",
    borderRadius: 20,
    borderWidth: 1,
    padding: 28,
    marginBottom: 16,
  },
  heroIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  heroTitle: { fontSize: 22, letterSpacing: -0.5, marginBottom: 6 },
  heroSub: { fontSize: 13, textAlign: "center", marginBottom: 12 },
  heroBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
  },
  heroBadgeTxt: { fontSize: 12 },

  card: {
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 12,
    overflow: "hidden",
  },
  cardHead: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  cardTitle: { fontSize: 13 },
  cardBody: { padding: 16 },

  desc: { fontSize: 14, lineHeight: 21, marginBottom: 4 },

  featureRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingTop: 12,
    marginTop: 12,
    borderTopWidth: 1,
  },
  featureIconWrap: {
    width: 26,
    height: 26,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
    flexShrink: 0,
    marginTop: 1,
  },
  featureTxt: { fontSize: 13, lineHeight: 19, flex: 1 },

  noteBox: {
    flexDirection: "row",
    alignItems: "flex-start",
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    marginBottom: 16,
  },
  noteTxt: { fontSize: 12, lineHeight: 18, flex: 1 },

  launchBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    paddingVertical: 16,
    marginBottom: 10,
  },
  launchTxt: { fontSize: 16, color: "#FFF" },

  urlTxt: { fontSize: 11, textAlign: "center", marginBottom: 20 },

  refBox: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
  },
  refTitle: { fontSize: 10, letterSpacing: 1, marginBottom: 6 },
  refTxt: { fontSize: 11, lineHeight: 17 },
});
