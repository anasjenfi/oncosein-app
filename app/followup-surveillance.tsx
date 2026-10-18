import { Ionicons } from "@expo/vector-icons";
import { Stack, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/useColors";
import { useLanguage } from "@/context/LanguageContext";

const AC = "#0369A1";
const AL = "#0369A112";
const AB = "#0369A130";

const TABS = ["Calendrier", "HT & Agents", "Signaux", "Mode de vie"] as const;
type Tab = (typeof TABS)[number];
// TABS values are discriminants; their labels are localized here.
const TAB_LABEL_KEYS: Record<Tab, string> = {
  Calendrier: "followup.tabs.calendar",
  "HT & Agents": "followup.tabs.agents",
  Signaux: "followup.tabs.signals",
  "Mode de vie": "followup.tabs.lifestyle",
};

function SCard({
  title,
  icon,
  children,
}: {
  title: string;
  icon: string;
  children: React.ReactNode;
}) {
  const colors = useColors();
  return (
    <View style={[s.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={[s.cardHead, { borderBottomColor: colors.border }]}>
        <Ionicons name={icon as any} size={13} color={AC} style={{ marginRight: 7 }} />
        <Text style={[s.cardTitle, { color: AC, fontFamily: "Inter-SemiBold" }]}>{title}</Text>
      </View>
      <View style={s.cardBody}>{children}</View>
    </View>
  );
}

function Alert({
  text,
  level = "info",
}: {
  text: string;
  level?: "warn" | "info" | "red" | "green";
}) {
  const colors = useColors();
  const c =
    level === "red"
      ? "#EF4444"
      : level === "warn"
      ? "#F59E0B"
      : level === "green"
      ? "#16A34A"
      : AC;
  const icon =
    level === "red" ? "warning-outline" : level === "green" ? "checkmark-circle-outline" : "info";
  return (
    <View style={[s.alert, { backgroundColor: c + "12", borderColor: c + "30" }]}>
      <Ionicons name={icon as any} size={13} color={c} style={{ marginRight: 8, marginTop: 1 }} />
      <Text style={[s.alertTxt, { color: colors.text, fontFamily: "Inter-Regular" }]}>{text}</Text>
    </View>
  );
}

function Bullet({ text, color }: { text: string; color?: string }) {
  const colors = useColors();
  return (
    <View style={s.bullet}>
      <View style={[s.dot, { backgroundColor: color ?? AC }]} />
      <Text style={[s.bulletTxt, { color: colors.text, fontFamily: "Inter-Regular" }]}>{text}</Text>
    </View>
  );
}

function Row({
  label,
  value,
  labelColor,
  small,
}: {
  label: string;
  value: string;
  labelColor?: string;
  small?: boolean;
}) {
  const colors = useColors();
  return (
    <View style={[s.row, { borderBottomColor: colors.border }]}>
      <Text
        style={[
          s.rowLabel,
          { color: labelColor ?? AC, fontFamily: "Inter-Bold", fontSize: small ? 10 : 11 },
        ]}
      >
        {label}
      </Text>
      <Text
        style={[
          s.rowValue,
          { color: colors.text, fontFamily: "Inter-Regular", fontSize: small ? 11 : 11 },
        ]}
      >
        {value}
      </Text>
    </View>
  );
}

function AgentBlock({
  agent,
  color,
  duration,
  items,
}: {
  agent: string;
  color: string;
  duration: string;
  items: string[];
}) {
  const colors = useColors();
  return (
    <View
      style={[
        s.agentBlock,
        { borderLeftColor: color, backgroundColor: color + "08" },
      ]}
    >
      <View style={s.agentHeader}>
        <Text style={[s.agentName, { color, fontFamily: "Inter-Bold" }]}>{agent}</Text>
        <View style={[s.agentBadge, { backgroundColor: color + "20" }]}>
          <Text style={[s.agentBadgeTxt, { color, fontFamily: "Inter-SemiBold" }]}>{duration}</Text>
        </View>
      </View>
      {items.map((item, i) => (
        <View key={i} style={s.bullet}>
          <View style={[s.dot, { backgroundColor: color }]} />
          <Text style={[s.bulletTxt, { color: colors.text, fontFamily: "Inter-Regular" }]}>
            {item}
          </Text>
        </View>
      ))}
    </View>
  );
}

export default function FollowupScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("Calendrier");
  const bp = Platform.OS === "web" ? 100 : insets.bottom + 20;

  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: t('nav.followup'),
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: AC,
          headerTitleStyle: {
            fontFamily: "Inter-SemiBold",
            color: colors.text,
            fontSize: 14,
          },
          headerShadowVisible: false,
        }}
      />

      <ScrollView
        contentContainerStyle={[s.scroll, { paddingBottom: bp }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={[s.hero, { backgroundColor: AL, borderColor: AB }]}>
          <View style={[s.heroIcon, { backgroundColor: AC }]}>
            <Ionicons name="calendar-outline" size={20} color="#FFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[s.heroTitle, { color: AC, fontFamily: "Inter-Bold" }]}>
              {t('followup.ui.surveillancePostTraitement')}
            </Text>
            <Text style={[s.heroSub, { color: colors.mutedForeground, fontFamily: "Inter-Regular" }]}>
              ESMO 2023 · SENORIF 2025-2026 · monarchE · OlympiA · KEYNOTE-522 · MA.17R · ATLAS
            </Text>
          </View>
        </View>

        {/* Tab bar */}
        <View style={[s.tabBar, { backgroundColor: colors.muted }]}>
          {TABS.map((tb) => (
            <TouchableOpacity
              key={tb}
              style={[s.tabBtn, tab === tb && { backgroundColor: colors.card }]}
              onPress={() => setTab(tb)}
              activeOpacity={0.75}
            >
              <Text
                style={[
                  s.tabTxt,
                  {
                    color: tab === tb ? AC : colors.mutedForeground,
                    fontFamily: tab === tb ? "Inter-Bold" : "Inter-Medium",
                  },
                ]}
              >
                {t(TAB_LABEL_KEYS[tb])}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ─── TAB 1: CALENDRIER ──────────────────────────────────────── */}
        {tab === "Calendrier" && (
          <>
            <Alert
              text={t('followup.ui.scannerScintigraphiePetScan')}
              level="warn"
            />

            <SCard title={t('followup.ui.consultationsDeSuiviRythme')} icon="calendar">
              <View style={[s.tableHead, { backgroundColor: colors.muted }]}>
                <Text style={[s.th, { color: colors.mutedForeground, fontFamily: "Inter-SemiBold", flex: 1 }]}>{t('followup.ui.periode')}</Text>
                <Text style={[s.th, { color: colors.mutedForeground, fontFamily: "Inter-SemiBold", flex: 2 }]}>{t('followup.ui.modalites')}</Text>
              </View>
              {[
                [
                  t('followup.ui.annees15'),
                  t('followup.ui.tousLes36'),
                ],
                [
                  t('followup.ui.apres5Ans'),
                  t('followup.ui.annuelAVieMedecin'),
                ],
                [
                  t('followup.ui.rcpObligatoire'),
                  t('followup.ui.siSuspicionDeRechute'),
                ],
              ].map(([period, freq], i) => (
                <View
                  key={i}
                  style={[
                    s.tableRow,
                    { borderBottomColor: colors.border },
                    i % 2 === 0 ? { backgroundColor: colors.muted + "40" } : {},
                  ]}
                >
                  <Text style={[s.td, { color: AC, fontFamily: "Inter-Bold", flex: 1 }]}>{period}</Text>
                  <Text style={[s.td, { color: colors.text, fontFamily: "Inter-Regular", flex: 2, lineHeight: 16 }]}>
                    {freq}
                  </Text>
                </View>
              ))}
            </SCard>

            <SCard title={t('followup.ui.imagerieMammaireSenoref2026')} icon="image">
              <Bullet
                text={t('followup.ui.seinConserveBcs1re')}
                color="#16A34A"
              />
              <Bullet
                text={t('followup.ui.postMastectomieMammographieAnnuelle')}
                color="#16A34A"
              />
              <Bullet
                text={t('followup.ui.irmMammaireIndicationsMutation')}
                color="#F59E0B"
              />
              <Bullet
                text={t('followup.ui.pasDEchographieAxillaire')}
                color="#EF4444"
              />
            </SCard>

            <SCard title={t('followup.ui.bilansBiologiquesCiblesPar')} icon="pulse-outline">
              <Alert
                text={t('followup.ui.aucunBilanBiologiqueDe')}
                level="info"
              />
              {[
                {
                  label: "Abemaciclib (monarchE)",
                  color: "#8B5CF6",
                  items: [
                    t('followup.ui.nfsJ1c1J1c2J1c3'),
                    t('followup.ui.asatAlatChaqueCycle'),
                  ],
                },
                {
                  label: "Olaparib (OlympiA)",
                  color: "#E05A8C",
                  items: [
                    t('followup.ui.nfsMensuelAnemieThrombopenie'),
                    t('followup.ui.creatinineBaselineArretSi'),
                  ],
                },
                {
                  label: "Trastuzumab / Pertuzumab",
                  color: "#0EA5E9",
                  items: [
                    t('followup.ui.lvefEchocardiographieAvantTraitement'),
                    t('followup.ui.arretSiBaisseLvef'),
                  ],
                },
                {
                  label: "T-DM1 / T-DXd",
                  color: "#7C3AED",
                  items: [
                    t('followup.ui.bilanHepatiqueChaqueCycle'),
                    t('followup.ui.nfsThrombopenieTdmThoracique'),
                  ],
                },
                {
                  label: "Pembrolizumab (KEYNOTE-522)",
                  color: "#06B6D4",
                  items: [
                    t('followup.ui.tshGlycemieCortisolChaque'),
                    t('followup.ui.nfsAsatAlatChaque'),
                  ],
                },
                {
                  label: t('followup.ui.inhibiteursDAromatase'),
                  color: "#F59E0B",
                  items: [
                    t('followup.ui.dxaOsteodensitometrieAvantInitiation'),
                    t('followup.ui.bilanLipidiqueAnastrozoleLetrozole'),
                  ],
                },
              ].map((b, i) => (
                <View
                  key={i}
                  style={[
                    s.bioBlock,
                    { borderLeftColor: b.color, backgroundColor: b.color + "08" },
                  ]}
                >
                  <Text style={[s.bioLabel, { color: b.color, fontFamily: "Inter-Bold" }]}>
                    {b.label}
                  </Text>
                  {b.items.map((item, j) => (
                    <View key={j} style={s.bullet}>
                      <View style={[s.dot, { backgroundColor: b.color }]} />
                      <Text style={[s.bulletTxt, { color: colors.text, fontFamily: "Inter-Regular" }]}>
                        {item}
                      </Text>
                    </View>
                  ))}
                </View>
              ))}
            </SCard>

            <SCard title={t('followup.ui.surveillanceParSousType')} icon="layers">
              {[
                {
                  sub: t('followup.ui.luminalARhHer2'),
                  color: "#16A34A",
                  items: [
                    t('followup.ui.hormonotherapie510Ans'),
                    t('followup.ui.dxaSiInhibiteurD'),
                    t('followup.ui.bilanLipidiqueSiAnastrozole'),
                    t('followup.ui.pasDeBilanBiologique'),
                  ],
                },
                {
                  sub: t('followup.ui.luminalBRhHer2'),
                  color: "#F59E0B",
                  items: [
                    t('followup.ui.lvefQ3MoisPendant'),
                    t('followup.ui.nfsAsatAlatSi'),
                    t('followup.ui.htProlongeeReevaluationRisque'),
                  ],
                },
                {
                  sub: t('followup.ui.her2RhAdjuvant'),
                  color: "#8B5CF6",
                  items: [
                    t('followup.ui.lvefQ3MoisPendant2'),
                    t('followup.ui.tDxdAdjuvantSi'),
                    t('followup.ui.bilanHepatiqueQCycle'),
                    t('followup.ui.examenNeurologiqueSiAntecedent'),
                  ],
                },
                {
                  sub: t('followup.ui.tripleNegatifTnbc'),
                  color: "#EF4444",
                  items: [
                    t('followup.ui.rechutePrecoce6070'),
                    t('followup.ui.testBrca12Germinal'),
                    t('followup.ui.siPembrolizumabAdjuvantTsh'),
                    t('followup.ui.capecitabinePostNeoadjCreate'),
                  ],
                },
                {
                  sub: t('followup.ui.mutationBrca12Gbrca'),
                  color: "#D946EF",
                  items: [
                    t('followup.ui.irmMammaireAnnuelleMammographie'),
                    t('followup.ui.olaparibOlympiaNfsMensuelle'),
                    t('followup.ui.discussionProphylaxieSalpingoOvariectomie'),
                    t('followup.ui.cascadeGenetiqueFamilialeInformer'),
                  ],
                },
              ].map((r, i) => (
                <View
                  key={i}
                  style={[
                    s.subtypeBlock,
                    {
                      borderLeftColor: r.color,
                      borderLeftWidth: 3,
                      backgroundColor: r.color + "08",
                      marginBottom: 10,
                      borderRadius: 10,
                      padding: 12,
                    },
                  ]}
                >
                  <Text style={[s.subtypeTitle, { color: r.color, fontFamily: "Inter-Bold" }]}>
                    {r.sub}
                  </Text>
                  {r.items.map((item, j) => (
                    <View key={j} style={s.bullet}>
                      <View style={[s.dot, { backgroundColor: r.color }]} />
                      <Text style={[s.bulletTxt, { color: colors.text, fontFamily: "Inter-Regular" }]}>
                        {item}
                      </Text>
                    </View>
                  ))}
                </View>
              ))}
            </SCard>
          </>
        )}

        {/* ─── TAB 2: HT & AGENTS ─────────────────────────────────────── */}
        {tab === "HT & Agents" && (
          <>
            <Alert
              text={t('followup.ui.laDureeOptimaleDe')}
              level="info"
            />

            <SCard title={t('followup.ui.essaisCliniquesDureeOptimale')} icon="time-outline">
              {[
                {
                  trial: t('followup.ui.atlasTamoxifene10Vs'),
                  result: t('followup.ui.csmHr083'),
                  color: "#16A34A",
                },
                {
                  trial: t('followup.ui.attomTamoxifene10Vs'),
                  result: t('followup.ui.rechuteRr085'),
                  color: "#16A34A",
                },
                {
                  trial: t('followup.ui.ma17rLetrozoleEtendu'),
                  result: t('followup.ui.dfsHr066'),
                  color: "#F59E0B",
                },
                {
                  trial: t('followup.ui.dataAnastrozole6Vs'),
                  result: t('followup.ui.dfsHr079'),
                  color: "#F59E0B",
                },
                {
                  trial: t('followup.ui.idealLetrozoleAnastrozole5'),
                  result: t('followup.ui.pasDeDifferenceSignificative'),
                  color: "#6B7280",
                },
                {
                  trial: t('followup.ui.later2Letrozole5'),
                  result: t('followup.ui.resultatsPreliminairesReductionRechutes'),
                  color: "#8B5CF6",
                },
              ].map((r, i) => (
                <View key={i} style={[s.trialRow, { borderBottomColor: colors.border }]}>
                  <View style={[s.trialBadge, { backgroundColor: r.color + "18" }]}>
                    <Text style={[s.trialName, { color: r.color, fontFamily: "Inter-Bold" }]}>{r.trial}</Text>
                  </View>
                  <Text style={[s.trialResult, { color: colors.text, fontFamily: "Inter-Regular" }]}>{r.result}</Text>
                </View>
              ))}
            </SCard>

            <SCard title={t('followup.ui.strategieParProfilDe')} icon="git-branch">
              {[
                {
                  profil: t('followup.ui.n0GradeIPt1a'),
                  strat: t('followup.ui.k5AnsTamoxifeneOu'),
                  color: "#16A34A",
                },
                {
                  profil: t('followup.ui.n0GradeIiIii'),
                  strat: t('followup.ui.k5AnsReevaluationExtension'),
                  color: "#F59E0B",
                },
                {
                  profil: t('followup.ui.pn13Ganglions'),
                  strat: t('followup.ui.extensionA710'),
                  color: "#F97316",
                },
                {
                  profil: t('followup.ui.pn4Ganglions'),
                  strat: t('followup.ui.k10AnsDHormonotherapie'),
                  color: "#EF4444",
                },
                {
                  profil: t('followup.ui.premenopauseeEnCoursDe'),
                  strat: t('followup.ui.switchTamoxifeneIaApres'),
                  color: "#8B5CF6",
                },
                {
                  profil: t('followup.ui.desirDeGrossessePositive'),
                  strat: t('followup.ui.interruptionTemporaireHt18'),
                  color: "#BE185D",
                },
              ].map((r, i) => (
                <View key={i} style={[s.profRow, { borderBottomColor: colors.border }]}>
                  <Text style={[s.profLabel, { color: colors.text, fontFamily: "Inter-SemiBold" }]}>{r.profil}</Text>
                  <Text style={[s.profStrat, { color: r.color, fontFamily: "Inter-Medium" }]}>{r.strat}</Text>
                </View>
              ))}
            </SCard>

            <SCard title={t('followup.ui.surveillanceSousInhibiteursD')} icon="shield">
              <Bullet text={t('followup.ui.dxaOsteodensitometrieAvantInitiation2')} color={AC} />
              <Bullet text={t('followup.ui.tScore1Surveillance')} color="#16A34A" />
              <Bullet
                text={t('followup.ui.tScore1A')}
                color="#F59E0B"
              />
              <Bullet
                text={t('followup.ui.tScore25')}
                color="#EF4444"
              />
              <Bullet
                text={t('followup.ui.arthralgies4050Des')}
                color="#F97316"
              />
              <Bullet
                text={t('followup.ui.bilanLipidiqueAnastrozoleEt')}
                color="#F59E0B"
              />
              <Bullet
                text={t('followup.ui.bouffeesDeChaleurSeveres')}
                color={AC}
              />
            </SCard>

            <SCard title={t('followup.ui.agentsAdjuvantsRecentsProtocoles')} icon="pulse-outline">
              <AgentBlock
                agent={t('followup.ui.abemaciclibMonarcheRhHer2')}
                color="#8B5CF6"
                duration={t('followup.ui.k2Ans')}
                items={[
                  t('followup.ui.nfsJ1c1J1c2J1c32'),
                  t('followup.ui.asatAlatAvantChaque'),
                  t('followup.ui.diarrheesGrade2Loperamide'),
                  t('followup.ui.emboliePulmonaireRare2'),
                  t('followup.ui.neutraliteSurLvefPas'),
                ]}
              />
              <AgentBlock
                agent={t('followup.ui.olaparibOlympiaGbrca12')}
                color="#E05A8C"
                duration="1 an"
                items={[
                  t('followup.ui.nfsAvantTraitementPuis'),
                  t('followup.ui.siAnemieGrade3'),
                  t('followup.ui.creatinineDfgBaselineElevation'),
                  t('followup.ui.pasDeSurveillanceCardiaque'),
                  t('followup.ui.mdsLmaTresRare'),
                ]}
              />
              <AgentBlock
                agent={t('followup.ui.pembrolizumabKeynote522Triple')}
                color="#06B6D4"
                duration="1 an"
                items={[
                  t('followup.ui.nfsAsatAlatCreatinine'),
                  t('followup.ui.tshHypothyroidieIrae10'),
                  t('followup.ui.glycemieAJeunDiabete'),
                  t('followup.ui.cortisolMatinalSiAsthenie'),
                  t('followup.ui.toxicitePulmonairePneumopathieIrae'),
                  t('followup.ui.toxiciteCutaneeGrade3'),
                ]}
              />
              <AgentBlock
                agent={t('followup.ui.tDm1KatherineHer2')}
                color="#0EA5E9"
                duration="14 cycles"
                items={[
                  t('followup.ui.nfsThrombopenieAvantChaque'),
                  t('followup.ui.asatAlatAvantChaque2'),
                  t('followup.ui.lvefAvantCycle1'),
                  t('followup.ui.neuropathiePeripheriqueGrade3'),
                ]}
              />
            </SCard>
          </>
        )}

        {/* ─── TAB 3: SIGNAUX ─────────────────────────────────────────── */}
        {tab === "Signaux" && (
          <>
            <Alert
              text={t('followup.ui.toutSigneDAlarme')}
              level="red"
            />

            <SCard title={t('followup.ui.rechuteLocaleSignesD')} icon="warning-outline">
              {[
                {
                  sig: t('followup.ui.masseOuIndurationNouvelle'),
                  urgence: t('followup.ui.urgence'),
                  color: "#EF4444",
                },
                {
                  sig: t('followup.ui.modificationCutaneeErythemeLocalise'),
                  urgence: t('followup.ui.urgence'),
                  color: "#EF4444",
                },
                {
                  sig: t('followup.ui.adenopathieAxillaireSusOu'),
                  urgence: "Urgent",
                  color: "#EF4444",
                },
                {
                  sig: t('followup.ui.retractionOuAsymetrieMamelonnaire'),
                  urgence: "Urgent",
                  color: "#F97316",
                },
                {
                  sig: t('followup.ui.ecoulementMamelonnaireUnilateralSero'),
                  urgence: "Semi-urgent",
                  color: "#F59E0B",
                },
              ].map((r, i) => (
                <View key={i} style={[s.sigRow, { borderBottomColor: colors.border }]}>
                  <View style={[s.sigBadge, { backgroundColor: r.color + "15" }]}>
                    <Text style={[s.sigBadgeTxt, { color: r.color, fontFamily: "Inter-Bold" }]}>
                      {r.urgence}
                    </Text>
                  </View>
                  <Text style={[s.sigTxt, { color: colors.text, fontFamily: "Inter-Regular" }]}>{r.sig}</Text>
                </View>
              ))}
            </SCard>

            <SCard title={t('followup.ui.rechuteMetastatiqueSignesD')} icon="alert-circle-outline">
              {[
                {
                  sig: t('followup.ui.douleurOsseusePersistanteEt'),
                  loc: "Os",
                  color: "#B45309",
                },
                {
                  sig: t('followup.ui.dyspneeProgressiveDEffort'),
                  loc: t('followup.ui.poumon'),
                  color: "#0EA5E9",
                },
                {
                  sig: t('followup.ui.cephaleesPersistantesInhabituellesTroubles'),
                  loc: t('followup.ui.cerveau'),
                  color: "#4F46E5",
                },
                {
                  sig: t('followup.ui.hepatomegalieDouloureuseDouleurHypochondre'),
                  loc: t('followup.ui.foie'),
                  color: "#D97706",
                },
                {
                  sig: t('followup.ui.asthenieMajeureInexpliqueeAmaigrissement'),
                  loc: t('followup.ui.systemique'),
                  color: "#EF4444",
                },
                {
                  sig: t('followup.ui.polyuriePolydipsieConfusionNausees'),
                  loc: "Ca²⁺",
                  color: "#F59E0B",
                },
                {
                  sig: t('followup.ui.compressionMedullaireDouleurRachidienne'),
                  loc: t('followup.ui.moelle'),
                  color: "#DC2626",
                },
              ].map((r, i) => (
                <View key={i} style={[s.sigRow, { borderBottomColor: colors.border }]}>
                  <View style={[s.sigBadge, { backgroundColor: r.color + "15", minWidth: 62 }]}>
                    <Text style={[s.sigBadgeTxt, { color: r.color, fontFamily: "Inter-Bold" }]}>{r.loc}</Text>
                  </View>
                  <Text style={[s.sigTxt, { color: colors.text, fontFamily: "Inter-Regular" }]}>{r.sig}</Text>
                </View>
              ))}
            </SCard>

            <SCard title={t('followup.ui.toxicitesTardivesSurveillanceSpecifique')} icon="time-outline">
              <Alert
                text={t('followup.ui.cesEffetsPeuventSurvenir')}
                level="warn"
              />
              <Bullet
                text={t('followup.ui.lymphoedemeDuMembreSuperieur')}
                color="#F59E0B"
              />
              <Bullet
                text={t('followup.ui.cardiotoxiciteTardiveAnthracyclinesCardiomyopathie')}
                color="#EF4444"
              />
              <Bullet
                text={t('followup.ui.osteoporoseSousIaFractures')}
                color="#B45309"
              />
              <Bullet
                text={t('followup.ui.leucemieMyeloideAigueLma')}
                color="#EF4444"
              />
              <Bullet
                text={t('followup.ui.fibrosePulmonairePostRt')}
                color="#0EA5E9"
              />
              <Bullet
                text={t('followup.ui.plexopathieBrachialePostRt')}
                color="#F97316"
              />
              <Bullet
                text={t('followup.ui.ildTDxdPembrolizumab')}
                color="#7C3AED"
              />
              <Bullet
                text={t('followup.ui.troublesCognitifsPostChimiotherapie')}
                color="#6B7280"
              />
            </SCard>

            <SCard title={t('followup.ui.urgencesOncologiquesConduiteA')} icon="flash-outline">
              {[
                {
                  urgence: t('followup.ui.hypercalcemie3MmolL'),
                  ctat: t('followup.ui.hyperhydratation34L'),
                  color: "#F59E0B",
                },
                {
                  urgence: t('followup.ui.compressionMedullaire'),
                  ctat: t('followup.ui.dexamethasone10MgIv'),
                  color: "#EF4444",
                },
                {
                  urgence: t('followup.ui.hticMhSymptomatic'),
                  ctat: t('followup.ui.dexamethasone816Mg'),
                  color: "#4F46E5",
                },
                {
                  urgence: t('followup.ui.pneumopathieIraeGrade2'),
                  ctat: t('followup.ui.arretPembrolizumabTDxd'),
                  color: "#06B6D4",
                },
              ].map((r, i) => (
                <View key={i} style={[s.profRow, { borderBottomColor: colors.border }]}>
                  <Text style={[s.profLabel, { color: r.color, fontFamily: "Inter-Bold" }]}>{r.urgence}</Text>
                  <Text style={[s.profStrat, { color: colors.text, fontFamily: "Inter-Regular" }]}>{r.ctat}</Text>
                </View>
              ))}
            </SCard>
          </>
        )}

        {/* ─── TAB 4: MODE DE VIE ─────────────────────────────────────── */}
        {tab === "Mode de vie" && (
          <>
            <Alert
              text={t('followup.ui.lActivitePhysiqueReguliere')}
              level="green"
            />

            <SCard title={t('followup.ui.activitePhysiqueEsmo2023')} icon="flash-outline">
              <Bullet
                text={t('followup.ui.objectif150300Min')}
                color="#16A34A"
              />
              <Bullet text={t('followup.ui.renforcementMusculaire2Seances')} color="#16A34A" />
              <Bullet text={t('followup.ui.reduireLaSedentariteNe')} color="#F59E0B" />
              <Bullet
                text={t('followup.ui.donneesProbantesSgHr')}
                color={AC}
              />
              <Bullet
                text={t('followup.ui.lymphoedemeLExerciceMusculaire')}
                color="#F59E0B"
              />
              <Bullet
                text={t('followup.ui.fatiguePostTraitementL')}
                color="#16A34A"
              />
            </SCard>

            <SCard title={t('followup.ui.alimentationWcrfAicr2022')} icon="cafe-outline">
              <Bullet
                text={t('followup.ui.regimeMediterraneenRecommandeFruits')}
                color="#16A34A"
              />
              <Bullet
                text={t('followup.ui.alcoolAbstinenceRecommandeeChaque')}
                color="#EF4444"
              />
              <Bullet
                text={t('followup.ui.obesiteImc30Kg')}
                color="#F59E0B"
              />
              <Bullet
                text={t('followup.ui.phytoestrogenesSojaConsommationAlimentaire')}
                color="#F59E0B"
              />
              <Bullet
                text={t('followup.ui.sucreRaffineCharcuterieViandes')}
                color="#F97316"
              />
              <Bullet
                text={t('followup.ui.fibresAlimentaires2530')}
                color="#16A34A"
              />
            </SCard>

            <SCard title={t('followup.ui.supplementsQueDireAux')} icon="cube-outline">
              <Bullet
                text={t('followup.ui.vitamineDSupplementerSystematiquement')}
                color="#16A34A"
              />
              <Bullet
                text={t('followup.ui.calcium10001')}
                color="#16A34A"
              />
              <Bullet
                text={t('followup.ui.omega3EpaDha')}
                color="#F59E0B"
              />
              <Bullet
                text={t('followup.ui.antioxydantsAHauteDose')}
                color="#EF4444"
              />
              <Bullet
                text={t('followup.ui.millepertuisHypericumPerforatumContre')}
                color="#EF4444"
              />
              <Bullet
                text={t('followup.ui.melatonineValerianePhytotherapiesSignaler')}
                color="#F97316"
              />
            </SCard>

            <SCard title={t('followup.ui.santeSexuelleEtQualite')} icon="heart">
              <Bullet
                text={t('followup.ui.secheresseVaginaleSousIa')}
                color={AC}
              />
              <Bullet
                text={t('followup.ui.ostradiolTopiqueVaginalFaible')}
                color="#F59E0B"
              />
              <Bullet
                text={t('followup.ui.troublesDuSommeilTcc')}
                color="#F59E0B"
              />
              <Bullet
                text={t('followup.ui.anxieteDepressionFrequentesEn')}
                color={AC}
              />
              <Bullet
                text={t('followup.ui.repriseActiviteProfessionnelleAccompagnement')}
                color="#16A34A"
              />
            </SCard>

            <View style={[s.refBox, { backgroundColor: colors.muted }]}>
              <Text style={[s.refTxt, { color: colors.mutedForeground, fontFamily: "Inter-Regular" }]}>
                {/* References */}
                {t('followup.ui.refCardosoFEt')}
              </Text>
            </View>
          </>
        )}

        <TouchableOpacity
          style={[s.backBtn, { borderColor: AB, backgroundColor: AL }]}
          onPress={() => router.back()}
          activeOpacity={0.8}
        >
          <Ionicons name="arrow-back-outline" size={15} color={AC} style={{ marginRight: 8 }} />
          <Text style={[s.backTxt, { color: AC, fontFamily: "Inter-SemiBold" }]}>{t('toolScreens.back')}</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 },
  scroll: { padding: 16 },
  hero: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    marginBottom: 14,
  },
  heroIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  heroTitle: { fontSize: 15 },
  heroSub: { fontSize: 10, marginTop: 2, lineHeight: 15 },
  tabBar: { flexDirection: "row", borderRadius: 12, padding: 4, marginBottom: 16 },
  tabBtn: { flex: 1, alignItems: "center", paddingVertical: 9, borderRadius: 9 },
  tabTxt: { fontSize: 11 },
  card: { borderRadius: 14, borderWidth: 1, marginBottom: 14, overflow: "hidden" },
  cardHead: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  cardTitle: { fontSize: 12, letterSpacing: 0.3 },
  cardBody: { padding: 14 },
  alert: {
    flexDirection: "row",
    padding: 11,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 10,
    alignItems: "flex-start",
  },
  alertTxt: { flex: 1, fontSize: 12, lineHeight: 18 },
  bullet: { flexDirection: "row", alignItems: "flex-start", marginBottom: 7 },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    marginTop: 6,
    marginRight: 9,
    flexShrink: 0,
  },
  bulletTxt: { flex: 1, fontSize: 12, lineHeight: 18 },
  tableHead: {
    flexDirection: "row",
    paddingHorizontal: 8,
    paddingVertical: 7,
    borderRadius: 6,
    marginBottom: 4,
  },
  th: { fontSize: 10, letterSpacing: 0.4 },
  tableRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 9,
    borderBottomWidth: 1,
  },
  td: { fontSize: 11, lineHeight: 16 },
  subtypeBlock: {},
  subtypeTitle: { fontSize: 12, marginBottom: 6 },
  trialRow: { paddingVertical: 10, borderBottomWidth: 1 },
  trialBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: "flex-start",
    marginBottom: 5,
  },
  trialName: { fontSize: 11 },
  trialResult: { fontSize: 11, lineHeight: 17 },
  profRow: { paddingVertical: 10, borderBottomWidth: 1 },
  profLabel: { fontSize: 12, marginBottom: 3 },
  profStrat: { fontSize: 11, lineHeight: 17 },
  sigRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  sigBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    marginRight: 10,
    minWidth: 70,
    alignItems: "center",
  },
  sigBadgeTxt: { fontSize: 10 },
  sigTxt: { flex: 1, fontSize: 11, lineHeight: 17 },
  row: { flexDirection: "row", paddingVertical: 8, borderBottomWidth: 1 },
  rowLabel: { flex: 1, fontSize: 11 },
  rowValue: { flex: 2, fontSize: 11, lineHeight: 16 },
  bioBlock: {
    borderLeftWidth: 3,
    borderRadius: 10,
    padding: 11,
    marginBottom: 10,
  },
  bioLabel: { fontSize: 12, marginBottom: 6 },
  agentBlock: {
    borderLeftWidth: 3,
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  agentHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    flexWrap: "wrap",
  },
  agentName: { fontSize: 11, flex: 1 },
  agentBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, marginLeft: 6 },
  agentBadgeTxt: { fontSize: 10 },
  refBox: { padding: 10, borderRadius: 10, marginBottom: 14 },
  refTxt: { fontSize: 10, lineHeight: 15 },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 13,
    borderRadius: 14,
    borderWidth: 1.5,
  },
  backTxt: { fontSize: 15 },
});
