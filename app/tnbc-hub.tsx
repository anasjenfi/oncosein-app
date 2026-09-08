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

const ACCENT = '#DC2626';
const ACCENT_LIGHT = '#DC262615';
const ACCENT_BORDER = '#DC262630';

type Tab = 'neo' | 'adj' | 'met';

// ─── shared sub-components ───────────────────────────────────────────────────

function SectionCard({ title, icon, children, colors }: {
  title: string; icon: string;
  children: React.ReactNode;
  colors: ReturnType<typeof useColors>;
}) {
  return (
    <View style={[sc.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={sc.header}>
        <View style={[sc.iconWrap, { backgroundColor: ACCENT_LIGHT }]}>
          <Ionicons name={icon as any} size={14} color={ACCENT} />
        </View>
        <Text style={[sc.title, { color: colors.text, fontFamily: 'Inter-Bold' }]}>{title}</Text>
      </View>
      {children}
    </View>
  );
}

function Row({ label, detail, level, colors }: {
  label: string; detail?: string;
  level?: 'critical' | 'important' | 'info' | 'highlight';
  colors: ReturnType<typeof useColors>;
}) {
  const dotColor =
    level === 'critical' ? '#EF4444' :
    level === 'highlight' ? ACCENT :
    level === 'important' ? '#F59E0B' : colors.mutedForeground;
  const bg = level === 'critical' ? '#EF444408' : level === 'highlight' ? ACCENT_LIGHT : 'transparent';
  const brd = level === 'critical' ? '#EF444420' : level === 'highlight' ? ACCENT_BORDER : 'transparent';
  return (
    <View style={[sc.row, { backgroundColor: bg, borderColor: brd, borderWidth: bg !== 'transparent' ? 1 : 0, borderRadius: 9, marginBottom: 7 }]}>
      <View style={[sc.dot, { backgroundColor: dotColor }]} />
      <View style={{ flex: 1 }}>
        <Text style={[sc.rowLabel, { color: level === 'critical' ? '#EF4444' : level === 'highlight' ? ACCENT : colors.text, fontFamily: level === 'highlight' || level === 'critical' ? 'Inter-SemiBold' : 'Inter-Medium' }]}>
          {label}
        </Text>
        {detail ? (
          <Text style={[sc.rowDetail, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {detail}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

function TrialBadge({ name, colors }: { name: string; colors: ReturnType<typeof useColors> }) {
  return (
    <View style={[sc.trial, { backgroundColor: ACCENT_LIGHT, borderColor: ACCENT_BORDER }]}>
      <Text style={[sc.trialText, { color: ACCENT, fontFamily: 'Inter-SemiBold' }]}>{name}</Text>
    </View>
  );
}

function StatRow({ stats, colors }: { stats: { label: string; value: string }[]; colors: ReturnType<typeof useColors> }) {
  return (
    <View style={{ flexDirection: 'row', marginBottom: 10 }}>
      {stats.map((s, i) => (
        <View key={i} style={[sc.statCell, { backgroundColor: colors.background, borderColor: colors.border, marginRight: i < stats.length - 1 ? 6 : 0 }]}>
          <Text style={[sc.statVal, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>{s.value}</Text>
          <Text style={[sc.statLbl, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{s.label}</Text>
        </View>
      ))}
    </View>
  );
}

// ─── TAB CONTENT ─────────────────────────────────────────────────────────────

function NeoContent({ colors }: { colors: ReturnType<typeof useColors> }) {
  return (
    <>
      <View style={[g.alertBanner, { backgroundColor: '#16A34A12', borderColor: '#16A34A35' }]}>
        <Ionicons name="star-outline" size={12} color="#16A34A" style={{ marginRight: 7, marginTop: 1 }} />
        <Text style={[g.alertText, { color: '#16A34A', fontFamily: 'Inter-Medium' }]}>
          Standard de soins TN stade II–III : Pembrolizumab + chimiothérapie (KEYNOTE-522) — indépendant du statut PD-L1
        </Text>
      </View>

      <SectionCard title="KEYNOTE-522 — Standard actuel" icon="shield"  colors={colors}>
        <TrialBadge name="NEJM 2022 · FDA 2021 · ESMO Grade A" colors={colors} />
        <StatRow stats={[
          { label: 'pCR Pembro', value: '64,8 %' },
          { label: 'pCR Placebo', value: '51,2 %' },
          { label: 'ΔpCR', value: '+13,6 pts' },
        ]} colors={colors} />
        <StatRow stats={[
          { label: 'EFS HR (5 ans)', value: '0,63' },
          { label: 'EFS à 5 ans', value: '81,3 %' },
          { label: 'OS HR', value: '0,66' },
        ]} colors={colors} />
        <Row label="Éligibilité : T2N0 (≥ 2 cm), T1c N+ ou T2-4 N0-3 · Stade II–III confiré" level="highlight" colors={colors} />
        <Row label="Statut PD-L1 NON REQUIS pour initiation" detail="Bénéfice démontré quelque soit CPS — tester néanmoins (guide la phase métastatique)" level="critical" colors={colors} />
        <Row label="Schéma néoadjuvant — 8 cycles total" detail="Phase 1 : Pembro 200 mg + Carboplatine AUC5 + Paclitaxel 80 mg/m² (q3w × 4 ou qw × 12) → Phase 2 : Pembro 200 mg + Doxorubicine 60 mg/m² + Cyclophosphamide 600 mg/m² (q3w × 4)" colors={colors} />
        <Row label="Surveillance iRAE obligatoire" detail="Bilan thyroïdien (TSH) avant chaque cycle · Cortisol matin si fatigue inexpliquée · Toute pneumopathie → TDM + arrêt pembro + prednisone 1–2 mg/kg" level="important" colors={colors} />
        <Row label="Contre-indications absolues à l'immunothérapie" detail="Maladie auto-immune active sévère (lupus, MICI active, myasthénie) · Corticothérapie systémique > 10 mg/j prednisone · Greffe d'organe solide · Grossesse" level="critical" colors={colors} />
      </SectionCard>

      <SectionCard title="GeparNuevo — Durvalumab (Protocole Recherche)" icon="git-branch"  colors={colors}>
        <TrialBadge name="JAMA Oncol 2019 · Lancet Oncol 2021 — recherche" colors={colors} />
        <StatRow stats={[
          { label: 'pCR Durval', value: '53,4 %' },
          { label: 'pCR Placebo', value: '44,2 %' },
          { label: 'ΔpCR', value: '+9,2 pts' },
        ]} colors={colors} />
        <Row label="Durvalumab 750 mg q2w + nab-Paclitaxel 125 mg/m² qw (×8) → EC q2w (×4) → Chirurgie" colors={colors} />
        <Row label="DFS : tendance positive mais pas encore significative à long terme" detail="Données OS non matures — pas encore approuvé en standard · Alternative à discuter en RCP si CI pembrolizumab et patient éligible essai" level="important" colors={colors} />
        <Row label="Atezolizumab (IMpassion031) : alternative investigationnelle" detail="pCR 58 % vs 41 % · Pas d'approbation EMA obtenue sur données OS" colors={colors} />
      </SectionCard>

      <SectionCard title="Chimio Néoadjuvante Standard (CI Immunothérapie)" icon="layers"  colors={colors}>
        <Row label="AC × 4 → Docétaxel × 4 — ou Paclitaxel hebdomadaire × 12" detail="+ Carboplatine AUC5 q3w envisageable (BRCA1/2 muté, stade III) · Bénéfice platine NéoALLTO / GeparSixto : ΔpCR +10 pts en TN" colors={colors} />
        <Row label="Dose-dense (ddAC-ddT)" detail="dd-AC q2w × 4 → dd-Paclitaxel q2w × 4 · NCCN catégorie 2A · Préféré si CI immunothérapie et âge < 65 ans" colors={colors} />
        <Row label="Pré-traitement BRCA1/2 +" detail="Platines (carboplatine/cisplatine) + carboplatine recommandés en synergie avec déficit de recombinaison homologue (HRD)" level="important" colors={colors} />
      </SectionCard>

      <SectionCard title="Évaluation de la Réponse" icon="bar-chart-outline"  colors={colors}>
        <Row label="IRM mammaire mid-traitement (après 4 cycles)" detail="Évalue la réponse radiologique · Si progression → discussion RCP : changer protocole ou chirurgie d'emblée" level="important" colors={colors} />
        <Row label="Définition pCR (ypT0/is ypN0)" detail="Absence de carcinome invasif résiduel dans le sein ET les ganglions · ypT0/is ypN0 : meilleur pronostic · Non-pCR → traitement adjuvant intensifié" colors={colors} />
        <Row label="Timing chirurgical : 3–6 semaines après fin néoadjuvant" colors={colors} />
      </SectionCard>

      <View style={[g.evidBox, { backgroundColor: colors.muted }]}>
        <Text style={[g.evidText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          Schmid P, et al. KEYNOTE-522 — N Engl J Med 2022; 386:556-567 · Loibl S, et al. GeparNuevo — Lancet Oncol 2021 · ESMO Breast Guidelines 2023 · ALD39 Marocain 2022
        </Text>
      </View>
    </>
  );
}

function AdjContent({ colors }: { colors: ReturnType<typeof useColors> }) {
  return (
    <>
      <View style={[g.alertBanner, { backgroundColor: ACCENT_LIGHT, borderColor: ACCENT_BORDER }]}>
        <Ionicons name="warning-outline" size={12} color={ACCENT} style={{ marginRight: 7, marginTop: 1 }} />
        <Text style={[g.alertText, { color: ACCENT, fontFamily: 'Inter-Medium' }]}>
          Le traitement adjuvant TN dépend du traitement néoadjuvant reçu (avec ou sans pembrolizumab) et du statut pCR.
        </Text>
      </View>

      <SectionCard title="Si Néoadjuvant avec Pembrolizumab (KEYNOTE-522)" icon="shield"  colors={colors}>
        <Row label="pCR atteinte → Pembrolizumab adjuvant × 9 cycles (200 mg q3w)" detail="Suite logique du bras KEYNOTE-522 · Durée : 27 semaines · Pas de chimiothérapie adjuvante supplémentaire · Bénéfice EFS démontré même en pCR (HR 0,63 sur tout le bras)" level="highlight" colors={colors} />
        <Row label="Non-pCR après néo pembro → Pembro adj × 9 cycles + discuter capécitabine" detail="Données CREATE-X non directement applicables au bras pembro · En pratique : capécitabine discutée en RCP si résidu significatif (ypT2+ ou ypN+) · Pas de validation prospective de la combinaison" level="important" colors={colors} />
        <Row label="Si gBRCA1/2+ → Olaparib 300 mg bid × 1 an (OlympiA) en association ou séquence" detail="Combinaison pembro adj + olaparib : données émergentes — décision RCP indispensable" level="important" colors={colors} />
      </SectionCard>

      <SectionCard title="Capécitabine — CREATE-X (Sans Pembrolizumab Néo)" icon="layers"  colors={colors}>
        <TrialBadge name="NEJM 2017 — sous-groupe TN · JCO 2021 mise à jour" colors={colors} />
        <StatRow stats={[
          { label: 'DFS HR (TN)', value: '0,70' },
          { label: 'OS HR (TN)', value: '0,52' },
          { label: 'Durée', value: '8 cycles' },
        ]} colors={colors} />
        <Row label="Indication : résidu invasif (non-pCR) après chimio néo SANS pembrolizumab" level="highlight" colors={colors} />
        <Row label="Dose : 1250 mg/m² × 2/j · J1–J14 · Repos J15–J21 · q21j × 8 cycles" detail="Réduire à 1000 mg/m² si CrCl 30–49 mL/min · Arrêt si CrCl < 30 mL/min · Cap par prise : 1500 mg (BSA > 1,43 m²)" colors={colors} />
        <Row label="Bénéfice OS massif dans le sous-groupe TN : HR 0,52 (IC 0,30–0,90)" detail="Analyse CBCSG010 (asiatiques) confirme le bénéfice · Mécanisme : élimination de clone non sensible aux anthracyclines/taxanes" level="critical" colors={colors} />
        <Row label="Toxicités principales à surveiller" detail="Syndrome pied-main (HFS) : G2 → réduire 25 % · G3 → suspendre · Diarrhée G2+ → lopéramide + adapter dose · Bilan hépatique + créatinine avant chaque cycle" level="important" colors={colors} />
      </SectionCard>

      <SectionCard title="Sacituzumab Govitecan — EVER-132 (En Cours)" icon="locate-outline"  colors={colors}>
        <TrialBadge name="Phase III en cours — SWOG/EVER-132 · Non approuvé adjuvant" colors={colors} />
        <Row label="Indication investigationnelle : non-pCR TN après chimio néoadjuvante" detail="EVER-132 (NCT04230109) : sacituzumab 10 mg/kg J1 J8 q21j vs capécitabine · Résultats attendus 2025–2026" level="important" colors={colors} />
        <Row label="Ne pas prescrire hors essai clinique actuellement" level="critical" colors={colors} />
      </SectionCard>

      <SectionCard title="Olaparib — OlympiA (gBRCA1/2+)" icon="git-branch"  colors={colors}>
        <TrialBadge name="NEJM 2021 · Update ASCO 2022 (TN inclus)" colors={colors} />
        <StatRow stats={[
          { label: 'iDFS HR', value: '0,58' },
          { label: 'OS HR', value: '0,68' },
          { label: 'Durée', value: '1–2 ans' },
        ]} colors={colors} />
        <Row label="Éligibilité TN : gBRCA1/2 muté, HER2−, stade III ou non-pCR après néoadjuvant" level="highlight" colors={colors} />
        <Row label="Dose fixe : 300 mg × 2/j (bid) · 1 an minimum · Après fin de chimio adj" detail="NFS mensuel × 6 mois → trimestriel · Risque SMD/LAM < 1 % — surveiller" colors={colors} />
        <Row label="Si pembro adj en cours + gBRCA+ : olaparib après fin de pembro ou en séquence selon toxicité" level="important" colors={colors} />
      </SectionCard>

      <View style={[g.evidBox, { backgroundColor: colors.muted }]}>
        <Text style={[g.evidText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          Masuda N, et al. CREATE-X — N Engl J Med 2017; 376:2147 · Tutt ANJ, et al. OlympiA — N Engl J Med 2021; 384:2394 · Schmid P, et al. KEYNOTE-522 adjuvant update ASCO 2023
        </Text>
      </View>
    </>
  );
}

function MetContent({ colors }: { colors: ReturnType<typeof useColors> }) {
  return (
    <>
      <View style={[g.alertBanner, { backgroundColor: '#7C3AED12', borderColor: '#7C3AED30' }]}>
        <Ionicons name="git-branch" size={12} color="#7C3AED" style={{ marginRight: 7, marginTop: 1 }} />
        <Text style={[g.alertText, { color: '#7C3AED', fontFamily: 'Inter-Medium' }]}>
          Décision de 1ère ligne : tester PD-L1 (CPS 22C3), gBRCA1/2, TROP-2 et HER2-ultralow avant initiation
        </Text>
      </View>

      <SectionCard title="1ère Ligne — Pembrolizumab + Chimio (KEYNOTE-355)" icon="shield"  colors={colors}>
        <TrialBadge name="NEJM 2022 · FDA 2021 (CPS ≥ 10) · EMA 2022" colors={colors} />
        <StatRow stats={[
          { label: 'OS HR (CPS≥10)', value: '0,73' },
          { label: 'mOS Pembro', value: '23,0 m' },
          { label: 'mOS Placebo', value: '16,1 m' },
        ]} colors={colors} />
        <Row label="PD-L1 CPS ≥ 10 (22C3 pharmDx) : INDICATION FDA/EMA" level="highlight" colors={colors} detail="Bénéfice OS démontré uniquement CPS ≥ 10 · FDA a étendu à CPS ≥ 1 (HR 0,73 PFS) mais bénéfice OS moins clair" />
        <Row label="Chimiothérapie de partenaire — 3 options" detail="① nab-Paclitaxel 100 mg/m² J1 J8 J15 q28j (préféré TNBC) · ② Paclitaxel 90 mg/m² J1 J8 J15 q28j · ③ Gemcitabine 1000 mg/m² J1 J8 + Carboplatine AUC2 J1 J8 q21j" colors={colors} />
        <Row label="Pembrolizumab 200 mg q3w jusqu'à progression ou 35 cycles (2 ans)" colors={colors} />
        <Row label="Si progression sous pembro + chimio" detail="Arrêter pembrolizumab · Passer à la 2ème ligne (sacituzumab govitecan si non reçu avant)" level="important" colors={colors} />
      </SectionCard>

      <SectionCard title="1ère Ligne — gBRCA1/2 Muté (Alternative/Combinaison)" icon="locate-outline"  colors={colors}>
        <Row label="Olaparib 300 mg bid (OlympiAD) si gBRCA1/2+ en 1ère ou 2ème ligne" detail="PFS HR 0,58 · mPFS 7,0 vs 4,2 mois · OS tendance non significative (HR 0,90)" level="highlight" colors={colors} />
        <Row label="Talazoparib 1 mg/j (EMBRACA) — alternative" detail="PFS HR 0,54 · mPFS 8,6 vs 5,6 mois · Profil tolérance similaire à olaparib" colors={colors} />
        <Row label="BRCA + PD-L1 CPS ≥ 10 : privilégier pembrolizumab en 1ère ligne" detail="PARP inhibiteur en séquence si progression sous pembro — ou combinaison si essai disponible" level="important" colors={colors} />
        <Row label="BRCA+ sans PD-L1 CPS ≥ 10 : PARP inhibiteur ou chimio standard" colors={colors} />
      </SectionCard>

      <SectionCard title="2ème Ligne — Sacituzumab Govitecan (ASCENT) ★" icon="flash-outline"  colors={colors}>
        <TrialBadge name="NEJM 2021 · FDA 2020 · EMA 2021 — GAME CHANGER" colors={colors} />
        <StatRow stats={[
          { label: 'OS HR', value: '0,48' },
          { label: 'mOS SGT', value: '12,1 m' },
          { label: 'mOS Chimio', value: '6,7 m' },
        ]} colors={colors} />
        <StatRow stats={[
          { label: 'PFS HR', value: '0,41' },
          { label: 'mPFS SGT', value: '5,6 m' },
          { label: 'mPFS Chimio', value: '1,7 m' },
        ]} colors={colors} />
        <Row label="Agent : ADC anti-TROP-2 · SN-38 payload (topoisomérase I)" level="highlight" colors={colors} detail="Expression TROP-2 non requise pour éligibilité (expression quasi-universelle en TNBC)" />
        <Row label="Dose : 10 mg/kg IV J1 J8 q21j — jusqu'à progression ou toxicité inacceptable" colors={colors} />
        <Row label="Éligibilité ASCENT : ≥ 2 lignes préalables dont ≥ 1 chimio" detail="En pratique en France/Maroc : 2ème ligne après anthracycline/taxane · Non disponible si non prétraité" level="important" colors={colors} />
        <Row label="Test UGT1A1*28 avant initiation" detail="Homozygotes *28/*28 (~10 %) : risque neutropénie et diarrhée augmenté → débuter à 7,5 mg/kg · G-CSF prophylactique si UGT1A1*28/*28" level="critical" colors={colors} />
        <Row label="Toxicités critiques à gérer" detail="Neutropénie G3-4 : 51 % → G-CSF si G3 récidivant · Diarrhée G3 : 10 % → lopéramide agressif dès selle molle · Alopécie : quasi universelle" level="critical" colors={colors} />
        <Row label="ILD/pneumonite (rare < 2 %)" detail="Dyspnée nouvelle → TDM thorax · G1-2 : suspendre + corticoïdes · G3-4 : ARRÊT DÉFINITIF" level="important" colors={colors} />
      </SectionCard>

      <SectionCard title="2ème Ligne — T-DXd (DESTINY-Breast06) : HER2-Ultralow/Low TN" icon="pulse-outline"  colors={colors}>
        <TrialBadge name="DB06 — ASCO 2024 · Extension HER2-ultralow (2024)" colors={colors} />
        <Row label="Statut HER2-low ou HER2-ultralow OBLIGATOIRE — réévaluer la biopsie métastatique" detail="HER2-low : IHC 1+ ou IHC 2+ ISH− · HER2-ultralow (DB06) : IHC > 0 avec faint incomplete staining < 10 % cellules · HER2-0 strict (aucune coloration) : EXCLU" level="critical" colors={colors} />
        <Row label="DB06 — TN HER2-low/ultralow vs chimio médecin choix" detail="PFS HR 0,63 (HER2-low) · OS données à maturité · Inclut TN contrairement à DB04 (exclusion TN)" level="highlight" colors={colors} />
        <Row label="T-DXd 5,4 mg/kg IV q3j — dose TN (identique DESTINY-Breast03/04)" colors={colors} />
        <Row label="ILD/pneumonite — toxicité de classe critique" detail="Incidence DB04 : G1-2 = 12 % · G3-4 = 1 % · Monitoring : TDM thorax à baseline + si nouveaux symptômes · G1 : continuer + surveillance rapprochée · G2 : SUSPENDRE + corticoïdes · G3-4 : ARRÊT DÉFINITIF" level="critical" colors={colors} />
        <Row label="En attente approbation EMA/FDA spécifique TN HER2-ultralow" detail="Disponible compassionate use ou essai clinique — vérifier disponibilité locale" level="important" colors={colors} />
      </SectionCard>

      <SectionCard title="3ème Ligne et Plus" icon="ellipsis-horizontal-outline"  colors={colors}>
        <Row label="Éribuline (EMBRACE) — préféré en 3ème ligne ou plus" detail="OS HR 0,81 (IC 0,67–0,96) · 1,25 mg/m² IV J1 J8 q21j · Essai privilégié si accessible" level="highlight" colors={colors} />
        <Row label="Capécitabine 1000–1250 mg/m² bid J1-J14 q21j" detail="Option orale, bien tolérée · Réduire si HFS ou insuffisance rénale" colors={colors} />
        <Row label="Vinorelbine 25 mg/m² IV hebdomadaire ou 60–80 mg PO hebdomadaire" detail="Alternative orale disponible · Neutropénie = toxicité principale" colors={colors} />
        <Row label="Platine (Cisplatine/Carboplatine) si gBRCA+ non reçu en néoadjuvant" detail="RR 30–40 % en TN gBRCA+ · Carboplatine AUC5 q3w ou AUC2 qw" colors={colors} />
        <Row label="Essai clinique FORTEMENT recommandé dès la 3ème ligne" level="critical" colors={colors} detail="Accès aux nouvelles molécules : ARX788 (HER2-UL), Datopotamab, Patritumab · Inscrire sur les registres d'essais : clinicaltrials.gov / eudract.ema.europa.eu" />
      </SectionCard>

      <SectionCard title="Séquence Thérapeutique Recommandée" icon="git-commit-outline"  colors={colors}>
        <Row label="1L PD-L1 CPS ≥ 10 : Pembro + nab-Paclitaxel → 2L : Sacituzumab → 3L : Éribuline / Capé" level="highlight" colors={colors} />
        <Row label="1L gBRCA+ (PD-L1 bas) : PARP inhibiteur → 2L : Sacituzumab ou Pembro+Chimio → 3L : Éribuline" colors={colors} />
        <Row label="1L PD-L1−, non-BRCA : Chimiothérapie → 2L : Sacituzumab → 3L : Éribuline" colors={colors} />
        <Row label="HER2-low/ultralow TN : introduire T-DXd dès 2ème ou 3ème ligne selon disponibilité" level="important" colors={colors} />
        <Row label="Performance status PS > 2 : soins palliatifs symptomatiques — discuter bénéfice/risque en RCP" level="critical" colors={colors} />
      </SectionCard>

      <View style={[g.evidBox, { backgroundColor: colors.muted }]}>
        <Text style={[g.evidText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          Bardia A, et al. ASCENT — N Engl J Med 2021; 384:1529 · Cortes J, et al. KEYNOTE-355 — N Engl J Med 2022; 387:217 · Curigliano G, et al. DESTINY-Breast06 — ASCO 2024 · Kaufman PA, EMBRACE — Lancet 2015
        </Text>
      </View>
    </>
  );
}

// ─── MAIN SCREEN ─────────────────────────────────────────────────────────────

export default function TnbcHub() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('neo');
  const bottomPad = Platform.OS === 'web' ? 100 : insets.bottom + 20;

  const tabs: { id: Tab; label: string; short: string }[] = [
    { id: 'neo', label: 'Néoadjuvant', short: 'Néo' },
    { id: 'adj', label: 'Adjuvant', short: 'Adj' },
    { id: 'met', label: 'Métastatique', short: 'Mét' },
  ];

  return (
    <View style={[g.root, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: t('nav.tnbc'),
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: ACCENT,
          headerTitleStyle: { fontFamily: 'Inter-SemiBold', color: colors.text, fontSize: 14 },
          headerShadowVisible: false,
        }}
      />

      <ScrollView
        contentContainerStyle={[g.scroll, { paddingBottom: bottomPad }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={[g.hero, { backgroundColor: ACCENT_LIGHT, borderColor: ACCENT_BORDER }]}>
          <View style={[g.heroIcon, { backgroundColor: ACCENT }]}>
            <Ionicons name="radio-button-on-outline" size={20} color="#FFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[g.heroTitle, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>
              Cancer du Sein Triple Négatif
            </Text>
            <Text style={[g.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              ER− / PR− / HER2− · ~15 % des cancers du sein · KEYNOTE-522 · ASCENT · DB06
            </Text>
          </View>
        </View>

        {/* Stats */}
        <View style={{ flexDirection: 'row', marginBottom: 14 }}>
          {[
            { label: 'des CBS', value: '15 %', sub: 'Incidence TN' },
            { label: 'pCR K522', value: '64,8 %', sub: '+Pembrolizumab' },
            { label: 'OS ASCENT', value: '12,1 m', sub: '2L Sacituzumab' },
          ].map((s, i) => (
            <View key={i} style={[g.statCard, { backgroundColor: colors.card, borderColor: colors.border, marginRight: i < 2 ? 7 : 0 }]}>
              <Text style={[g.statVal, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>{s.value}</Text>
              <Text style={[g.statLabel, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{s.label}</Text>
              <Text style={[g.statSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{s.sub}</Text>
            </View>
          ))}
        </View>

        {/* Tabs */}
        <View style={[g.tabBar, { backgroundColor: colors.muted, borderRadius: 14 }]}>
          {tabs.map((t) => (
            <TouchableOpacity
              key={t.id}
              style={[
                g.tabBtn,
                tab === t.id && [g.tabBtnActive, { backgroundColor: ACCENT, shadowColor: ACCENT }],
              ]}
              onPress={() => { Haptics.selectionAsync(); setTab(t.id); }}
              activeOpacity={0.8}
            >
              <Text style={[
                g.tabLabel,
                { color: tab === t.id ? '#FFF' : colors.mutedForeground, fontFamily: tab === t.id ? 'Inter-Bold' : 'Inter-Regular' },
              ]}>
                {t.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Content */}
        <View style={{ marginBottom: 8 }}>
          {tab === 'neo' && <NeoContent colors={colors} />}
          {tab === 'adj' && <AdjContent colors={colors} />}
          {tab === 'met' && <MetContent colors={colors} />}
        </View>

        {/* Disclaimer */}
        <View style={[g.disclaimer, { backgroundColor: colors.muted }]}>
          <Ionicons name="information-circle-outline" size={11} color={colors.mutedForeground} style={{ marginRight: 7, marginTop: 1 }} />
          <Text style={[g.disclaimerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            Outil d'aide à la décision — ne remplace pas le jugement clinique. Toute décision thérapeutique doit être validée en RCP multidisciplinaire.
          </Text>
        </View>

        <TouchableOpacity
          style={[g.backBtn, { borderColor: ACCENT, backgroundColor: ACCENT_LIGHT }]}
          onPress={() => router.back()}
          activeOpacity={0.8}
        >
          <Ionicons name="arrow-back-outline" size={15} color={ACCENT} style={{ marginRight: 8 }} />
          <Text style={[g.backBtnText, { color: ACCENT, fontFamily: 'Inter-SemiBold' }]}>{t('toolScreens.tdm1BackBtn')}</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

// ─── STYLES ──────────────────────────────────────────────────────────────────

const g = StyleSheet.create({
  root: { flex: 1 },
  scroll: { padding: 16 },
  hero: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, borderWidth: 1, padding: 14, marginBottom: 12 },
  heroIcon: { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  heroTitle: { fontSize: 15 },
  heroSub: { fontSize: 11, marginTop: 2, lineHeight: 16 },
  statCard: { flex: 1, borderRadius: 12, borderWidth: 1, padding: 10, alignItems: 'center' },
  statVal: { fontSize: 14 },
  statLabel: { fontSize: 9, marginTop: 2, textAlign: 'center' },
  statSub: { fontSize: 9, marginTop: 1, textAlign: 'center' },
  tabBar: { flexDirection: 'row', padding: 4, marginBottom: 14 },
  tabBtn: { flex: 1, alignItems: 'center', paddingVertical: 9, borderRadius: 10 },
  tabBtnActive: { shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 4, elevation: 3 },
  tabLabel: { fontSize: 13 },
  alertBanner: { flexDirection: 'row', alignItems: 'flex-start', padding: 11, borderRadius: 12, borderWidth: 1, marginBottom: 12 },
  alertText: { flex: 1, fontSize: 12, lineHeight: 17 },
  evidBox: { flexDirection: 'row', alignItems: 'flex-start', padding: 11, borderRadius: 12, marginBottom: 12 },
  evidText: { flex: 1, fontSize: 10, lineHeight: 15 },
  disclaimer: { flexDirection: 'row', alignItems: 'flex-start', padding: 12, borderRadius: 12, marginBottom: 12 },
  disclaimerText: { flex: 1, fontSize: 11, lineHeight: 16 },
  backBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 14, borderWidth: 1.5 },
  backBtnText: { fontSize: 15 },
});

const sc = StyleSheet.create({
  card: { borderRadius: 14, borderWidth: 1, padding: 14, marginBottom: 12 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  iconWrap: { width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  title: { fontSize: 13, flex: 1 },
  row: { flexDirection: 'row', alignItems: 'flex-start', padding: 6 },
  dot: { width: 5, height: 5, borderRadius: 2.5, marginTop: 7, marginRight: 9, flexShrink: 0 },
  rowLabel: { fontSize: 12, lineHeight: 18, marginBottom: 2 },
  rowDetail: { fontSize: 11, lineHeight: 16 },
  trial: { borderRadius: 8, borderWidth: 1, paddingHorizontal: 9, paddingVertical: 4, marginBottom: 10, alignSelf: 'flex-start' },
  trialText: { fontSize: 10 },
  statCell: { flex: 1, borderRadius: 9, borderWidth: 1, padding: 8, alignItems: 'center' },
  statVal: { fontSize: 13 },
  statLbl: { fontSize: 9, marginTop: 2, textAlign: 'center' },
});
