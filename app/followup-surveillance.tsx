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
              Surveillance Post-Traitement
            </Text>
            <Text style={[s.heroSub, { color: colors.mutedForeground, fontFamily: "Inter-Regular" }]}>
              ESMO 2023 · SENOREF 2026 · monarchE · OlympiA · KEYNOTE-522 · MA.17R · ATLAS
            </Text>
          </View>
        </View>

        {/* Tab bar */}
        <View style={[s.tabBar, { backgroundColor: colors.muted }]}>
          {TABS.map((t) => (
            <TouchableOpacity
              key={t}
              style={[s.tabBtn, tab === t && { backgroundColor: colors.card }]}
              onPress={() => setTab(t)}
              activeOpacity={0.75}
            >
              <Text
                style={[
                  s.tabTxt,
                  {
                    color: tab === t ? AC : colors.mutedForeground,
                    fontFamily: tab === t ? "Inter-Bold" : "Inter-Medium",
                  },
                ]}
              >
                {t}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ─── TAB 1: CALENDRIER ──────────────────────────────────────── */}
        {tab === "Calendrier" && (
          <>
            <Alert
              text="Scanner, scintigraphie, PET-scan et marqueurs tumoraux (CA 15-3, CEA, CA 125) NE SONT PAS recommandés en routine chez les patientes asymptomatiques. (ESMO 2023, Grade IA ; SENOREF 2026)"
              level="warn"
            />

            <SCard title="Consultations de Suivi — Rythme (ESMO 2023)" icon="calendar">
              <View style={[s.tableHead, { backgroundColor: colors.muted }]}>
                <Text style={[s.th, { color: colors.mutedForeground, fontFamily: "Inter-SemiBold", flex: 1 }]}>Période</Text>
                <Text style={[s.th, { color: colors.mutedForeground, fontFamily: "Inter-SemiBold", flex: 2 }]}>Modalités</Text>
              </View>
              {[
                [
                  "Années 1–5",
                  "Tous les 3–6 mois · Examen clinique complet · Évaluation tolérance traitements en cours · Interrogatoire systématique des symptômes",
                ],
                [
                  "Après 5 ans",
                  "Annuel à vie · Médecin traitant ou oncologue référent · Mammographie annuelle · Évaluation HT prolongée",
                ],
                [
                  "RCP obligatoire",
                  "Si suspicion de rechute locale ou métastatique · Si nouvel événement intercurrent · Avant toute modification de stratégie",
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

            <SCard title="Imagerie Mammaire (SENOREF 2026)" icon="image">
              <Bullet
                text="Sein conservé (BCS) : 1re mammographie bilatérale 6 mois après la fin de la radiothérapie, puis annuelle à vie"
                color="#16A34A"
              />
              <Bullet
                text="Post-mastectomie : mammographie annuelle du sein controlatéral"
                color="#16A34A"
              />
              <Bullet
                text="IRM mammaire — indications : mutation BRCA1/2 (annuelle alternée avec mammo tous les 6 mois) · risque cumulatif > 20 % · carcinome lobulaire infiltrant · seins très denses + ATCD familiaux"
                color="#F59E0B"
              />
              <Bullet
                text="Pas d'échographie axillaire systématique · Pas de PET ou scanner thoraco-abdominal en l'absence de symptôme"
                color="#EF4444"
              />
            </SCard>

            <SCard title="Bilans Biologiques Ciblés par Agent" icon="pulse-outline">
              <Alert
                text="Aucun bilan biologique de routine systématique n'est recommandé en dehors des bilans liés aux traitements en cours (ESMO 2023)."
                level="info"
              />
              {[
                {
                  label: "Abemaciclib (monarchE)",
                  color: "#8B5CF6",
                  items: [
                    "NFS : J1C1 → J1C2 → J1C3 (q2 semaines × 1 mois), puis mensuel × 2 mois, puis q3 mois",
                    "ASAT/ALAT : chaque cycle · Créatinine : baseline + si symptômes",
                  ],
                },
                {
                  label: "Olaparib (OlympiA)",
                  color: "#E05A8C",
                  items: [
                    "NFS : mensuel (anémie + thrombopénie)",
                    "Créatinine : baseline · Arrêt si anémie grade ≥ 3",
                  ],
                },
                {
                  label: "Trastuzumab / Pertuzumab",
                  color: "#0EA5E9",
                  items: [
                    "LVEF (échocardiographie) : avant traitement, puis q3 mois pendant, puis à 6 mois post-fin",
                    "Arrêt si baisse LVEF ≥ 10 points + LVEF < 50 %",
                  ],
                },
                {
                  label: "T-DM1 / T-DXd",
                  color: "#7C3AED",
                  items: [
                    "Bilan hépatique : chaque cycle (veinoocclusion hepatique T-DM1)",
                    "NFS (thrombopénie) · TDM thoracique si dyspnée progressive (ILD T-DXd)",
                  ],
                },
                {
                  label: "Pembrolizumab (KEYNOTE-522)",
                  color: "#06B6D4",
                  items: [
                    "TSH, glycémie, cortisol : chaque cycle (irAE endocrinien)",
                    "NFS, ASAT/ALAT : chaque cycle · Créatinine : q2 cycles",
                  ],
                },
                {
                  label: "Inhibiteurs d'Aromatase",
                  color: "#F59E0B",
                  items: [
                    "DXA (ostéodensitométrie) : avant initiation puis tous les 2 ans",
                    "Bilan lipidique : anastrozole/létrozole → surveillance LDL",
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

            <SCard title="Surveillance par Sous-Type Moléculaire" icon="layers">
              {[
                {
                  sub: "Luminal A — RH+/HER2−, Grade I–II",
                  color: "#16A34A",
                  items: [
                    "Hormonothérapie 5–10 ans : évaluation tolérance et adhérence systématique",
                    "DXA si inhibiteur d'aromatase : basale + tous les 2 ans",
                    "Bilan lipidique si anastrozole/létrozole",
                    "Pas de bilan biologique ou d'imagerie supplémentaire si asymptomatique",
                  ],
                },
                {
                  sub: "Luminal B / RH+ & HER2+ adjuvant",
                  color: "#F59E0B",
                  items: [
                    "LVEF q3 mois pendant trastuzumab adjuvant, puis 6 mois post-fin",
                    "NFS + ASAT/ALAT si abemaciclib (monarchE) — protocole supra",
                    "HT prolongée : réévaluation risque/bénéfice annuelle",
                  ],
                },
                {
                  sub: "HER2+ (RH−) — Adjuvant",
                  color: "#8B5CF6",
                  items: [
                    "LVEF : q3 mois pendant trastuzumab ± pertuzumab",
                    "T-DXd adjuvant (si émergent) : TDM thorax si symptômes (ILD, grade ≥ 2)",
                    "Bilan hépatique q cycle si T-DM1 (KATHERINE)",
                    "Examen neurologique si antécédent MH ou HER2+ avancé",
                  ],
                },
                {
                  sub: "Triple Négatif (TNBC)",
                  color: "#EF4444",
                  items: [
                    "Rechute précoce (60–70 % dans les 3 ans) : consultation q3 mois × 3 ans recommandée",
                    "Test BRCA1/2 germinal si non réalisé — cascade familiale",
                    "Si pembrolizumab adjuvant : TSH, glycémie, cortisol, NFS, bilan hép. chaque cycle",
                    "Capécitabine post-néoadj. (CREATE-X) : NFS + bilan hép. q cycle; DFG si CrCl < 50",
                  ],
                },
                {
                  sub: "Mutation BRCA1/2 — gBRCA+",
                  color: "#D946EF",
                  items: [
                    "IRM mammaire annuelle + mammographie tous les 6 mois (alternées)",
                    "Olaparib (OlympiA) : NFS mensuelle · Créatinine baseline",
                    "Discussion prophylaxie : salpingo-ovariectomie bilatérale (risque OC cumulatif 15–40 %)",
                    "Cascade génétique familiale : informer dès la consultation",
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
              text="La durée optimale de l'hormonothérapie est de 5 à 10 ans selon le risque de rechute. L'extension au-delà de 5 ans est recommandée pour les patientes N+ ou à risque intermédiaire/élevé. (ESMO 2023, Grade IA)"
              level="info"
            />

            <SCard title="Essais Cliniques — Durée Optimale HT" icon="time-outline">
              {[
                {
                  trial: "ATLAS — Tamoxifène 10 vs 5 ans",
                  result: "CSM HR 0,83 (p = 0,01) · Rechute HR 0,84 · Bénéfice différé (années 10–19) · Davies C, Lancet 2013",
                  color: "#16A34A",
                },
                {
                  trial: "aTTom — Tamoxifène 10 vs 5 ans",
                  result: "Rechute RR 0,85 (p = 0,003) · Survie globale bénéfice à long terme · Gray RG, J Clin Oncol 2013",
                  color: "#16A34A",
                },
                {
                  trial: "MA.17R — Létrozole étendu 10 vs 5 ans",
                  result: "DFS HR 0,66 (p = 0,01) · SG non significative HR 0,97 · Bénéfice N+ · Goss PE, NEJM 2016",
                  color: "#F59E0B",
                },
                {
                  trial: "DATA — Anastrozole 6 vs 3 ans post-tamox",
                  result: "DFS HR 0,79 (p = 0,07) · Bénéfice sous-groupe N+ et RH+ · Tjan-Heijnen VC, Lancet Oncol 2017",
                  color: "#F59E0B",
                },
                {
                  trial: "IDEAL — Létrozole/Anastrozole 5 vs 2,5 ans",
                  result: "Pas de différence significative DFS ni OS · Groupe BOOG, J Clin Oncol 2019",
                  color: "#6B7280",
                },
                {
                  trial: "LATER-2 — Létrozole 5 ans supplémentaires",
                  result: "Résultats préliminaires : réduction rechutes tardives N+ · Données 2024 en cours",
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

            <SCard title="Stratégie par Profil de Risque (SENOREF 2026)" icon="git-branch">
              {[
                {
                  profil: "N0, Grade I, pT1a–b, Ki67 bas",
                  strat: "5 ans tamoxifène ou IA → arrêt · Pas d'extension systématique",
                  color: "#16A34A",
                },
                {
                  profil: "N0, Grade II–III ou pT1c–T2",
                  strat: "5 ans → réévaluation : extension 2–5 ans si tolérance correcte et risque clinico-pathologique",
                  color: "#F59E0B",
                },
                {
                  profil: "pN+ 1–3 ganglions",
                  strat: "Extension à 7–10 ans recommandée · MA.17R, ATLAS · Selon tolérance et comorbidités",
                  color: "#F97316",
                },
                {
                  profil: "pN+ ≥ 4 ganglions",
                  strat: "10 ans d'hormonothérapie recommandés · Bénéfice absolu > bénéfice N1",
                  color: "#EF4444",
                },
                {
                  profil: "Préménopausée en cours de traitement",
                  strat: "Switch tamoxifène → IA après ménopause confirmée × 2 ans consécutifs · FSH + E2",
                  color: "#8B5CF6",
                },
                {
                  profil: "Désir de grossesse (POSITIVE Trial)",
                  strat: "Interruption temporaire HT 18–30 mois : faisable · Nabihi et al., NEJM 2023 · Reprendre HT après",
                  color: "#BE185D",
                },
              ].map((r, i) => (
                <View key={i} style={[s.profRow, { borderBottomColor: colors.border }]}>
                  <Text style={[s.profLabel, { color: colors.text, fontFamily: "Inter-SemiBold" }]}>{r.profil}</Text>
                  <Text style={[s.profStrat, { color: r.color, fontFamily: "Inter-Medium" }]}>{r.strat}</Text>
                </View>
              ))}
            </SCard>

            <SCard title="Surveillance sous Inhibiteurs d'Aromatase" icon="shield">
              <Bullet text="DXA (ostéodensitométrie) : avant initiation · puis tous les 2 ans sous IA" color={AC} />
              <Bullet text="T-score > −1 : surveillance simple + calcium/vit D" color="#16A34A" />
              <Bullet
                text="T-score −1 à −2,5 (ostéopénie) : calcium 1 000–1 200 mg/j + vitamine D 800–1 000 UI/j · Réévaluation 1–2 ans"
                color="#F59E0B"
              />
              <Bullet
                text="T-score < −2,5 (ostéoporose) : bisphosphonate obligatoire · Acide zolédronique 4 mg IV/6 mois ou Alendronate 70 mg PO/sem."
                color="#EF4444"
              />
              <Bullet
                text="Arthralgies (40–50 % des patientes) : activité physique, switch IA → IA, ou passage au tamoxifène si intolérable"
                color="#F97316"
              />
              <Bullet
                text="Bilan lipidique : anastrozole et létrozole élèvent le LDL-cholestérol · Surveillance annuelle"
                color="#F59E0B"
              />
              <Bullet
                text="Bouffées de chaleur sévères sous tamoxifène : venlafaxine 37,5–75 mg/j (1er choix) · Éviter paroxétine (CYP2D6)"
                color={AC}
              />
            </SCard>

            <SCard title="Agents Adjuvants Récents — Protocoles de Surveillance" icon="pulse-outline">
              <AgentBlock
                agent="Abemaciclib (monarchE) — RH+/HER2−, N+, Ki67 ≥ 20 %"
                color="#8B5CF6"
                duration="2 ans"
                items={[
                  "NFS : J1C1 → J1C2 → J1C3 (q14j), puis à chaque cycle mensuel × 2, puis q3 mois",
                  "ASAT/ALAT : avant chaque cycle. Pause si grade ≥ 3 (> 5× LSN) — arrêt si > 20× LSN",
                  "Diarrhées grade ≥ 2 : lopéramide d'emblée · Réduction dose codifiée : 150 → 100 → 50 mg",
                  "Embolie pulmonaire (rare, ~2 %) : surveillance clinique",
                  "Neutralité sur LVEF : pas d'échocardiographie spécifique requise",
                ]}
              />
              <AgentBlock
                agent="Olaparib (OlympiA) — gBRCA1/2, RH+ ou TN non-pCR / TN pCR à haut risque"
                color="#E05A8C"
                duration="1 an"
                items={[
                  "NFS : avant traitement puis chaque mois (anémie, neutropénie, thrombopénie)",
                  "Si anémie grade ≥ 3 (Hb < 8 g/dL) : pause + transfusion si nécessaire · Reprendre à dose réduite",
                  "Créatinine + DFG : baseline (élévation légère attendue par compétition tubulaire, non toxique)",
                  "Pas de surveillance cardiaque spécifique requise",
                  "MDS/LMA : très rare (< 1 %) · signaler toute cytopénie persistante",
                ]}
              />
              <AgentBlock
                agent="Pembrolizumab (KEYNOTE-522) — Triple Négatif stade II–III"
                color="#06B6D4"
                duration="1 an"
                items={[
                  "NFS, ASAT/ALAT, créatinine : avant chaque cycle de 21 jours",
                  "TSH (hypothyroïdie irAE ~10 %) : q6 semaines × 1 an, puis q3 mois",
                  "Glycémie à jeun (diabète irAE ~1 %) : chaque cycle",
                  "Cortisol matinal si asthénie sévère (insuffisance surrénale irAE)",
                  "Toxicité pulmonaire (pneumopathie irAE, ~2 %) : TDM thorax si toux/dyspnée · Arrêt définitif si grade ≥ 3",
                  "Toxicité cutanée grade ≥ 3 : arrêt définitif · Grade 1–2 : poursuite + dermocorticoïdes",
                ]}
              />
              <AgentBlock
                agent="T-DM1 (KATHERINE) — HER2+ non-pCR après NAC"
                color="#0EA5E9"
                duration="14 cycles"
                items={[
                  "NFS (thrombopénie) : avant chaque cycle · Paliers de réduction : 3,6 → 3,0 → 2,4 mg/kg",
                  "ASAT/ALAT : avant chaque cycle · Veino-occlusion hépatique si cholestase",
                  "LVEF : avant cycle 1, puis q3 cycles · Arrêt si LVEF < 40 % ou baisse ≥ 10 pts + < 50 %",
                  "Neuropathie périphérique grade ≥ 3 : pause puis réduction de dose",
                ]}
              />
            </SCard>
          </>
        )}

        {/* ─── TAB 3: SIGNAUX ─────────────────────────────────────────── */}
        {tab === "Signaux" && (
          <>
            <Alert
              text="Tout signe d'alarme ci-dessous doit déclencher une évaluation diagnostique IMMÉDIATE sans attendre la prochaine consultation programmée. Adresser en urgence si nécessaire."
              level="red"
            />

            <SCard title="Rechute Locale — Signes d'Alarme" icon="warning-outline">
              {[
                {
                  sig: "Masse ou induration nouvelle dans le sein traité ou sur la cicatrice de mastectomie",
                  urgence: "Urgence",
                  color: "#EF4444",
                },
                {
                  sig: "Modification cutanée : érythème localisé, peau d'orange, ulcération ou nodule cutané",
                  urgence: "Urgence",
                  color: "#EF4444",
                },
                {
                  sig: "Adénopathie axillaire, sus- ou sous-claviculaire homolatérale nouvelle",
                  urgence: "Urgent",
                  color: "#EF4444",
                },
                {
                  sig: "Rétraction ou asymétrie mamelonnaire nouvelle (sein traité ou controlatéral)",
                  urgence: "Urgent",
                  color: "#F97316",
                },
                {
                  sig: "Écoulement mamelonnaire unilatéral, séro-sanglant (sein controlatéral non traité)",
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

            <SCard title="Rechute Métastatique — Signes d'Alarme par Site" icon="alert-circle-outline">
              {[
                {
                  sig: "Douleur osseuse persistante et progressive (rachis, bassin, côtes, fémur) — diurne et nocturne",
                  loc: "Os",
                  color: "#B45309",
                },
                {
                  sig: "Dyspnée progressive d'effort, toux sèche persistante sans infection, hémoptysie",
                  loc: "Poumon",
                  color: "#0EA5E9",
                },
                {
                  sig: "Céphalées persistantes inhabituelles, troubles cognitifs, déficit neurologique focal, crise épileptique, vomissements en jet",
                  loc: "Cerveau",
                  color: "#4F46E5",
                },
                {
                  sig: "Hépatomégalie douloureuse, douleur hypochondre droit, ictère, ascite inexpliquée",
                  loc: "Foie",
                  color: "#D97706",
                },
                {
                  sig: "Asthénie majeure inexpliquée + amaigrissement > 5 % du poids corporel en 1 mois",
                  loc: "Systémique",
                  color: "#EF4444",
                },
                {
                  sig: "Polyurie, polydipsie, confusion, nausées/vomissements, constipation, bradycardie (hypercalcémie)",
                  loc: "Ca²⁺",
                  color: "#F59E0B",
                },
                {
                  sig: "Compression médullaire : douleur rachidienne irradiante + déficit sensitivo-moteur → URGENCE neurochirurgicale",
                  loc: "Moelle",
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

            <SCard title="Toxicités Tardives — Surveillance Spécifique" icon="time-outline">
              <Alert
                text="Ces effets peuvent survenir des mois à années après la fin du traitement. Les rechercher systématiquement à chaque consultation."
                level="warn"
              />
              <Bullet
                text="Lymphœdème du membre supérieur : apparition tardive possible jusqu'à 10 ans · Orientation kinésithérapeute spécialisé · Manchon compressif"
                color="#F59E0B"
              />
              <Bullet
                text="Cardiotoxicité tardive (anthracyclines) : cardiomyopathie dilatée (médiane 1–3 ans) · Échocardiographie si symptômes (dyspnée, OMI, asthénie)"
                color="#EF4444"
              />
              <Bullet
                text="Ostéoporose sous IA : fractures vertébrales et col fémoral spontanées · DXA + traitement si T-score < −2,5"
                color="#B45309"
              />
              <Bullet
                text="Leucémie myéloïde aiguë (LMA) post-anthracyclines : très rare (< 1 %) · Médiane 3 ans · Signaler toute pancytopénie"
                color="#EF4444"
              />
              <Bullet
                text="Fibrose pulmonaire post-RT : toux sèche chronique progressive si V20 poumon > 20 Gy · TDM thorax + EFR"
                color="#0EA5E9"
              />
              <Bullet
                text="Plexopathie brachiale post-RT : douleurs ou paresthésies bras/avant-bras ipsilatéral · Si dose axillaire > 50 Gy"
                color="#F97316"
              />
              <Bullet
                text="ILD (T-DXd/pembrolizumab) : dyspnée progressive, toux sèche · TDM thorax + EFR si suspicion · Corticothérapie si grade ≥ 2"
                color="#7C3AED"
              />
              <Bullet
                text="Troubles cognitifs post-chimiothérapie (chemo-brain) : difficultés de concentration et mémoire · Prise en charge neuropsychologique"
                color="#6B7280"
              />
            </SCard>

            <SCard title="Urgences Oncologiques — Conduite à Tenir" icon="flash-outline">
              {[
                {
                  urgence: "Hypercalcémie > 3 mmol/L",
                  ctat: "Hyperhydratation 3–4 L/j NaCl 0,9 % · Acide zolédronique 4 mg IV en 15 min · Calcitonine si urgence",
                  color: "#F59E0B",
                },
                {
                  urgence: "Compression médullaire",
                  ctat: "Dexaméthasone 10 mg IV bolus → 4 mg q6h · IRM en urgence · Neurochirurgie ± RT stéréotaxique",
                  color: "#EF4444",
                },
                {
                  urgence: "HTIC (MH symptomatic)",
                  ctat: "Dexaméthasone 8–16 mg/j · IRM cérébrale · Discussion SRS vs WBRT en RCP",
                  color: "#4F46E5",
                },
                {
                  urgence: "Pneumopathie irAE grade ≥ 2",
                  ctat: "Arrêt pembrolizumab/T-DXd · Méthylprednisolone 1–2 mg/kg/j · Pneumologue urgent",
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
              text="L'activité physique régulière réduit le risque de rechute de 30–40 % et améliore la survie globale. L'obésité est un facteur pronostique indépendant péjoratif. (ESMO 2023, Grade I Level A)"
              level="green"
            />

            <SCard title="Activité Physique — ESMO 2023 (Grade I, Niveau A)" icon="flash-outline">
              <Bullet
                text="Objectif : 150–300 min/semaine d'activité modérée (marche rapide, natation, vélo) OU 75–150 min d'activité intense"
                color="#16A34A"
              />
              <Bullet text="Renforcement musculaire : 2 séances/semaine (résistance, poids, Pilates)" color="#16A34A" />
              <Bullet text="Réduire la sédentarité : ne pas rester assise > 7 h/j sans pause active" color="#F59E0B" />
              <Bullet
                text="Données probantes : SG HR 0,72 (Holmes MV, JAMA 2005) · SSM HR 0,82 (Holick KA, J Clin Oncol 2008) · RH+ : bénéfice maximal"
                color={AC}
              />
              <Bullet
                text="Lymphœdème : l'exercice musculaire des bras N'EST PAS contre-indiqué — bénéfique (WHEL, PAL trials)"
                color="#F59E0B"
              />
              <Bullet
                text="Fatigue post-traitement : l'exercice aérobique est plus efficace que le repos · Programme de réhabilitation oncologique recommandé"
                color="#16A34A"
              />
            </SCard>

            <SCard title="Alimentation — WCRF/AICR 2022 + ESMO 2023" icon="cafe-outline">
              <Bullet
                text="Régime méditerranéen recommandé : fruits et légumes variés (≥ 5 portions/j) · légumineuses · huile d'olive · poissons gras · noix"
                color="#16A34A"
              />
              <Bullet
                text="Alcool : abstinence recommandée · Chaque verre/j augmente le risque de rechute et de second cancer — il n'y a PAS de seuil sûr (ESMO 2023)"
                color="#EF4444"
              />
              <Bullet
                text="Obésité (IMC > 30 kg/m²) : perte de 5–10 % améliore le pronostic · Programme structuré multidisciplinaire · Lien entre adiposité et aromatases périphériques"
                color="#F59E0B"
              />
              <Bullet
                text="Phytoestrogènes/soja : consommation alimentaire modérée acceptable (non associée à surrisque) · Éviter les suppléments concentrés"
                color="#F59E0B"
              />
              <Bullet
                text="Sucre raffiné, charcuterie, viandes rouges transformées : limiter (inflammation chronique et insulinorésistance)"
                color="#F97316"
              />
              <Bullet
                text="Fibres alimentaires : ≥ 25–30 g/j · Impact positif sur le microbiote intestinal et la réponse immunitaire"
                color="#16A34A"
              />
            </SCard>

            <SCard title="Suppléments — Que Dire aux Patientes" icon="cube-outline">
              <Bullet
                text="Vitamine D : supplémenter systématiquement si IA (800–1 000 UI/j) · Corriger si 25-OH-VD < 30 ng/mL (1 000–2 000 UI/j)"
                color="#16A34A"
              />
              <Bullet
                text="Calcium : 1 000–1 200 mg/j (alimentaire de préférence) · Supplémenter si IA ou régime pauvre en calcium"
                color="#16A34A"
              />
              <Bullet
                text="Oméga-3 (EPA/DHA) : données biologiquement plausibles, insuffisantes pour recommandation formelle · 1–2 g/j acceptable"
                color="#F59E0B"
              />
              <Bullet
                text="Antioxydants à haute dose (vit C > 1 g, vit E, bêta-carotène) : DÉCONSEILLÉS pendant chimio et RT (réduction de la cytotoxicité)"
                color="#EF4444"
              />
              <Bullet
                text="Millepertuis (Hypericum perforatum) : CONTRE-INDIQUÉ avec tamoxifène et inhibiteurs de CDK4/6 (inducteur CYP3A4 puissant)"
                color="#EF4444"
              />
              <Bullet
                text="Mélatonine, valériane, phytothérapies : signaler en consultation · Interactions CYP possibles · Évaluation cas par cas"
                color="#F97316"
              />
            </SCard>

            <SCard title="Santé Sexuelle et Qualité de Vie" icon="heart">
              <Bullet
                text="Sécheresse vaginale sous IA/tamoxifène : lubrifiants à base d'eau · Laser CO2 vaginal (hors HRT systémique) · Promestriène topique discutable"
                color={AC}
              />
              <Bullet
                text="Ostradiol topique vaginal : faible absorption systémique · Peut être envisagé si sécheresse sévère et vie qualité très altérée (RCP)"
                color="#F59E0B"
              />
              <Bullet
                text="Troubles du sommeil : TCC-insomnie en 1re ligne · Mélatonine 0,5–3 mg (courte durée) · Éviter benzodiazépines au long cours"
                color="#F59E0B"
              />
              <Bullet
                text="Anxiété/dépression : fréquentes en post-traitement · Prise en charge psycho-oncologique systématiquement proposée"
                color={AC}
              />
              <Bullet
                text="Reprise activité professionnelle : accompagnement social systématique · Mi-temps thérapeutique si nécessaire"
                color="#16A34A"
              />
            </SCard>

            <View style={[s.refBox, { backgroundColor: colors.muted }]}>
              <Text style={[s.refTxt, { color: colors.mutedForeground, fontFamily: "Inter-Regular" }]}>
                {/* References */}
                Réf : Cardoso F et al. ESMO Breast Guidelines 2023 (Ann Oncol) · SENOREF 2026 (Référentiel Sénologique National) · monarchE Johnston SR, NEJM 2023 · OlympiA Tutt ANJ, NEJM 2021 · KEYNOTE-522 Schmid P, NEJM 2022 · POSITIVE Partridge AH, NEJM 2023 · MA.17R Goss PE, NEJM 2016 · ATLAS Davies C, Lancet 2013 · WCRF/AICR Third Expert Report 2018 · Holmes MV, JAMA 2005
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
