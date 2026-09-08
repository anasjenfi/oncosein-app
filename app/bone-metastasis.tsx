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

const ACCENT = '#B45309';
const ACCENT_LIGHT = '#B4530912';
const ACCENT_BORDER = '#B4530930';
const RED = '#EF4444';
const GREEN = '#16A34A';
const AMBER = '#F59E0B';
const VIOLET = '#7C3AED';

type Tab = 'eval' | 'agents' | 'urgences';

// ─── Sub-components ───────────────────────────────────────────────────────────

function SCard({ title, icon, children, colors, accentColor }: {
  title: string; icon: string;
  children: React.ReactNode;
  colors: ReturnType<typeof useColors>;
  accentColor?: string;
}) {
  const ac = accentColor ?? ACCENT;
  return (
    <View style={[s.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={s.cardHeader}>
        <View style={[s.cardIcon, { backgroundColor: ac + '18' }]}>
          <Ionicons name={icon as any} size={14} color={ac} />
        </View>
        <Text style={[s.cardTitle, { color: colors.text, fontFamily: 'Inter-Bold' }]}>{title}</Text>
      </View>
      {children}
    </View>
  );
}

type RowLevel = 'critical' | 'warning' | 'highlight' | 'safe' | 'ci';

function Row({ label, detail, level, colors }: {
  label: string; detail?: string; level?: RowLevel;
  colors: ReturnType<typeof useColors>;
}) {
  const dotColor =
    level === 'critical' || level === 'ci' ? RED :
    level === 'warning' ? AMBER :
    level === 'highlight' ? ACCENT :
    level === 'safe' ? GREEN : colors.mutedForeground;
  const bg =
    level === 'critical' || level === 'ci' ? RED + '08' :
    level === 'highlight' ? ACCENT_LIGHT :
    level === 'safe' ? GREEN + '08' : 'transparent';
  const bc =
    level === 'critical' || level === 'ci' ? RED + '22' :
    level === 'highlight' ? ACCENT_BORDER :
    level === 'safe' ? GREEN + '20' : 'transparent';
  const labelColor =
    level === 'critical' || level === 'ci' ? RED :
    level === 'highlight' ? ACCENT :
    level === 'safe' ? GREEN : colors.text;
  const fw =
    level === 'highlight' || level === 'critical' || level === 'ci' || level === 'safe'
      ? 'Inter-SemiBold' : 'Inter-Medium';
  return (
    <View style={[s.row, { backgroundColor: bg, borderColor: bc, borderWidth: bg !== 'transparent' ? 1 : 0, borderRadius: 9, marginBottom: 7 }]}>
      <View style={[s.dot, { backgroundColor: dotColor }]} />
      <View style={{ flex: 1 }}>
        <Text style={[s.rowLabel, { color: labelColor, fontFamily: fw }]}>{label}</Text>
        {detail ? <Text style={[s.rowDetail, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{detail}</Text> : null}
      </View>
    </View>
  );
}

function Banner({ text, level, colors }: { text: string; level: 'info' | 'warning' | 'critical' | 'safe'; colors: ReturnType<typeof useColors> }) {
  const color = level === 'critical' ? RED : level === 'warning' ? AMBER : level === 'safe' ? GREEN : ACCENT;
  const icon = level === 'critical' ? 'warning-outline' : level === 'warning' ? 'alert-circle-outline' : level === 'safe' ? 'checkmark-circle-outline' : 'information-circle-outline';
  return (
    <View style={[s.banner, { backgroundColor: color + '10', borderColor: color + '30' }]}>
      <Ionicons name={icon as any} size={12} color={color} style={{ marginRight: 7, marginTop: 1 }} />
      <Text style={[s.bannerText, { color, fontFamily: 'Inter-Medium' }]}>{text}</Text>
    </View>
  );
}

function ScoreBadge({ name, colors }: { name: string; colors: ReturnType<typeof useColors> }) {
  return (
    <View style={[s.badge, { backgroundColor: ACCENT_LIGHT, borderColor: ACCENT_BORDER }]}>
      <Text style={[s.badgeText, { color: ACCENT, fontFamily: 'Inter-SemiBold' }]}>{name}</Text>
    </View>
  );
}

function MirelRow({ score, label, desc, color }: { score: string; label: string; desc: string; color: string }) {
  return (
    <View style={[s.mirelRow, { borderColor: color + '35', backgroundColor: color + '08' }]}>
      <View style={[s.mirelScore, { backgroundColor: color }]}>
        <Text style={[s.mirelScoreText, { fontFamily: 'Inter-Bold' }]}>{score}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[s.mirelLabel, { color, fontFamily: 'Inter-Bold' }]}>{label}</Text>
        <Text style={[s.mirelDesc, { fontFamily: 'Inter-Regular' }]}>{desc}</Text>
      </View>
    </View>
  );
}

function RenalRow({ crCl, dose, colors }: { crCl: string; dose: string; colors: ReturnType<typeof useColors> }) {
  const isCI = dose.startsWith('CI');
  return (
    <View style={[s.renalRow, { backgroundColor: isCI ? RED + '08' : ACCENT_LIGHT, borderColor: isCI ? RED + '30' : ACCENT_BORDER }]}>
      <Text style={[s.renalCrCl, { color: isCI ? RED : ACCENT, fontFamily: 'Inter-Bold' }]}>{crCl}</Text>
      <Text style={[s.renalDose, { color: isCI ? RED : colors.text, fontFamily: isCI ? 'Inter-SemiBold' : 'Inter-Regular' }]}>{dose}</Text>
    </View>
  );
}

// ─── TAB 1 : Évaluation ──────────────────────────────────────────────────────

function EvalContent({ colors }: { colors: ReturnType<typeof useColors> }) {
  return (
    <>
      <Banner level="info" colors={colors}
        text="65–75 % des CBS métastatiques développent des métastases osseuses. 1ère localisation métastatique dans 50 % des cas. Les métastases osseuses sont la principale cause de morbidité en phase métastatique (SRE)." />

      <SCard title="Présentation Clinique & SRE" icon="pulse-outline" colors={colors}>
        <ScoreBadge name="SRE = Skeletal Related Events — Critère principal des essais de phase III" colors={colors} />
        <Row label="Douleur osseuse : symptôme le plus fréquent (60–70 %)" detail="Douleur mécanique (mouvement) ou inflammatoire (nuit) · Évaluer : EVA, localisation, caractère mécanique ou nocturne, retentissement fonctionnel · Ne pas minimiser — la douleur osseuse non contrôlée = facteur pronostique négatif qualité de vie" level="highlight" colors={colors} />
        <Row label="Fracture pathologique : 20–25 % des patients avec MO" detail="Sites à risque : fémur proximal, vertèbres, humérus, côtes · Douleur brutale, impotence fonctionnelle → imagerie en urgence · Mirels score pour évaluation du risque (voir ci-dessous)" level="critical" colors={colors} />
        <Row label="Compression médullaire : urgence oncologique (5–10 %)" detail="Signe d'alarme : douleur rachidienne + déficit neurologique (parésie, paresthésies membres inférieurs, troubles sphinctériens) → IRM médullaire en urgence (< 24h) · Voir onglet Urgences" level="critical" colors={colors} />
        <Row label="Hypercalcémie maligne : 10–20 % des MO" detail="Symptômes : nausées, polyurie, confusion, bradycardie, arrêt cardiaque · Calcémie corrigée > 2,75 mmol/L = hypercalcémie · > 3,5 mmol/L = urgence vitale · Voir onglet Urgences" level="critical" colors={colors} />
      </SCard>

      <SCard title="Imagerie des Métastases Osseuses" icon="desktop-outline" colors={colors}>
        <Row label="Scintigraphie osseuse 99mTc — dépistage standard" detail="Sensibilité élevée (90 %) · Spécificité faible (50–60 %) : faux positifs (arthrose, fracture, Paget) · Pas quantitative · Confirmer toute hyperfixation par TDM ou IRM · Recommandée pour bilan d'extension initial et surveillance à distance" level="highlight" colors={colors} />
        <Row label="TDM (scanner osseux) — spécificité élevée, fracture imminente" detail="Spécificité > 85 % · Analyse corticale fine → risque de fracture · Caractérise lésion : lytique, condensante, mixte · Guidage de biopsie scanner-guidée · Indispensable si Mirels élevé" level="highlight" colors={colors} />
        <Row label="IRM — gold standard compression médullaire + moelle osseuse" detail="Sensibilité 90–95 % pour moelle osseuse · IRM corps entier : bilan étendu des MO diffuses · Obligatoire pour compression médullaire · Pas de radiation · Longs délais → IRM urgente si signes neurologiques" colors={colors} />
        <Row label="TEP-TDM FDG — TN et HER2+, lésions lytiques" detail="Supérieure à la scinti pour TN et HER2+ · Moins efficace pour RH+ (métabolisme lent) · Détecte lésions extra-osseuses simultanément · Réponse thérapeutique : flare (fausse progression) en début de traitement efficace" colors={colors} />
        <Row label="Radiographie standard — analyse structurale simple" detail="Lésion lytique > 1 cm visible · Condensante (bisphosphonate, traitement) · Analyse corticale : intégrité, risque fracturaire · Utile en suivi simple et en contexte chirurgical" colors={colors} />
      </SCard>

      <SCard title="Score de Mirels — Risque de Fracture Pathologique" icon="bar-chart-outline" colors={colors}>
        <ScoreBadge name="Mirels 1989 — J Bone Joint Surg · Validé NCCN et ESMO" colors={colors} />
        <View style={[s.mirelTable, { backgroundColor: colors.muted, borderColor: colors.border }]}>
          {[
            ['Variable', 'Score 1', 'Score 2', 'Score 3'],
            ['Site', 'Membres sup.', 'Membres inf.', 'Péri-troch.'],
            ['Douleur', 'Légère', 'Modérée', 'Fonctionnelle'],
            ['Lésion', 'Blastique', 'Mixte', 'Lytique'],
            ['Taille', '< 1/3 cortex', '1/3–2/3', '> 2/3 cortex'],
          ].map((row, ri) => (
            <View key={ri} style={[s.mirelTableRow, ri === 0 && { backgroundColor: ACCENT_LIGHT }, { borderBottomColor: colors.border, borderBottomWidth: ri < 4 ? 1 : 0 }]}>
              {row.map((cell, ci) => (
                <Text key={ci} style={[s.mirelCell, {
                  color: ri === 0 ? ACCENT : colors.text,
                  fontFamily: ri === 0 || ci === 0 ? 'Inter-SemiBold' : 'Inter-Regular',
                  flex: ci === 0 ? 1.1 : 1,
                }]}>{cell}</Text>
              ))}
            </View>
          ))}
        </View>
        <View style={{ height: 10 }} />
        <MirelRow score="≤ 6" label="Risque faible — Traitement conservateur" desc="Radiochimiothérapie, antalgiques, agents osseux · Pas de chirurgie prophylactique recommandée" color={GREEN} />
        <View style={{ height: 6 }} />
        <MirelRow score="7–8" label="Risque intermédiaire — Discuter en RCP" desc="Chirurgie préventive à discuter selon localisation · RT prophylactique si chirurgie non retenue · Avis orthopédique systématique" color={AMBER} />
        <View style={{ height: 6 }} />
        <MirelRow score="≥ 9" label="Risque élevé — Chirurgie prophylactique recommandée" desc="Ostéosynthèse ou prothèse avant fracture · RT post-opératoire systématique · Urgence chirurgicale si ≥ 10 ou douleur fonctionnelle majeure" color={RED} />
      </SCard>

      <SCard title="Biomarqueurs du Remodelage Osseux" icon="trending-up" colors={colors}>
        <Row label="CTX-I (télopeptide C-terminal du collagène I) — résorption osseuse" detail="Marqueur prédit le risque de SRE · Élevé sous bisphosphonate = sous-traitement · Utile pour suivi de l'efficacité de l'agent osseux · Dosage sérique à jeun" colors={colors} />
        <Row label="Phosphatase alcaline osseuse (PAL osseuse)" detail="Élevée si métastases condensantes / réponse thérapeutique (flare) · Élevée si insuffisance hépatique (faux positif) → fractionner PAL totale / osseuse" colors={colors} />
        <Row label="NTX urinaire (télopeptide N-terminal)" detail="Marqueur de résorption osseuse · Moins utilisé que CTX en pratique · NTX élevé : risque d'événements osseux × 2–3" colors={colors} />
      </SCard>

      <View style={[s.refBox, { backgroundColor: colors.muted }]}>
        <Text style={[s.refText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          Mirels H, et al. J Bone Joint Surg Am 1989;71:1211 · Coleman RE, et al. Ann Oncol 2020;31:1650 · ESMO Metastatic Breast Cancer CPG 2021 · NCCN Breast Cancer v3.2024 · Theriault RL, et al. JCO 2014
        </Text>
      </View>
    </>
  );
}

// ─── TAB 2 : Agents Osseux ───────────────────────────────────────────────────

function AgentsContent({ colors }: { colors: ReturnType<typeof useColors> }) {
  return (
    <>
      <Banner level="info" colors={colors}
        text="Toute métastase osseuse confirmée → démarrer immédiatement un agent osseux (acide zolédronique OU dénosumab) indépendamment du traitement systémique. Bilan dentaire OBLIGATOIRE avant initiation." />

      <SCard title="Bilan Dentaire Pré-Traitement — OBLIGATOIRE" icon="warning-outline" colors={colors} accentColor={RED}>
        <Banner level="critical" colors={colors} text="Ne jamais démarrer un agent osseux sans panoramique dentaire + consultation dentaire en amont. L'ONJ est une complication grave et irréversible." />
        <View style={{ height: 6 }} />
        <Row label="Panoramique dentaire + examen ODF (odontostomatologie)" detail="Avant tout agent osseux · Délai parfois acceptable : 2–4 semaines si urgence thérapeutique · En urgence vitale : démarrer sans attendre mais consigner la décision en RCP" level="critical" colors={colors} />
        <Row label="Traitements dentaires invasifs préalables" detail="Extractions, implants, chirurgie parodontale : à réaliser AVANT l'agent osseux · Laisser cicatriser 4 à 6 semaines avant de démarrer · Pendant agent osseux : pas d'extraction si possible — soins conservateurs préférés" level="critical" colors={colors} />
        <Row label="Hygiène bucco-dentaire renforcée tout au long du traitement" detail="Brossage 2×/j · Fil dentaire · Bain de bouche chlorhexidine hebdomadaire · Contrôle dentaire tous les 6 mois sous traitement · Identifier précocement mucosite, exposition osseuse" level="warning" colors={colors} />
        <Row label="Facteurs de risque majorés d'ONJ" detail="Chimio concomitante · Corticothérapie prolongée · Tabagisme · Diabète · Mauvaise hygiène bucco-dentaire · Durée d'exposition cumulée à l'agent osseux ≥ 2 ans" level="warning" colors={colors} />
        <Row label="Prise en charge de l'ONJ confirmée" detail="Grade 1 : bains de bouche antiseptiques, surveillance · Grade 2 : antibiothérapie (amoxicilline 2–3 g/j × 3 semaines OU métronidazole), débridement conservateur · Grade 3 : chirurgie résectrice + antibiothérapie · Suspendre l'agent osseux le temps de la guérison" level="critical" colors={colors} />
      </SCard>

      <SCard title="Acide Zolédronique (Zometa) 4 mg IV" icon="water-outline" colors={colors}>
        <ScoreBadge name="ESMO Grade IA · NCCN catégorie 1 · Standard tous sous-types CBS" colors={colors} />
        <Row label="Posologie standard : 4 mg IV sur 15 minutes minimum" detail="Q4 semaines les 12 premiers mois · Puis q12 semaines si stabilité (ZOOM trial : q12S non-inférieur en SRE) · Perfusion > 15 min obligatoire (néphrotoxicité si débit trop rapide)" level="highlight" colors={colors} />
        <Row label="Ajustement rénal OBLIGATOIRE — Cockcroft-Gault avant chaque perfusion" level="critical" colors={colors} />
        <View style={{ marginBottom: 8 }}>
          <RenalRow crCl="> 60 mL/min" dose="4,0 mg (dose pleine)" colors={colors} />
          <RenalRow crCl="50–60 mL/min" dose="3,5 mg" colors={colors} />
          <RenalRow crCl="40–49 mL/min" dose="3,3 mg" colors={colors} />
          <RenalRow crCl="30–39 mL/min" dose="3,0 mg" colors={colors} />
          <RenalRow crCl="< 30 mL/min" dose="CI absolue — utiliser dénosumab" colors={colors} />
        </View>
        <Row label="Hydratation avant perfusion : 500 mL NaCl 0,9 % si insuffisance rénale limite" detail="Créatinine sérique AVANT chaque cycle · Si élévation > 0,5 mg/dL (IIR) → retarder, réévaluer · Éviter AINS et produits de contraste le jour de la perfusion" level="warning" colors={colors} />
        <Row label="Calcium + Vitamine D : supplémentation systématique" detail="Calcium 500 mg/j + Vitamine D 400 UI/j minimum · Prévention hypocalcémie (fréquente en cas de lésions ostéoblastiques actives) · Calcémie corrigée à surveiller q4–8 semaines" level="highlight" colors={colors} />
        <Row label="ZOOM Trial (Hortobagyi 2017) : q12S vs q4S à partir de M12" detail="Non-infériorité confirmée pour taux de SRE · Moins de toxicités rénales · Gain de confort patient · Aujourd'hui recommandé par ESMO après 12 mois de traitement mensuel bien toléré" colors={colors} />
      </SCard>

      <SCard title="Dénosumab (Xgeva) 120 mg SC" icon="shield" colors={colors} accentColor={VIOLET}>
        <ScoreBadge name="Étude 20050103 (Stopeck 2010 — Lancet) · Supériorité sur acide zolédronique pour SRE" colors={colors} />
        <Row label="Posologie : 120 mg SC toutes les 4 semaines — NO rénal adjustment" detail="1ère injection : D1, J8 (cycle 1 uniquement si calcémie à la limite) puis q4 semaines · Avantage majeur : pas d'ajustement rénal → utilisable si CrCl < 30 mL/min" level="highlight" colors={colors} />
        <Row label="Supériorité vs acide zolédronique pour prévention des SRE" detail="Étude 20050103 (TNBC/RH+/HER2+) : délai 1er SRE allongé (HR 0,82, p = 0,01) · Pas de différence OS ou PFS · Préféré chez patiente avec insuffisance rénale ou veine difficile" level="highlight" colors={colors} />
        <Row label="ATTENTION : arrêt brutal interdit — risque de rebond osseux sévère" detail="Arrêt dénosumab sans relais → poussée résorptive osseuse → fractures vertébrales multiples · Si arrêt nécessaire (fin de traitement, toxicité) → basculer vers bisphosphonate (ZA IV ou ibandronate oral) avant arrêt · Délai entre dernier dénosumab et bisphosphonate : 6 mois" level="critical" colors={colors} />
        <Row label="Hypocalcémie plus fréquente qu'avec ZA" detail="Calcémie corrigée avant chaque injection · Supplémentation Ca2+ 500 mg/j + Vit D 400 UI/j obligatoire · Surveillance accrue si : insuffisance rénale, hypoparathyroïdie, malabsorption" level="warning" colors={colors} />
        <Row label="ONJ : même risque qu'avec l'acide zolédronique" detail="Bilan dentaire identique · Même protocole de prévention et prise en charge · Pas de différence de risque ONJ entre ZA et dénosumab (méta-analyses)" level="warning" colors={colors} />
      </SCard>

      <SCard title="Choix entre Acide Zolédronique et Dénosumab" icon="git-branch" colors={colors}>
        {[
          { label: 'CrCl > 60 mL/min, accès veineux correct', choice: 'Acide zolédronique 4 mg IV', color: ACCENT },
          { label: 'CrCl 30–60 mL/min', choice: 'ZA dose réduite OU dénosumab (préféré)', color: AMBER },
          { label: 'CrCl < 30 mL/min / insuffisance rénale sévère', choice: 'Dénosumab 120 mg SC (de choix)', color: VIOLET },
          { label: 'Veine difficile / refus IV / domicile difficile', choice: 'Dénosumab 120 mg SC', color: VIOLET },
          { label: 'Grossesse ou souhait de grossesse', choice: 'Aucun agent osseux — différer', color: RED },
          { label: 'Prévention fracture : score Mirels ≥ 9', choice: 'Chirurgie prophylactique + RT + agent osseux', color: RED },
        ].map((r, i) => (
          <View key={i} style={[s.choiceRow, { borderColor: colors.border }]}>
            <View style={{ flex: 1 }}>
              <Text style={[s.choiceSit, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{r.label}</Text>
              <Text style={[s.choiceDec, { color: r.color, fontFamily: 'Inter-SemiBold' }]}>{r.choice}</Text>
            </View>
          </View>
        ))}
      </SCard>

      <SCard title="Radiothérapie Antalgique des Métastases Osseuses" icon="flash-outline" colors={colors}>
        <Row label="Efficacité antalgique : 60–80 % des patients soulagés" detail="Délai d'action : 2–4 semaines · Réponse complète (douleur = 0) : 30 % · RT ne remplace pas l'agent osseux mais le complète" level="highlight" colors={colors} />
        <Row label="Dose unique 8 Gy — standard pour métastase douloureuse non compliquée" detail="8 Gy × 1 = efficacité identique à 20 Gy × 5 ou 30 Gy × 10 · Moins de déplacements patient · Retraitement possible si rechute locale" level="highlight" colors={colors} />
        <Row label="Fractionnement court (20 Gy / 5 fractions) : si risque de fracture ou moelle osseuse à protéger" detail="Vertèbres : 20 Gy/5 F ou 30 Gy/10 F · Péri-trochantérien : avis orthopédique avant RT seule" level="warning" colors={colors} />
        <Row label="Radiothérapie stéréotaxique osseuse (SBRT) — lésions oligométastatiques" detail="1–3 métastases osseuses isolées · 24 Gy / 3 F ou 16 Gy / 1 F · Taux de contrôle local > 90 % à 2 ans · Discuter en RCP oncologie/radiothérapie · Centre spécialisé requis" colors={colors} />
        <Row label="Samarium/Radium-223 (Xofigo) : spécifique de l'os — hors AMM CBS" detail="AMM : cancer de prostate. Pas d'indication AMM dans le CBS · Essai RADIANT en cours pour CBS" colors={colors} />
      </SCard>

      <View style={[s.refBox, { backgroundColor: colors.muted }]}>
        <Text style={[s.refText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          Stopeck AT, et al. Dénosumab — JAMA 2010;303:1571 · Hortobagyi GN, et al. ZOOM — Ann Oncol 2017;28:1463 · ESMO Metastatic BC CPG 2021 · NCCN Breast v3.2024 · Coleman RE, et al. Ann Oncol 2020 · Lutz S, et al. ASTRO RT palliation — JCO 2011
        </Text>
      </View>
    </>
  );
}

// ─── TAB 3 : Urgences ────────────────────────────────────────────────────────

function UrgencesContent({ colors }: { colors: ReturnType<typeof useColors> }) {
  return (
    <>
      <Banner level="critical" colors={colors}
        text="Compression médullaire et hypercalcémie maligne sévère (Ca > 3,5 mmol/L) sont des urgences oncologiques absolues. Délai de prise en charge < 24 h pour la compression médullaire." />

      <SCard title="Compression Médullaire — Protocole Urgence" icon="warning-outline" colors={colors} accentColor={RED}>
        <Row label="URGENCE — IRM médullaire entier < 24 h dès signes neurologiques" detail="Signes d'alarme : douleur dorsale/lombaire + faiblesse membres inférieurs, paresthésies, troubles urinaires ou fécaux · Tout signe neurologique inexpliqué chez patient avec CBS métastatique = compression médullaire jusqu'à preuve du contraire" level="critical" colors={colors} />
        <Row label="ÉTAPE 1 — Dexaméthasone immédiate (avant IRM si délai)" detail="16 mg/j IV ou PO en dose de charge · Puis 4 mg × 4/j (16 mg/j) · Réduire progressivement après début RT · Mécanisme : réduction œdème périmédullaire → soulagement rapide (24–48h)" level="critical" colors={colors} />
        <Row label="ÉTAPE 2 — Radiothérapie décompressive (traitement de référence)" detail="Indication : majorité des compressions médullaires sans instabilité vertébrale · Délai idéal : < 24 h après diagnostic · 20 Gy / 5 fractions ou 30 Gy / 10 fractions · Traitement ambulatoire possible si patient stable" level="critical" colors={colors} />
        <Row label="ÉTAPE 3 — Chirurgie décompressive : indications spécifiques" detail="① Instabilité vertébrale mécanique (score SINS ≥ 7 → avis neurochirurgie) · ② Progression neurologique sous RT en cours · ③ Nécessité de biopsie diagnostique (rechute à distance sans histologie osseuse) · ④ Absence d'amélioration sous RT après 48h" level="warning" colors={colors} />
        <Row label="Pronostic fonctionnel — LA marche avant le traitement est le facteur n°1" detail="Marche conservée avant traitement : 80–90 % marchent après RT · Paraplégie partielle : 40–60 % récupèrent la marche · Paraplégie complète > 24h : < 5–10 % récupèrent · Le pronostic justifie l'extrême urgence" level="critical" colors={colors} />
        <Row label="Score de stabilité vertébrale SINS (Spinal Instability Neoplastic Score)" detail="Évalue instabilité → décision chirurgicale · ≤ 6 : stable → RT seule · 7–12 : indéterminé → avis chirurgical · ≥ 13 : instable → chirurgie prioritaire · Items : localisation, douleur mécanique, lésion osseuse, alignement, condensation vertébrale, implication costo-vertébrale" level="highlight" colors={colors} />
        <Row label="Vertébroplastie / Kyphoplastie" detail="Indications : fracture-tassement vertébrale avec douleur, sans compression médullaire · Ciment acrylique intra-vertébral · Soulagement douloureux rapide (48–72h) · CI si extension épidurale menaçante" colors={colors} />
      </SCard>

      <SCard title="Hypercalcémie Maligne — Protocole Traitement" icon="pulse-outline" colors={colors} accentColor={VIOLET}>
        <View style={[s.caTable, { backgroundColor: colors.muted, borderColor: colors.border }]}>
          {[
            ['Sévérité', 'Ca corrigé', 'Urgence'],
            ['Légère', '2,75–3,0 mmol/L', 'Traitement ambulatoire'],
            ['Modérée', '3,0–3,5 mmol/L', 'Hospitalisation'],
            ['Sévère', '> 3,5 mmol/L', 'URGENCE VITALE'],
          ].map((row, ri) => (
            <View key={ri} style={[s.caTableRow, ri === 0 && { backgroundColor: VIOLET + '15' }, { borderBottomColor: colors.border, borderBottomWidth: ri < 3 ? 1 : 0 }]}>
              <Text style={[s.caCell, { color: ri === 3 ? RED : ri === 0 ? VIOLET : colors.text, fontFamily: ri === 0 || ri === 3 ? 'Inter-SemiBold' : 'Inter-Regular', flex: 1 }]}>{row[0]}</Text>
              <Text style={[s.caCell, { color: ri === 0 ? VIOLET : colors.text, fontFamily: ri === 0 ? 'Inter-SemiBold' : 'Inter-Regular', flex: 1.4 }]}>{row[1]}</Text>
              <Text style={[s.caCell, { color: ri === 3 ? RED : ri === 0 ? VIOLET : AMBER, fontFamily: ri === 0 || ri === 3 ? 'Inter-SemiBold' : 'Inter-Medium', flex: 1.6 }]}>{row[2]}</Text>
            </View>
          ))}
        </View>
        <View style={{ height: 10 }} />
        <Row label="Formule calcium corrigé : Ca mesuré + 0,02 × (40 − albumine en g/L)" detail="Toujours corriger la calcémie par l'albuminémie · Hypoalbuminémie fréquente en oncologie → sous-estimation de l'hypercalcémie" level="highlight" colors={colors} />
        <Row label="ÉTAPE 1 — Hyperhydratation NaCl 0,9 % (200–300 mL/h × 2–4 h)" detail="Dilution calcique + calciurèse forcée · Objectif : diurèse ≥ 150 mL/h · Furosémide : uniquement si surcharge hydrique (pas en 1ère intention) · Surveiller entrées/sorties, kaliémie" level="critical" colors={colors} />
        <Row label="ÉTAPE 2 — Acide Zolédronique 4 mg IV sur 15 min (après réhydratation)" detail="Délai d'action : 24–72h · Durée d'action : 4–6 semaines · Effet le plus durable des bisphosphonates · Nécessite CrCl > 35 mL/min · Vérifier créatinine après réhydratation avant injection" level="critical" colors={colors} />
        <Row label="Calcitonine 4–8 UI/kg IM / SC toutes les 6–12h — effet rapide (4–6h)" detail="Réduction rapide Ca : 0,3–0,5 mmol/L en quelques heures · Effet fugace : tachyphylaxie en 24–48h · Utiliser en BRIDGE en attendant l'effet de ZA · Bien tolérée, peu d'effets indésirables" level="highlight" colors={colors} />
        <Row label="Dénosumab 120 mg SC × 3 injections (J1, J8, J15) si CI à ZA (CrCl < 30)" detail="Étude AMG 162 : efficacité sur hypercalcémie réfractaire aux bisphosphonates · Délai d'action : 4–7 jours · Utile en cas d'insuffisance rénale sévère · Seule option validée si ZA impossible" level="highlight" colors={colors} />
        <Row label="Cinacalcet (Mimpara) : si PTHrP très élevé" detail="Rare : hypercalcémie PTHrP-médiée · Nausées fréquentes · Rôle limité en oncologie" colors={colors} />
        <Row label="Dialyse : hypercalcémie réfractaire avec insuffisance rénale associée" detail="Dernier recours · Ca > 4 mmol/L avec IRA oligoanurique · Réanimation médicale · Discuter objectif de soins avec patient et famille" level="warning" colors={colors} />
      </SCard>

      <SCard title="Fracture Pathologique — Prise en Charge" icon="cut-outline" colors={colors}>
        <Row label="Fracture complète des membres porteurs (fémur, tibia) → chirurgie en urgence relative" detail="Ostéosynthèse (enclouage centromédullaire, plaque) ou prothèse · RT post-opératoire systématique (consolidation, contrôle local) · Rééducation précoce (J2 post-op) si état général permettant" level="critical" colors={colors} />
        <Row label="Fracture vertébrale sans compression → vertébroplastie ± RT" detail="Kyphoplastie : restaure hauteur vertébrale, réduit cyphose · Analgésie rapide (48–72h) · RT complémentaire si lésion lytique active" level="warning" colors={colors} />
        <Row label="Fracture humérale proximale" detail="Prothèse humérale (> 50 ans) ou ostéosynthèse (sujet jeune) · Rééducation de l'épaule · RT post-op si lésion lytique" colors={colors} />
        <Row label="RT post-opératoire systématique après ostéosynthèse sur métastase" detail="Commence à J14 post-op (cicatrisation) · Réduit risque de descellement de l'implant · Volume incluant tout le lit tumoral + implant · 30 Gy / 10 fractions standard" level="highlight" colors={colors} />
        <Row label="Contre-indication à la chirurgie (fragile, survie < 3 mois estimée)" detail="RT palliative seule + orthèses · Antalgiques paliers II–III · Kiné de maintien · Discussion de l'objectif de soins en équipe pluriprofessionnelle" level="warning" colors={colors} />
      </SCard>

      <SCard title="Douleur Osseuse — Prise en Charge Multimodale" icon="heart" colors={colors}>
        <Row label="Paliers OMS : adaptation rapide en oncologie" detail="Palier I (paracétamol) → Palier II (tramadol, codéine) → Palier III (morphine, oxycodone, fentanyl) · Pas de résistance au palier III en oncologie si nécessaire · Privilégier formes à libération prolongée + action rapide en rescue" level="highlight" colors={colors} />
        <Row label="AINS en CBS métastatique : prudence" detail="Efficaces sur douleurs osseuses · CI si : chimio concomitante (toxicité rénale cumulée), corticothérapie, pathologie rénale, traitement anti-agrégant · Durée limitée · IPP systématique" level="warning" colors={colors} />
        <Row label="Corticoïdes (dexaméthasone 4–8 mg/j) : douleur osseuse + œdème péri-tumoral" detail="Efficaces rapidement (24–48h) · Durée limitée (effets secondaires cumulatifs) · Utile en crises douloureuses aiguës ou compression sans urgence chirurgicale" colors={colors} />
        <Row label="Bisphosphonates et dénosumab ont un effet antalgique propre" detail="Délai 2–4 semaines · Réduction EVA modeste mais durable · Complément aux antalgiques habituels" colors={colors} />
        <Row label="Soins de support : kinésithérapie, psychologie, équipe douleur" detail="Ne jamais dissocier le traitement antalgique médicamenteux du soutien non-pharmacologique · Orthèses si instabilité · Référer à l'équipe douleur si EVA > 5 malgré palier II" colors={colors} />
      </SCard>

      <View style={[s.refBox, { backgroundColor: colors.muted }]}>
        <Text style={[s.refText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          ESMO Supportive Care Guidelines — Hypercalcemia 2021 · ESMO Bone Metastases CPG 2020 · Loblaw DA, et al. JCO 2005 (compression médullaire) · Stewart AF, et al. NEJM 2005 (hypercalcémie) · Fisher CG, et al. SINS score — Spine 2010 · NCCN Bone Metastases v2.2024
        </Text>
      </View>
    </>
  );
}

// ─── MAIN SCREEN ─────────────────────────────────────────────────────────────

export default function BoneMetastasis() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('eval');
  const bottomPad = Platform.OS === 'web' ? 100 : insets.bottom + 20;

  const tabs: { id: Tab; label: string }[] = [
    { id: 'eval', label: t('toolScreens.evaluation') },
    { id: 'agents', label: t('toolScreens.boneAgents') },
    { id: 'urgences', label: t('toolScreens.boneUrgences') },
  ];

  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: t('nav.bone'),
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: ACCENT,
          headerTitleStyle: { fontFamily: 'Inter-SemiBold', color: colors.text, fontSize: 14 },
          headerShadowVisible: false,
        }}
      />
      <ScrollView
        contentContainerStyle={[s.scroll, { paddingBottom: bottomPad }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={[s.hero, { backgroundColor: ACCENT_LIGHT, borderColor: ACCENT_BORDER }]}>
          <View style={[s.heroIcon, { backgroundColor: ACCENT }]}>
            <Ionicons name="layers-outline" size={20} color="#FFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[s.heroTitle, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>
              Métastases Osseuses
            </Text>
            <Text style={[s.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              Score de Mirels · ZA · Dénosumab · ONJ · Compression médullaire · Hypercalcémie
            </Text>
          </View>
        </View>

        {/* Stats */}
        <View style={{ flexDirection: 'row', marginBottom: 14 }}>
          {[
            { value: '65–75 %', label: 'des CBS mét.', sub: 'ont des MO' },
            { value: '≥ 9', label: 'Score Mirels', sub: 'Chirurgie prophyl.' },
            { value: '< 24 h', label: 'Compression méd.', sub: 'IRM + déxa' },
          ].map((st, i) => (
            <View key={i} style={[s.statCard, { backgroundColor: colors.card, borderColor: colors.border, marginRight: i < 2 ? 7 : 0 }]}>
              <Text style={[s.statVal, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>{st.value}</Text>
              <Text style={[s.statLbl, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{st.label}</Text>
              <Text style={[s.statSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{st.sub}</Text>
            </View>
          ))}
        </View>

        {/* Alert */}
        <View style={[s.banner, { backgroundColor: RED + '10', borderColor: RED + '30', marginBottom: 14 }]}>
          <Ionicons name="warning-outline" size={12} color={RED} style={{ marginRight: 7, marginTop: 1 }} />
          <Text style={[s.bannerText, { color: RED, fontFamily: 'Inter-SemiBold' }]}>
            Bilan dentaire OBLIGATOIRE avant tout agent osseux (ZA ou dénosumab). Pas d'extraction dentaire sans arrêt préalable de l'agent osseux ≥ 4 semaines.
          </Text>
        </View>

        {/* Tabs */}
        <View style={[s.tabBar, { backgroundColor: colors.muted, borderRadius: 14 }]}>
          {tabs.map((t) => (
            <TouchableOpacity
              key={t.id}
              style={[s.tabBtn, tab === t.id && [s.tabActive, { backgroundColor: ACCENT, shadowColor: ACCENT }]]}
              onPress={() => { Haptics.selectionAsync(); setTab(t.id); }}
              activeOpacity={0.8}
            >
              <Text style={[s.tabLabel, {
                color: tab === t.id ? '#FFF' : colors.mutedForeground,
                fontFamily: tab === t.id ? 'Inter-Bold' : 'Inter-Regular',
                fontSize: 11,
              }]}>
                {t.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ marginBottom: 8 }}>
          {tab === 'eval' && <EvalContent colors={colors} />}
          {tab === 'agents' && <AgentsContent colors={colors} />}
          {tab === 'urgences' && <UrgencesContent colors={colors} />}
        </View>

        <View style={[s.disclaimer, { backgroundColor: colors.muted }]}>
          <Ionicons name="information-circle-outline" size={11} color={colors.mutedForeground} style={{ marginRight: 7, marginTop: 1 }} />
          <Text style={[s.disclaimerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            Basé sur ESMO Bone Metastases CPG 2020 · ESMO Supportive Care 2021 · NCCN Breast/Bone Metastases v3.2024 · ASCO Bisphosphonates Guidelines 2017. Ne remplace pas le jugement clinique. Toute décision validée en RCP.
          </Text>
        </View>

        <TouchableOpacity
          style={[s.backBtn, { borderColor: ACCENT, backgroundColor: ACCENT_LIGHT }]}
          onPress={() => router.back()}
          activeOpacity={0.8}
        >
          <Ionicons name="arrow-back-outline" size={15} color={ACCENT} style={{ marginRight: 8 }} />
          <Text style={[s.backBtnText, { color: ACCENT, fontFamily: 'Inter-SemiBold' }]}>{t('toolScreens.tdm1BackBtn')}</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 },
  scroll: { padding: 16 },
  hero: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, borderWidth: 1, padding: 14, marginBottom: 12 },
  heroIcon: { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  heroTitle: { fontSize: 15 },
  heroSub: { fontSize: 11, marginTop: 2, lineHeight: 16 },
  statCard: { flex: 1, borderRadius: 12, borderWidth: 1, padding: 10, alignItems: 'center' },
  statVal: { fontSize: 12 },
  statLbl: { fontSize: 9, marginTop: 2, textAlign: 'center' },
  statSub: { fontSize: 9, marginTop: 1, textAlign: 'center' },
  banner: { flexDirection: 'row', alignItems: 'flex-start', padding: 11, borderRadius: 12, borderWidth: 1, marginBottom: 12 },
  bannerText: { flex: 1, fontSize: 12, lineHeight: 17 },
  tabBar: { flexDirection: 'row', padding: 4, marginBottom: 14 },
  tabBtn: { flex: 1, alignItems: 'center', paddingVertical: 9, borderRadius: 10 },
  tabActive: { shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 4, elevation: 3 },
  tabLabel: { textAlign: 'center' },
  card: { borderRadius: 14, borderWidth: 1, padding: 14, marginBottom: 12 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  cardIcon: { width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  cardTitle: { fontSize: 13, flex: 1 },
  row: { flexDirection: 'row', alignItems: 'flex-start', padding: 6 },
  dot: { width: 5, height: 5, borderRadius: 2.5, marginTop: 7, marginRight: 9, flexShrink: 0 },
  rowLabel: { fontSize: 12, lineHeight: 18, marginBottom: 2 },
  rowDetail: { fontSize: 11, lineHeight: 16 },
  badge: { borderRadius: 8, borderWidth: 1, paddingHorizontal: 9, paddingVertical: 4, marginBottom: 10, alignSelf: 'flex-start' },
  badgeText: { fontSize: 10 },
  mirelTable: { borderRadius: 10, borderWidth: 1, overflow: 'hidden', marginBottom: 8 },
  mirelTableRow: { flexDirection: 'row', paddingVertical: 7, paddingHorizontal: 8 },
  mirelCell: { fontSize: 10, paddingRight: 4 },
  mirelRow: { flexDirection: 'row', alignItems: 'flex-start', borderRadius: 10, borderWidth: 1.5, padding: 10, marginBottom: 4 },
  mirelScore: { borderRadius: 8, paddingHorizontal: 8, paddingVertical: 5, marginRight: 12, minWidth: 32, alignItems: 'center', justifyContent: 'center' },
  mirelScoreText: { color: '#FFF', fontSize: 12 },
  mirelLabel: { fontSize: 12, marginBottom: 3 },
  mirelDesc: { fontSize: 10, lineHeight: 15, color: '#6B7280' },
  renalRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderRadius: 8, borderWidth: 1, paddingHorizontal: 10, paddingVertical: 7, marginBottom: 5 },
  renalCrCl: { fontSize: 11 },
  renalDose: { fontSize: 11 },
  choiceRow: { borderBottomWidth: 1, paddingVertical: 9 },
  choiceSit: { fontSize: 11, lineHeight: 16, marginBottom: 2 },
  choiceDec: { fontSize: 12 },
  caTable: { borderRadius: 10, borderWidth: 1, overflow: 'hidden', marginBottom: 8 },
  caTableRow: { flexDirection: 'row', paddingVertical: 8, paddingHorizontal: 8 },
  caCell: { fontSize: 10, paddingRight: 4 },
  disclaimer: { flexDirection: 'row', alignItems: 'flex-start', padding: 12, borderRadius: 12, marginBottom: 12 },
  disclaimerText: { flex: 1, fontSize: 11, lineHeight: 16 },
  backBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 14, borderWidth: 1.5 },
  backBtnText: { fontSize: 15 },
  refBox: { flexDirection: 'row', alignItems: 'flex-start', padding: 11, borderRadius: 12, marginBottom: 12 },
  refText: { flex: 1, fontSize: 10, lineHeight: 15 },
});
