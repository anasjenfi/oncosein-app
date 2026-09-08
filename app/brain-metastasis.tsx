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

const ACCENT = '#4F46E5';
const ACCENT_LIGHT = '#4F46E512';
const ACCENT_BORDER = '#4F46E530';
const RED = '#EF4444';
const GREEN = '#16A34A';
const AMBER = '#F59E0B';
const TEAL = '#0D9488';
const PINK = '#BE185D';

type Tab = 'eval' | 'local' | 'systemic';

// ─── Sub-components ───────────────────────────────────────────────────────────

function SCard({ title, icon, children, colors, ac }: {
  title: string; icon: string;
  children: React.ReactNode;
  colors: ReturnType<typeof useColors>;
  ac?: string;
}) {
  const col = ac ?? ACCENT;
  return (
    <View style={[s.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={s.cardHdr}>
        <View style={[s.cardIco, { backgroundColor: col + '18' }]}>
          <Ionicons name={icon as any} size={14} color={col} />
        </View>
        <Text style={[s.cardTit, { color: colors.text, fontFamily: 'Inter-Bold' }]}>{title}</Text>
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
  const dot =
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
  const lc =
    level === 'critical' || level === 'ci' ? RED :
    level === 'highlight' ? ACCENT :
    level === 'safe' ? GREEN : colors.text;
  const ff =
    level === 'highlight' || level === 'critical' || level === 'ci' || level === 'safe'
      ? 'Inter-SemiBold' : 'Inter-Medium';
  return (
    <View style={[s.row, { backgroundColor: bg, borderColor: bc, borderWidth: bg !== 'transparent' ? 1 : 0, borderRadius: 9, marginBottom: 7 }]}>
      <View style={[s.dot, { backgroundColor: dot }]} />
      <View style={{ flex: 1 }}>
        <Text style={[s.rowLbl, { color: lc, fontFamily: ff }]}>{label}</Text>
        {detail ? <Text style={[s.rowDtl, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{detail}</Text> : null}
      </View>
    </View>
  );
}

function Banner({ text, level, colors }: { text: string; level: 'info' | 'warning' | 'critical' | 'safe'; colors: ReturnType<typeof useColors> }) {
  const c = level === 'critical' ? RED : level === 'warning' ? AMBER : level === 'safe' ? GREEN : ACCENT;
  const ic = level === 'critical' ? 'warning-outline' : level === 'warning' ? 'alert-circle-outline' : level === 'safe' ? 'checkmark-circle-outline' : 'information-circle-outline';
  return (
    <View style={[s.banner, { backgroundColor: c + '10', borderColor: c + '30' }]}>
      <Ionicons name={ic as any} size={12} color={c} style={{ marginRight: 7, marginTop: 1 }} />
      <Text style={[s.bannerTxt, { color: c, fontFamily: 'Inter-Medium' }]}>{text}</Text>
    </View>
  );
}

function TrialBadge({ name, colors }: { name: string; colors: ReturnType<typeof useColors> }) {
  return (
    <View style={[s.trial, { backgroundColor: ACCENT_LIGHT, borderColor: ACCENT_BORDER }]}>
      <Text style={[s.trialTxt, { color: ACCENT, fontFamily: 'Inter-SemiBold' }]}>{name}</Text>
    </View>
  );
}

function GPARow({ score, os, color }: { score: string; os: string; color: string }) {
  return (
    <View style={[s.gpaRow, { borderColor: color + '35', backgroundColor: color + '08' }]}>
      <View style={[s.gpaScore, { backgroundColor: color }]}>
        <Text style={[s.gpaScoreTxt, { fontFamily: 'Inter-Bold' }]}>{score}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[s.gpaOS, { color, fontFamily: 'Inter-Bold' }]}>{os}</Text>
        <Text style={[s.gpaLbl, { color: '#6B7280', fontFamily: 'Inter-Regular' }]}>Survie médiane (CBS)</Text>
      </View>
    </View>
  );
}

function DrugChip({ name, detail, color, colors }: { name: string; detail: string; color: string; colors: ReturnType<typeof useColors> }) {
  return (
    <View style={[s.chip, { borderColor: color + '40', backgroundColor: color + '10' }]}>
      <Text style={[s.chipName, { color, fontFamily: 'Inter-Bold' }]}>{name}</Text>
      <Text style={[s.chipDtl, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{detail}</Text>
    </View>
  );
}

// ─── TAB 1 : Évaluation & Classification ─────────────────────────────────────

function EvalContent({ colors }: { colors: ReturnType<typeof useColors> }) {
  return (
    <>
      <Banner level="info" colors={colors}
        text="Métastases cérébrales (MC) : 15–30 % des CBS métastatiques. HER2+ : risque le plus élevé (30–50 %). TN : 25–35 %. RH+ : 15–20 %." />

      <SCard title="Présentation Clinique" icon="pulse-outline" colors={colors}>
        <Row label="Céphalées (50 %) — signe le plus fréquent" detail="Céphalées matinales aggravées au décubitus (HICP) · Nausées/vomissements · Aggravation progressive · Distinguer des céphalées de tension (positionnelles, matinales = alerte)" level="highlight" colors={colors} />
        <Row label="Déficits neurologiques focaux (30–40 %)" detail="Hémiparésie, trouble du langage (aphasie), hémianopsie, trouble de la coordination (cervelet) · Localisation du déficit oriente sur la topographie des lésions" colors={colors} />
        <Row label="Crises épileptiques (20–25 %)" detail="Focales ou généralisées · Toute crise nouvelle chez patient CBS métastatique → IRM cérébrale en urgence · Antiépileptique non inducteur enzymatique si traitement (lévétiracétam, lacosamide) · Pas de prophylaxie systématique si pas de crise" level="warning" colors={colors} />
        <Row label="Troubles cognitifs, de la personnalité et de la vigilance" detail="Altération mémoire, désorientation, ralentissement psychomoteur · Parfois forme trompeuse (syndrome frontal) · Déclin cognitif brutal = urgence IRM" level="warning" colors={colors} />
        <Row label="Syndrome cérébelleux (métastases fosse postérieure)" detail="Ataxie, dysmétrie, nystagmus · Fréquent dans CBS (cervelet bien vascularisé) · Risque de compression du 4ème ventricule → hydrocéphalie → URGENCE" level="critical" colors={colors} />
      </SCard>

      <SCard title="Imagerie — IRM Cérébrale avec Gadolinium" icon="desktop-outline" colors={colors}>
        <Row label="IRM cérébrale avec gadolinium : gold standard obligatoire" detail="Séquences : T1 sans/avec gadolinium + FLAIR + T2 · Distingue MC d'un abcès, méningiome, métastase leptoméningée, lymphome · Nombre, taille, topographie, œdème périlésionnel · TDM acceptable si IRM impossible (urgence, claustrophobie, pace-maker)" level="highlight" colors={colors} />
        <Row label="Spécificité du rehaussement gadolinium" detail="Prise de contraste périphérique (ring enhancement) : abcès vs MC · Prise de contraste centrale homogène : MC typique · Lésion sans rehaussement : métastase, gliome de bas grade, démyélinisation · Doute → spectroscopie IRM ou TEP-FDG cérébral" colors={colors} />
        <Row label="IRM médullaire si signes de compression ou LMC suspectée" detail="Rehaussement méningé + nodules sur la moelle = carcinomatose leptoméningée (LMC) · Tout signe de queue de cheval ou compression médullaire → IRM médullaire entier en urgence" level="critical" colors={colors} />
        <Row label="Surveillance post-traitement : IRM cérébrale J30 puis q3 mois" detail="Pseudo-progression radio-induite (post-SRS) : FLAIR + T1 Gado · Flare à 3–6 mois = réaction inflammatoire, PAS de progression · Pas modifier traitement systémique si pseudo-progression isolée" level="warning" colors={colors} />
      </SCard>

      <SCard title="Score GPA Breast (Graded Prognostic Assessment)" icon="bar-chart-outline" colors={colors}>
        <TrialBadge name="Sperduto PW, et al. — J Clin Oncol 2020;38:3484 · Validé CBS spécifiquement" colors={colors} />
        <View style={[s.gpaTable, { backgroundColor: colors.muted, borderColor: colors.border }]}>
          {[
            ['Variable', '0 point', '0,5 point', '1 point'],
            ['Âge', '≥ 60 ans', '—', '< 60 ans'],
            ['KPS', '60', '70–80', '90–100'],
            ['Nb. MC', '> 3', '2–3', '1'],
            ['Sous-type', 'TN', 'RH+/HER2−', 'HER2+'],
          ].map((r, ri) => (
            <View key={ri} style={[s.gpaTableRow, ri === 0 && { backgroundColor: ACCENT_LIGHT }, { borderBottomColor: colors.border, borderBottomWidth: ri < 4 ? 1 : 0 }]}>
              {r.map((cell, ci) => (
                <Text key={ci} style={[s.gpaCell, {
                  color: ri === 0 ? ACCENT : colors.text,
                  fontFamily: ri === 0 || ci === 0 ? 'Inter-SemiBold' : 'Inter-Regular',
                  flex: ci === 0 ? 1.2 : 1,
                }]}>{cell}</Text>
              ))}
            </View>
          ))}
        </View>
        <View style={{ height: 10 }} />
        <GPARow score="0–1" os="6 mois" color={RED} />
        <View style={{ height: 5 }} />
        <GPARow score="1,5–2" os="13 mois" color={AMBER} />
        <View style={{ height: 5 }} />
        <GPARow score="2,5–3" os="24 mois" color={TEAL} />
        <View style={{ height: 5 }} />
        <GPARow score="3,5–4" os="36 mois" color={GREEN} />
        <View style={{ height: 8 }} />
        <Row label="Le GPA Breast est spécifique au CBS (différent du GPA générique)" detail="HER2+ avec bon KPS et jeune âge = meilleur pronostic intracrânien · TN : pronostic le plus sombre mais sensibilité à la chimio · RH+ : évolution lente, traitement systémique plus prolongé possible" level="highlight" colors={colors} />
      </SCard>

      <SCard title="Classification & Décision Thérapeutique" icon="layers" colors={colors}>
        <Row label="Lésions oligométastatiques (1–4 lésions, ≤ 3 cm, KPS ≥ 70)" detail="Traitement local préféré : SRS (radiochirurgie stéréotaxique) · Chirurgie si lésion > 3 cm symptomatique, accessible · ESMO Catégorie I : SRS supérieur à WBRT sur le plan neurocognitif" level="highlight" colors={colors} />
        <Row label="Lésions multiples (> 4, ou > 10 dans centres experts SRS)" detail="WBRT avec protection hippocampique (HS-WBRT) si KPS ≥ 60 · SRS pour > 4 lésions possible en centres experts (série jusqu'à 10 lésions) · Traitement systémique CNS-actif en parallèle (tucatinib, T-DXd)" level="warning" colors={colors} />
        <Row label="Carcinomatose leptoméningée (LMC)" detail="Pronostic sombre : OS 4–6 mois · Traitement : WBRT focale sur site symptomatique + chimiothérapie intrathécale (MTX) ± systémique CNS-actif · Objectif palliatif dominant · Voir onglet Systémique" level="critical" colors={colors} />
        <Row label="KPS < 60 ou GPA 0–1 : traitement de confort" detail="WBRT ne bénéficie pas aux patients avec KPS très altéré (QUARTZ trial) · Corticothérapie + soins palliatifs · Discuter en RCP l'objectif de soins" level="critical" colors={colors} />
        <Row label="Bilan systémique concomitant indispensable" detail="Statut d'extension extra-cérébrale détermine le traitement systémique · IRM cérébrale + TDM TAP + scintigraphie osseuse · Toujours discuter l'indication systémique CNS-active en RCP" level="warning" colors={colors} />
      </SCard>

      <View style={[s.refBox, { backgroundColor: colors.muted }]}>
        <Text style={[s.refTxt, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          Sperduto PW, et al. GPA Breast — JCO 2020;38:3484 · ESMO Metastatic Breast Cancer CPG 2021 · NCCN Breast Cancer v3.2024 · Mulvenna P, et al. QUARTZ Trial — Lancet 2016;388:2004
        </Text>
      </View>
    </>
  );
}

// ─── TAB 2 : Traitements Locaux ───────────────────────────────────────────────

function LocalContent({ colors }: { colors: ReturnType<typeof useColors> }) {
  return (
    <>
      <Banner level="info" colors={colors}
        text="ESMO Catégorie I : pour 1–4 lésions ≤ 3 cm et KPS ≥ 70, la SRS (radiochirurgie) est préférée à la WBRT — meilleure préservation cognitive sans compromettre l'OS." />

      <SCard title="Radiochirurgie Stéréotaxique (SRS) — Standard 1–4 Lésions" icon="locate-outline" colors={colors}>
        <TrialBadge name="NCCTG N0574 (Chang 2009) · JROSG 99-1 · ESMO Catégorie I pour oligométastases" colors={colors} />
        <Row label="Indications SRS : 1–4 lésions · taille ≤ 3 cm · KPS ≥ 70" detail="Gamma Knife (Leksell), LINAC stéréotaxique, CyberKnife · Dose typique : 18–24 Gy si < 2 cm · 15–18 Gy si 2–3 cm · Dose unique (ou en 3–5 fractions si lésion > 2 cm en emplacement eloquent)" level="highlight" colors={colors} />
        <Row label="Supériorité neurocognitive vs WBRT — NCCTG N0574" detail="SRS seule vs SRS + WBRT : moins de déclin cognitif à 3 mois (63 % vs 92 %) · Méthode Hopkins Verbal Learning Test · OS identique → la WBRT adjuvante non recommandée après SRS" level="safe" colors={colors} />
        <Row label="SRS jusqu'à 10 lésions en centres experts (ESMO 2021)" detail="Essais japonais (Yamamoto 2014) : SRS pour 5–10 lésions non-inférieure à SRS pour 2–4 lésions · Condition : volume total ≤ 15 cm³ · Centre spécialisé requis · À valider en RCP" level="highlight" colors={colors} />
        <Row label="SRS itérative : retraitement des nouvelles lésions possible" detail="Avantage majeur vs WBRT : possibilité de retraiter sans toxicité cumulative sur le parenchyme sain · Suivi IRM q3 mois · Nouvelle lésion → RCP → SRS si critères remplis" level="highlight" colors={colors} />
        <Row label="Pseudo-progression post-SRS (flare) : à connaître" detail="3–6 mois post-SRS : prise de contraste augmentée avec œdème = réaction inflammatoire · Cliniquement stable → attendre 6–8 semaines + contrôle IRM · Ne pas modifier le traitement systémique · TEP-méthionine ou spectroscopie si doute persistant" level="warning" colors={colors} />
        <Row label="Radiochirurgie cavité post-chirurgicale (post-op SRS)" detail="Après résection chirurgicale : SRS sur la cavité opératoire dans les 2–4 semaines · Contrôle local 70–80 % à 1 an · Supérieure à WBRT post-op pour préservation cognitive (NCCTG N107C)" level="safe" colors={colors} />
      </SCard>

      <SCard title="Chirurgie — Indications Sélectionnées" icon="cut-outline" colors={colors}>
        <Row label="Résection : lésion unique > 3 cm avec effet de masse symptomatique" detail="KPS ≥ 70 · Lésion accessible (non éloquente) · Effet de masse + déficit neurologique aigu · Permet diagnostic histologique si premier site de récidive" level="highlight" colors={colors} />
        <Row label="Bénéfice de la résection + SRS post-opératoire vs SRS seule" detail="NCCTG N107C (Brown 2017) : résection + post-op SRS équivalent à résection + WBRT · OS identique · Moins de déclin cognitif avec SRS post-op" colors={colors} />
        <Row label="Lésion de la fosse postérieure avec hydrocéphalie obstructive" detail="Urgence chirurgicale : dérivation ventriculaire externe ou résection · Risque d'engagement cérébelleux → décès si non traité · Dexaméthasone en bridge" level="critical" colors={colors} />
        <Row label="Contre-indications chirurgicales" detail="KPS < 60 · Lésions multiples > 2 · Localisation tronc cérébral · Pronostic systémique < 3 mois · Chirurgie : recours si masse > 3 cm ou hydrocéphalie menaçante uniquement" level="warning" colors={colors} />
      </SCard>

      <SCard title="Radiothérapie Pan-Encéphalique — WBRT" icon="flash-outline" colors={colors} ac={AMBER}>
        <Row label="Indications WBRT : > 4 lésions, LMC, KPS 60–70 multiple" detail="30 Gy / 10 fractions ou 37,5 Gy / 15 fractions · Non recommandée si KPS < 60 (QUARTZ : pas de bénéfice OS) · En cas de LMC : WBRT focale symptomatique + traitement intrathécal" level="warning" colors={colors} />
        <Row label="WBRT avec épargne hippocampique (HS-WBRT) — RTOG 0933 + NRGCC001" detail="HS-WBRT : dose réduite aux hippocampes (< 9 Gy) → préservation mémoire · NRGCC001 : HS-WBRT + mémantine supérieure à WBRT standard sur la cognition · Standard si WBRT indiquée et KPS correct · Nécessite planification dosimétrique spécialisée" level="highlight" colors={colors} />
        <Row label="Mémantine (Ebixa) + WBRT : RTOG 0614" detail="Mémantine 20 mg/j (antagoniste NMDA) pendant et après WBRT : retarde le déclin cognitif · À prescrire systématiquement si WBRT (sauf CI neurologique) · Durée : 24 semaines · Effets secondaires faibles" level="highlight" colors={colors} />
        <Row label="WBRT prophylactique : NON recommandée dans le CBS" detail="Différence avec CBPC (cancer bronchique à petites cellules) : pas de bénéfice prouvé de la WBRT prophylactique dans le CBS · Ne pas irradier de façon préventive le cerveau de patientes CBS sans MC documentées" level="ci" colors={colors} />
        <Row label="Toxicités WBRT à connaître" detail="Aiguës : fatigue, céphalées, nausées, dépilation · Subiguës (1–3 mois) : somnolence syndrome · Tardives (> 6 mois) : leucoencéphalopathie, déclin cognitif, nécrose radique · Toxicité cognitive : raison principale de privilégier SRS si possible" level="warning" colors={colors} />
      </SCard>

      <SCard title="Dexaméthasone — Protocole Péri-Traitement Cérébral" icon="water-outline" colors={colors}>
        <Row label="Indication : tout symptôme neurologique lié à l'œdème périlésionnel" detail="4 mg × 4/j = 16 mg/j si symptômes modérés-sévères · 4 mg × 2/j si symptômes légers · Efficacité en 24–48h · Pas d'effet sur la tumeur elle-même" level="critical" colors={colors} />
        <Row label="Réduction progressive après RT (ne jamais arrêter brutalement)" detail="Décroissance hebdomadaire : 16 → 12 → 8 → 4 → 2 → 1 mg/j selon tolérance · Rebond neurologique possible si décroissance trop rapide · Objectif : dose minimale efficace" level="warning" colors={colors} />
        <Row label="Effets indésirables de la corticothérapie au long cours" detail="Diabète cortisonique (glycémie quotidienne), myopathie (jambes, escaliers), Cushing iatrogène, ostéoporose, candidose buccale · Ca2+ + Vit D + IPP systématiques" level="warning" colors={colors} />
        <Row label="Pneumocystose (PCP) prophylaxie : cotrimoxazole si > 3 semaines de corticoïdes" detail="Bactrim 480 mg × 1/j ou 960 mg 3×/semaine · ESMO : prophylaxie recommandée si dexaméthasone > 20 mg × 3 semaines · Alternance si allergie sulfamides : atovaquone, dapsone" level="critical" colors={colors} />
        <Row label="Contre-indications relatives à la corticothérapie" detail="Diabète déséquilibré (HbA1c > 10 %) : utiliser mais avec contrôle glycémique renforcé · Infection active : traiter avant · Ulcère gastrique actif : IPP dose double" colors={colors} />
      </SCard>

      <View style={[s.refBox, { backgroundColor: colors.muted }]}>
        <Text style={[s.refTxt, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          Chang EL, et al. NCCTG N0574 — Lancet Oncol 2009;10:1037 · Brown PD, et al. NCCTG N107C — Lancet Oncol 2017;18:1049 · Gondi V, et al. RTOG 0933 — JCO 2014;32:3810 · Brown PD, et al. NRGCC001 — JAMA 2020;323:1044 · ESMO Metastatic BC CPG 2021
        </Text>
      </View>
    </>
  );
}

// ─── TAB 3 : Traitements Systémiques CNS-Actifs ───────────────────────────────

function SystemicContent({ colors }: { colors: ReturnType<typeof useColors> }) {
  return (
    <>
      <Banner level="warning" colors={colors}
        text="La pénétrance de la barrière hémato-encéphalique (BHE) est le défi majeur du traitement systémique des MC. Favoriser les agents à forte activité intracranienne documentée." />

      <SCard title="HER2+ — Agents CNS-Actifs" icon="star" colors={colors} ac={PINK}>
        <TrialBadge name="HER2CLIMB (Murthy 2020) — 1ère étude HER2+ avec MC actives incluses systématiquement" colors={colors} />
        <Row label="Tucatinib + Trastuzumab + Capécitabine — STANDARD HER2+ avec MC" detail="HER2CLIMB : 48 % des patientes avaient des MC (actives ou traitées) · Taux de réponse intracranienne : 47,3 % · PFS intracrânienne : HR 0,48 (p < 0,001) · OS global : HR 0,54 (p = 0,005) · Bénéfice chez MC actives NON préalablement traitées par RT" level="safe" colors={colors} />
        <Row label="Posologie tucatinib : 300 mg PO bid (avec ou sans nourriture)" detail="Avec trastuzumab 6 mg/kg IV q3S + capécitabine 1000 mg/m² bid J1-14 q21j · Effets indésirables principaux : diarrhée (G3 : 13 %), élévation ASAT/ALAT (G3 : 5 %), HFS · Surveiller bilan hépatique avant chaque cycle" level="highlight" colors={colors} />
        <Row label="T-DXd (trastuzumab déruxtécan) — activité CNS croissante (DESTINY-Breast03)" detail="DESTINY-Breast03 : ORR intracranienne 63,9 % (lésions stables pré-traitées) · Sous-groupe MC actives : réponse documentée dans séries de cas · ILD : risque cumulatif ≈ 10 % → TDM thorax baseline + surveillance étroite · Position : 2ème ligne après tucatinib ou si MC seul site" level="highlight" colors={colors} />
        <Row label="Lapatinib + Capécitabine : activité CNS mais inférieure à tucatinib" detail="LANDSCAPE trial : lapatinib + cape en 1ère ligne cérébrale avant WBRT → ORR 66 % (critères volumétriques) · Mais tucatinib dorénavant supérieur en OS intracranien · Rôle limité après données HER2CLIMB" level="warning" colors={colors} />
        <Row label="Nératinib + Capécitabine (NALA trial) — 3ème ligne HER2+" detail="NALA : délai de la progression des MC vs lapatinib + cape (p = 0,043) · Position : 3ème ligne après trastuzumab + pertuzumab + tucatinib · CNS data moins robustes que tucatinib" colors={colors} />
        <Row label="Trastuzumab intrathécal — HER2+ LMC uniquement" detail="Séries de cas : réponse dans LMC HER2+ · Pas d'AMM · À considérer seulement si LMC HER2+ réfractaire aux traitements systémiques · Centre spécialisé + neuro-oncologie" level="warning" colors={colors} />
        <Row label="Pertuzumab : PAS de pénétrance CNS documentée" detail="Pertuzumab : anticorps monoclonal (poids moléculaire élevé) → ne franchit pas la BHE intacte · Continuer pertuzumab pour contrôle extracérébral mais ne pas compter sur un effet intracérébral · Remplacer par tucatinib si MC active" level="ci" colors={colors} />
      </SCard>

      <SCard title="Triple Négatif — Approche des MC" icon="locate-outline" colors={colors} ac={RED}>
        <Row label="Chimiothérapie : pas d'agent TN spécifique validé pour MC" detail="Carboplatine + paclitaxel hebdomadaire : référence · Capécitabine (CREATE-X) : légère activité intracranienne (petites séries) · Sacituzumab govitecan : données CNS limitées (BHE) · Pas de TKI CNS-actif validé dans le CBS TN" level="warning" colors={colors} />
        <Row label="Pembrolizumab (KEYNOTE-522/355) : pas d'activité CNS démontrée" detail="IgG4 anticorps monoclonal : ne franchit pas la BHE · Pas de données d'efficacité intracranienne dans les essais · Pour les MC TN : privilégier traitement local (SRS) + chimio systémique standard" level="ci" colors={colors} />
        <Row label="RT locale (SRS) + chimio : approche combinée recommandée" detail="Contrôle local par SRS / WBRT + traitement systémique TN standard (carboplatine, paclitaxel) en parallèle · Timing : chimio peut souvent être poursuivie pdt RT focale (pas de pause requise) · Discuter en RCP neuro-oncologique" level="highlight" colors={colors} />
        <Row label="gBRCA1/2 muté + TN + MC : olaparib" detail="OlympiAD / SOLO : olaparib ORR 60 % extra-cérébral · Faible pénétrance BHE théorique mais cas de réponses intracraniennes rapportés · Option si MC stable post-RT + gBRCA+· Pas de données prospectives robustes" colors={colors} />
      </SCard>

      <SCard title="RH+/HER2- — MC (Moins Fréquentes, Évolution Lente)" icon="trending-up" colors={colors} ac={TEAL}>
        <Row label="Abemaciclib : meilleure pénétrance BHE parmi les CDK4/6i (lipophilicité élevée)" detail="Données précliniques et cas cliniques de réponse intracranienne · Pas d'essai dédié randomisé · À considérer si MC stable post-traitement local chez patiente RH+/HER2- · Ribociclib / palbociclib : pénétrance BHE très faible" level="highlight" colors={colors} />
        <Row label="Hormonothérapie (AI, fulvestrant) : pas de pénétrance CNS documentée" detail="À continuer pour contrôle extracérébral · Ne pas compter sur un effet intracérébral · Traitement local des MC + HT systémique standard" colors={colors} />
        <Row label="Évolution cérébrale sous hormonothérapie seule : rare" detail="Les MC RH+ surviennent surtout après résistance à l'HT et à plusieurs lignes · Souvent stade avancé de la maladie · Pronostic lié au GPA et à l'état extracérébral" colors={colors} />
      </SCard>

      <SCard title="Carcinomatose Leptoméningée (LMC)" icon="warning-outline" colors={colors} ac={RED}>
        <Banner level="critical" colors={colors} text="LMC : pronostic très sévère (OS médiane 4–6 mois sous traitement). Objectif palliatif dominant. Décision en RCP avec objectif de soins explicitement discuté avec la patiente." />
        <View style={{ height: 6 }} />
        <Row label="Diagnostic : IRM cérébrale + médullaire avec gadolinium + ponction lombaire" detail="IRM : rehaussement méningé, nodules subarachnoïdiens, enveloppes des nerfs crâniens · PL : cytologie (sensibilité 50–70 %) + biomarqueurs CSF (HER2 soluble si HER2+) · Répéter la PL si 1ère négative avec forte suspicion clinique" level="critical" colors={colors} />
        <Row label="WBRT focale sur sites symptomatiques (pas WBRT totale)" detail="WBRT étendue : pas de bénéfice OS dans LMC · Cibler les nodules symptomatiques (queue de cheval, nerfs crâniens) · 20–30 Gy sur le site" level="warning" colors={colors} />
        <Row label="Chimiothérapie intrathécale — méthotrexate ou cytarabine liposomale" detail="MTX 15 mg IT bihebdomadaire × 4–6 semaines · Cytarabine liposomale (DepoCyte) 50 mg IT q2S · Efficacité limitée (réponse 25–35 %) · À discuter selon PS, espérance de vie, accès à un dispositif Ommaya" level="warning" colors={colors} />
        <Row label="HER2+ LMC : trastuzumab intrathécal ou systémique CNS-actif" detail="Trastuzumab IT : réponse documentée dans séries de cas (HER2+) · Tucatinib : activité possible en LMC HER2+ (données émergentes TBCRC049) · À évaluer en RCP de recours" level="highlight" colors={colors} />
        <Row label="Soins palliatifs précoces : composante essentielle" detail="Douleur (céphalées, radiculopathies) → antalgiques palier III précoces · Antiépileptiques si crises · Corticoïdes si œdème méningé symptomatique · Discuter sédation palliative si souffrance réfractaire" level="critical" colors={colors} />
      </SCard>

      <SCard title="Pénétrance BHE — Résumé par Agent" icon="git-branch" colors={colors}>
        <View style={{ marginBottom: 4 }}>
          <DrugChip name="Tucatinib" detail="Pénétrance BHE élevée (TKI, PM faible) · Données CNS robustes (HER2CLIMB)" color={GREEN} colors={colors} />
          <View style={{ height: 6 }} />
          <DrugChip name="T-DXd (trastuzumab déruxtécan)" detail="Activité CNS croissante — mécanisme incertain · Données DESTINY-Breast03 positives" color={GREEN} colors={colors} />
          <View style={{ height: 6 }} />
          <DrugChip name="Lapatinib" detail="Pénétrance modérée · Efficace mais inférieur à tucatinib · LANDSCAPE trial" color={TEAL} colors={colors} />
          <View style={{ height: 6 }} />
          <DrugChip name="Abemaciclib (CDK4/6i)" detail="Pénétrance BHE supérieure aux autres CDK4/6i (lipophile) · Données précliniques + cas cliniques" color={AMBER} colors={colors} />
          <View style={{ height: 6 }} />
          <DrugChip name="Capécitabine" detail="Petite molécule — légère activité intracranienne · Synergie avec tucatinib/lapatinib" color={AMBER} colors={colors} />
          <View style={{ height: 6 }} />
          <DrugChip name="Olaparib (PARP-i)" detail="Faible pénétrance BHE théorique · Réponses intracraniennes isolées rapportées (gBRCA+)" color={AMBER} colors={colors} />
          <View style={{ height: 6 }} />
          <DrugChip name="Trastuzumab / Pertuzumab (anticorps IgG)" detail="Poids moléculaire élevé → ne franchit pas la BHE intacte · Pas d'activité CNS documentée" color={RED} colors={colors} />
          <View style={{ height: 6 }} />
          <DrugChip name="Pembrolizumab / CDK4/6i (palbo, ribo)" detail="Pas de pénétrance BHE cliniquement significative · Traitement local indispensable pour les MC" color={RED} colors={colors} />
        </View>
      </SCard>

      <View style={[s.refBox, { backgroundColor: colors.muted }]}>
        <Text style={[s.refTxt, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          Murthy RK, et al. HER2CLIMB — NEJM 2020;382:597 · Lin NU, et al. LANDSCAPE — J Clin Oncol 2009 · Cortés J, et al. DESTINY-Breast03 — NEJM 2022;386:1143 · Modi S, et al. (LMC) · ESMO Metastatic BC CPG 2021 · NCCN Breast v3.2024 · TBCRC049 (LMC tucatinib, ongoing)
        </Text>
      </View>
    </>
  );
}

// ─── MAIN SCREEN ─────────────────────────────────────────────────────────────

export default function BrainMetastasis() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('eval');
  const bottomPad = Platform.OS === 'web' ? 100 : insets.bottom + 20;

  const tabs: { id: Tab; label: string }[] = [
    { id: 'eval', label: t('toolScreens.evaluation') },
    { id: 'local', label: 'Traitement local' },
    { id: 'systemic', label: 'Systémique' },
  ];

  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: t('nav.brain'),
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
            <Ionicons name="hardware-chip-outline" size={20} color="#FFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[s.heroTitle, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>
              Métastases Cérébrales
            </Text>
            <Text style={[s.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              SRS · WBRT · GPA Breast · Tucatinib · T-DXd · LMC · Pénétrance BHE
            </Text>
          </View>
        </View>

        {/* Stats */}
        <View style={{ flexDirection: 'row', marginBottom: 14 }}>
          {[
            { value: '30–50 %', label: 'HER2+', sub: 'Risque MC' },
            { value: 'SRS', label: '1–4 lésions', sub: 'Standard ESMO' },
            { value: '47 %', label: 'ORR céréb.', sub: 'Tucatinib HER2+' },
          ].map((st, i) => (
            <View key={i} style={[s.statCard, { backgroundColor: colors.card, borderColor: colors.border, marginRight: i < 2 ? 7 : 0 }]}>
              <Text style={[s.statVal, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>{st.value}</Text>
              <Text style={[s.statLbl, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{st.label}</Text>
              <Text style={[s.statSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{st.sub}</Text>
            </View>
          ))}
        </View>

        {/* Key message */}
        <View style={[s.banner, { backgroundColor: RED + '10', borderColor: RED + '30', marginBottom: 14 }]}>
          <Ionicons name="warning-outline" size={12} color={RED} style={{ marginRight: 7, marginTop: 1 }} />
          <Text style={[s.bannerTxt, { color: RED, fontFamily: 'Inter-SemiBold' }]}>
            Toute symptomatologie neurologique nouvelle chez une patiente CBS métastatique → IRM cérébrale avec gadolinium en urgence (délai ≤ 48 h).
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
          {tab === 'local' && <LocalContent colors={colors} />}
          {tab === 'systemic' && <SystemicContent colors={colors} />}
        </View>

        <View style={[s.disclaimer, { backgroundColor: colors.muted }]}>
          <Ionicons name="information-circle-outline" size={11} color={colors.mutedForeground} style={{ marginRight: 7, marginTop: 1 }} />
          <Text style={[s.disclaimerTxt, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            Basé sur ESMO Metastatic BC CPG 2021 · NCCN Breast Cancer v3.2024 · HER2CLIMB (NEJM 2020) · NCCTG N0574, N107C · RTOG 0933 · NRG CC001. Ne remplace pas le jugement clinique. Décision en RCP multidisciplinaire neuro-oncologique.
          </Text>
        </View>

        <TouchableOpacity
          style={[s.backBtn, { borderColor: ACCENT, backgroundColor: ACCENT_LIGHT }]}
          onPress={() => router.back()}
          activeOpacity={0.8}
        >
          <Ionicons name="arrow-back-outline" size={15} color={ACCENT} style={{ marginRight: 8 }} />
          <Text style={[s.backBtnTxt, { color: ACCENT, fontFamily: 'Inter-SemiBold' }]}>{t('toolScreens.tdm1BackBtn')}</Text>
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
  bannerTxt: { flex: 1, fontSize: 12, lineHeight: 17 },
  tabBar: { flexDirection: 'row', padding: 4, marginBottom: 14 },
  tabBtn: { flex: 1, alignItems: 'center', paddingVertical: 9, borderRadius: 10 },
  tabActive: { shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 4, elevation: 3 },
  tabLabel: { textAlign: 'center' },
  card: { borderRadius: 14, borderWidth: 1, padding: 14, marginBottom: 12 },
  cardHdr: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  cardIco: { width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  cardTit: { fontSize: 13, flex: 1 },
  row: { flexDirection: 'row', alignItems: 'flex-start', padding: 6 },
  dot: { width: 5, height: 5, borderRadius: 2.5, marginTop: 7, marginRight: 9, flexShrink: 0 },
  rowLbl: { fontSize: 12, lineHeight: 18, marginBottom: 2 },
  rowDtl: { fontSize: 11, lineHeight: 16 },
  trial: { borderRadius: 8, borderWidth: 1, paddingHorizontal: 9, paddingVertical: 4, marginBottom: 10, alignSelf: 'flex-start' },
  trialTxt: { fontSize: 10 },
  gpaTable: { borderRadius: 10, borderWidth: 1, overflow: 'hidden', marginBottom: 8 },
  gpaTableRow: { flexDirection: 'row', paddingVertical: 7, paddingHorizontal: 8 },
  gpaCell: { fontSize: 10, paddingRight: 4 },
  gpaRow: { flexDirection: 'row', alignItems: 'center', borderRadius: 10, borderWidth: 1.5, padding: 10 },
  gpaScore: { borderRadius: 8, paddingHorizontal: 8, paddingVertical: 5, marginRight: 12, minWidth: 36, alignItems: 'center' },
  gpaScoreTxt: { color: '#FFF', fontSize: 12 },
  gpaOS: { fontSize: 14 },
  gpaLbl: { fontSize: 10 },
  chip: { borderRadius: 10, borderWidth: 1, padding: 10 },
  chipName: { fontSize: 12, marginBottom: 3 },
  chipDtl: { fontSize: 11, lineHeight: 15 },
  refBox: { flexDirection: 'row', alignItems: 'flex-start', padding: 11, borderRadius: 12, marginBottom: 12 },
  refTxt: { flex: 1, fontSize: 10, lineHeight: 15 },
  disclaimer: { flexDirection: 'row', alignItems: 'flex-start', padding: 12, borderRadius: 12, marginBottom: 12 },
  disclaimerTxt: { flex: 1, fontSize: 11, lineHeight: 16 },
  backBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 14, borderWidth: 1.5 },
  backBtnTxt: { fontSize: 15 },
});
