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

const ACCENT = '#0D9488';
const ACCENT_LIGHT = '#0D948812';
const ACCENT_BORDER = '#0D948830';

type Tab = 'eval' | 'hormo' | 'chemo';

// ─── Shared sub-components ───────────────────────────────────────────────────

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

type RowLevel = 'critical' | 'warning' | 'highlight' | 'info';

function Row({ label, detail, level, colors }: {
  label: string; detail?: string; level?: RowLevel;
  colors: ReturnType<typeof useColors>;
}) {
  const dotColor =
    level === 'critical' ? '#EF4444' :
    level === 'warning' ? '#F59E0B' :
    level === 'highlight' ? ACCENT : colors.mutedForeground;
  const bg = level === 'critical' ? '#EF444408' : level === 'highlight' ? ACCENT_LIGHT : 'transparent';
  const bc = level === 'critical' ? '#EF444422' : level === 'highlight' ? ACCENT_BORDER : 'transparent';
  return (
    <View style={[s.row, { backgroundColor: bg, borderColor: bc, borderWidth: bg !== 'transparent' ? 1 : 0, borderRadius: 9, marginBottom: 7 }]}>
      <View style={[s.dot, { backgroundColor: dotColor }]} />
      <View style={{ flex: 1 }}>
        <Text style={[s.rowLabel, {
          color: level === 'critical' ? '#EF4444' : level === 'highlight' ? ACCENT : colors.text,
          fontFamily: level === 'highlight' || level === 'critical' ? 'Inter-SemiBold' : 'Inter-Medium',
        }]}>{label}</Text>
        {detail ? <Text style={[s.rowDetail, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{detail}</Text> : null}
      </View>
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

function StatRow({ stats, colors }: { stats: { label: string; value: string; sub?: string }[]; colors: ReturnType<typeof useColors> }) {
  return (
    <View style={{ flexDirection: 'row', marginBottom: 10 }}>
      {stats.map((s2, i) => (
        <View key={i} style={[s.statCell, { backgroundColor: colors.background, borderColor: colors.border, marginRight: i < stats.length - 1 ? 6 : 0 }]}>
          <Text style={[s.statVal, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>{s2.value}</Text>
          <Text style={[s.statLbl, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{s2.label}</Text>
          {s2.sub ? <Text style={[s.statSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{s2.sub}</Text> : null}
        </View>
      ))}
    </View>
  );
}

function ClassChip({ label, desc, color, colors }: {
  label: string; desc: string; color: string;
  colors: ReturnType<typeof useColors>;
}) {
  return (
    <View style={[s.classChip, { borderColor: color + '40', backgroundColor: color + '10' }]}>
      <View style={[s.classDot, { backgroundColor: color }]} />
      <View style={{ flex: 1 }}>
        <Text style={[s.classLabel, { color, fontFamily: 'Inter-Bold' }]}>{label}</Text>
        <Text style={[s.classDesc, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{desc}</Text>
      </View>
    </View>
  );
}

// ─── TAB 1 : Évaluation gériatrique ─────────────────────────────────────────

function EvalContent({ colors }: { colors: ReturnType<typeof useColors> }) {
  return (
    <>
      <View style={[s.banner, { backgroundColor: ACCENT_LIGHT, borderColor: ACCENT_BORDER }]}>
        <Ionicons name="information-circle-outline" size={12} color={ACCENT} style={{ marginRight: 7, marginTop: 1 }} />
        <Text style={[s.bannerText, { color: ACCENT, fontFamily: 'Inter-Medium' }]}>
          ESMO/SIOG 2021 : toute patiente ≥ 70 ans (ou ≥ 65 ans avec comorbidités) doit bénéficier d'une évaluation gériatrique avant décision thérapeutique.
        </Text>
      </View>

      <SCard title="Outil de Dépistage G8 — 1ère Étape Obligatoire" icon="filter"  colors={colors}>
        <ScoreBadge name="SIOG / ESMO Grade A · Validé cancer du sein" colors={colors} />
        <StatRow stats={[
          { label: 'Score max', value: '17', sub: 'G8 score' },
          { label: 'Seuil alarme', value: '≤ 14', sub: 'EGS complète' },
          { label: 'Sensibilité', value: '87 %', sub: 'Vulnérabilité' },
        ]} colors={colors} />
        <Row label="G8 ≤ 14/17 → Évaluation Gériatrique Standardisée (EGS) complète" level="critical" colors={colors} />
        <Row label="G8 > 14 → Patiente apte au traitement standard" detail="Réévaluer si complication intercurrente ou changement de traitement · G8 peut se détériorer rapidement sous traitement" level="highlight" colors={colors} />
        <Row label="8 items G8 : perte d'appétit, perte de poids, mobilité, IMC, traitement > 3 médicaments, maladie neurologique, PS, âge" detail="Score en moins de 5 minutes · Réalisable par infirmière formée · Disponible en ligne (SIOG.org)" colors={colors} />
      </SCard>

      <SCard title="Évaluation Gériatrique Standardisée (EGS) — Domaines" icon="clipboard"  colors={colors}>
        <Row label="Autonomie : ADL (Katz) et IADL (Lawton)" detail="ADL : 6 fonctions de base (toilette, habillage, transferts, continence, alimentation) · IADL : 8 activités instrumentales (téléphone, courses, médicaments) · Perte ≥ 1 IADL ou ≥ 1 ADL = vulnérable" level="highlight" colors={colors} />
        <Row label="Comorbidités : CIRS-G (Cumulative Illness Rating Scale for Geriatrics)" detail="CIRS-G ≥ 6 points ou ≥ 1 grade 4 = comorbidité sévère · Identifier atteintes cardiaques, rénales, hépatiques impactant la prescription oncologique" level="warning" colors={colors} />
        <Row label="Fonction cognitive : MoCA ou MMSE" detail="MoCA < 26/30 → trouble cognitif possible · MMSE < 24/30 → démence probable · Impact sur observance traitement oral (tamoxifène, capécitabine, olaparib)" level="critical" colors={colors} />
        <Row label="État nutritionnel : MNA + albuminémie + IMC" detail="MNA < 17 : dénutrition confirmée · Albuminémie < 35 g/L : risque de toxicité chimio augmentée · IMC < 20 : facteur de risque de toxicité · Consultation diététique systématique si MNA < 24" level="warning" colors={colors} />
        <Row label="Risque de chutes : Timed Up and Go (TUG)" detail="TUG > 20 secondes : risque chute élevé → arrêt chimiothérapie myélosuppressive discutable · Kinésithérapie préventive · Adaptation chirurgie si chutes fréquentes" colors={colors} />
        <Row label="Dépression : GDS-15 (Geriatric Depression Scale)" detail="GDS-15 ≥ 6 : dépression probable → prise en charge psycho-oncologique AVANT initiation traitement · La dépression non traitée diminue l'observance et la tolérance" colors={colors} />
        <Row label="Polypharmacie : liste médicaments + interactions" detail="≥ 5 médicaments = polypharmacie · Vérifier : anticoagulants (interactions AINS, chimio), CYP3A4 (CDK4/6i, tamoxifène), digitaliques (cardiotoxicité), SSRI + tamoxifène (CYP2D6)" level="critical" colors={colors} />
        <Row label="Soutien social et environnemental" detail="Évaluer : aidant présent, transport aux soins, logement adapté · Patient vivant seul → évaluer modalités de prise en charge ambulatoire vs hospitalière" colors={colors} />
      </SCard>

      <SCard title="Classification SIOG — Décision Thérapeutique" icon="layers"  colors={colors}>
        <ScoreBadge name="SIOG 2021 — Lancet Oncol · ESMO Guidelines 2023" colors={colors} />
        <ClassChip label="Patiente FIT" desc="G8 > 14 · Pas d'anomalie EGS · PS 0–1 · Pas de comorbidité sévère → TRAITEMENT STANDARD identique à la femme plus jeune" color="#16A34A" colors={colors} />
        <View style={{ height: 8 }} />
        <ClassChip label="Patiente VULNÉRABLE" desc="G8 ≤ 14 · Déficits corrigeables (nutrition, dépression, mobilité) → TRAITEMENT ADAPTÉ après optimisation gériatrique (4–6 semaines) · Réévaluer avant chimio" color="#F59E0B" colors={colors} />
        <View style={{ height: 8 }} />
        <ClassChip label="Patiente FRAGILE" desc="G8 ≤ 14 · Déficits non corrigeables · Dépendance sévère · Démence avancée · Pronostic vital court → TRAITEMENT GÉRIATRIQUE (hormonothérapie seule, soins palliatifs) · PAS de chimio cytotoxique standard" color="#EF4444" colors={colors} />
        <View style={{ height: 8 }} />
        <Row label="La catégorie SIOG détermine le niveau d'intensité thérapeutique tolerable" detail="Vulnérable ≠ Fragile — l'optimisation gériatrique peut transformer une patiente vulnérable en fit · Réévaluation à chaque ligne de traitement" level="highlight" colors={colors} />
      </SCard>

      <SCard title="Bilan Pré-Thérapeutique Spécifique ≥ 65 Ans" icon="pulse-outline"  colors={colors}>
        <Row label="Clairance créatinine (CrCl) Cockcroft-Gault" detail="CrCl souvent surestimée chez la personne âgée mince (muscle réduit) · CrCl < 50 mL/min : réduire capécitabine, ajuster olaparib · CrCl < 30 mL/min : CONTRE-INDICATION capécitabine" level="critical" colors={colors} />
        <Row label="Bilan cardiaque complet" detail="ECG : détection arythmies, FA, BAV (risque QTc ribociclib) · Échocardiographie si antécédent cardiopathie ou LVEF non connue · LVEF < 55 % : peser bénéfice trastuzumab + monitoring q6 semaines" level="critical" colors={colors} />
        <Row label="NFS + bilan hépatique + albuminémie" detail="Réserve médullaire réduite après 65 ans → seuils d'administration plus stricts · Albuminémie < 35 g/L → pharmacocinétique médicaments altérée" colors={colors} />
        <Row label="Bilan osseux : DEXA scan si AI envisagé" detail="T-score < –2,5 : bisphosphonate d'emblée · Risque fracture × 2 sous AI + âge avancé · Supplémentation Ca2+ 1000 mg/j + Vit D 800 UI/j systématique" level="warning" colors={colors} />
        <Row label="Statut hormonal : FSH + estradiol si doute ménopause" detail="Confirmer ménopause si < 60 ans avant AI (prématurée possible) · Chez ≥ 65 ans : ménopause certaine → AI directement" colors={colors} />
      </SCard>

      <View style={[s.refBox, { backgroundColor: colors.muted }]}>
        <Text style={[s.refText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          Biganzoli L, et al. SIOG-ESMO Breast Cancer Older Adults — Lancet Oncol 2021; 22:e337 · Hurria A, et al. NCCN Older Adult Oncology 2022 · Pallis AG, et al. Ann Oncol 2011 · ESMO Early Breast Cancer CPG 2023
        </Text>
      </View>
    </>
  );
}

// ─── TAB 2 : Chirurgie & Hormonothérapie ────────────────────────────────────

function HormoContent({ colors }: { colors: ReturnType<typeof useColors> }) {
  return (
    <>
      <View style={[s.banner, { backgroundColor: '#7C3AED12', borderColor: '#7C3AED30' }]}>
        <Ionicons name="cut-outline" size={12} color="#7C3AED" style={{ marginRight: 7, marginTop: 1 }} />
        <Text style={[s.bannerText, { color: '#7C3AED', fontFamily: 'Inter-Medium' }]}>
          La chirurgie reste le standard chez la patiente fit et vulnérable. L'hormonothérapie première exclusive est réservée aux patientes fragiles refusant la chirurgie ou inopérables sous anesthésie.
        </Text>
      </View>

      <SCard title="Chirurgie — Adaptations ≥ 65 Ans" icon="cut-outline"  colors={colors} accentColor="#7C3AED">
        <Row label="Mastectomie ou chirurgie conservatrice (BCS) : même résultat oncologique" detail="BCS + RT adjuvante = mastectomie en termes de SG et SSP · Si RT impossible (fragile, comorbidités, distance) → mastectomie préférable · Reconstruire : individualiser selon souhait et risque chirurgical" level="highlight" colors={colors} />
        <Row label="Ganglion sentinelle (SLNB) : standard même ≥ 70 ans (SOUND, INSEMA)" detail="SOUND Trial : SLNB vs pas de chirurgie axillaire (cN0 tumeur ≤ 2 cm) — survie sans différence · Éviter curage systématique : lymphœdème + morbidité ++ chez patiente gériatrique · SLNB sous anesthésie locale possible si fragile" level="highlight" colors={colors} />
        <Row label="Anesthésie locorégionale favorisée" detail="ALR (rachianesthésie, péridural) préférée à l'anesthésie générale chez la patiente fragile · Évaluation pré-anesthésique gériatrique systématique : score ASA + bilan cognitif · Confusion post-opératoire (POCD) fréquente > 75 ans" level="warning" colors={colors} />
        <Row label="Hormonothérapie première (HT1) — RH+ uniquement" detail="Uniquement si : fragile/inopérable sous AG, refus de chirurgie explicite, maladie localement avancée non résécable d'emblée · ESMO : HT1 acceptable en palliatif, JAMAIS standard adjuvant curatif · Taux réponse objective 30–50 % sous létrozole · Contrôle local inférieur à la chirurgie (recul RESPECT trial 2021)" level="critical" colors={colors} />
        <Row label="Létrozole 2,5 mg/j — agent de choix pour HT1" detail="Réponse supérieure au tamoxifène (IMPACT, PROACT) en HT1 · Réévaluation à 3 mois : si réponse → continuer · Si stable ou progression → chirurgie si possible ou traitement palliatif · Durée HT1 avant chirurgie : 4–6 mois" colors={colors} />
      </SCard>

      <SCard title="Hormonothérapie Adjuvante — RH+ Post-Ménopause" icon="pulse-outline"  colors={colors}>
        <Row label="Inhibiteurs d'Aromatase — 1ère intention chez toute femme ménopausée (FIT + VULNÉRABLE)" detail="Létrozole 2,5 mg/j · Anastrozole 1 mg/j · Exémestane 25 mg/j — même efficacité · BIG 1-98, ATAC : supériorité AI vs tamoxifène en OS et SSP · Choisir selon profil de risque et tolérance" level="highlight" colors={colors} />
        <Row label="Tamoxifène 20 mg/j : réservé si CI aux AI" detail="CI aux AI : ostéoporose sévère T-score < –3,5 malgré bisphosphonate, ou intolérance arthralgies invalidantes · Tamoxifène : risque thrombose (TVP, AVC) augmenté avec l'âge → évaluer antécédents vasculaires · Surveillance gynécologique annuelle (cancer endomètre)" level="warning" colors={colors} />
        <Row label="Durée hormonothérapie : 5 ans standard → 10 ans si N+" detail="Patiente FRAGILE : 5 ans maximum · Patiente FIT/VULNÉRABLE N+ : discuter extension à 10 ans selon tolérance et bénéfice-risque · Après 75 ans : l'extension à 10 ans doit être discutée individuellement (qualité de vie, espérance de vie)" level="warning" colors={colors} />
        <Row label="Toxicités AI spécifiques à la personne âgée" detail="Arthralgies/myalgies (40 %) : plus sévères chez la patiente ≥ 70 ans → switch AI (létrozole→anastrozole→exémestane) ou tamoxifène · Ostéoporose : DEXA baseline + contrôle 2 ans · Bisphosphonate si T < –2,5 ou fracture · Symptômes cognitifs : plaintes subjectives fréquentes — évaluer MoCA si plaintes" level="warning" colors={colors} />
        <Row label="Supplémentation systématique sous AI" detail="Calcium 1000 mg/j + Vitamine D 800–1000 UI/j · Contrôle 25-OH vit D avant initiation et à 3 mois · Bisphosphonate : Acide Zolédronique 5 mg IV/an ou 4 mg IV/6 mois si T-score < –2,5 · Denosumab 60 mg SC/6 mois : alternative — attention rebond osseux à l'arrêt" level="critical" colors={colors} />
      </SCard>

      <SCard title="CDK4/6 Inhibiteurs — Patiente Âgée RH+/HER2-" icon="flash-outline"  colors={colors}>
        <Row label="Abemaciclib (Verzenios) — PRÉFÉRÉ chez la patiente ≥ 65 ans" detail="monarchE adjuvant : N+, haut risque · Prise continue (vs 3S/4) = pas d'arrêt brusque · Pas de problème QTc · Dose : 150 mg × 2/j · Réduire à 100 mg bid si diarrhée grade ≥ 2 · Surveiller créatinine (souvent réduite)" level="highlight" colors={colors} />
        <Row label="Palbociclib (Ibrance) — nécessite NFS J14 rigoureuse" detail="Neutropénie G3-4 : 66 % → risque infection grave chez patiente âgée (moins de réserve médullaire) · G-CSF prophylactique à considérer si ≥ 70 ans selon comorbidités · Dose 125 mg bid → réduire si G3 neutropénie" level="warning" colors={colors} />
        <Row label="Ribociclib (Kisqali) — surveillance QTc obligatoire (polypharmacie)" detail="Patiente ≥ 65 ans souvent sous médicaments allongeant le QTc (antiarythmiques, antibiotiques, antiémétiques) → vérifier CHAQUE médicament (crediblemeds.org) · ECG J14 C1 + J1 chaque cycle · K+ et Mg2+ corrigés" level="critical" colors={colors} />
        <Row label="Dose réduite d'emblée si G8 ≤ 14 (patiente vulnérable)" detail="Débuter à 80 % de la dose standard + escalade si bonne tolérance · Évaluer : diarrhée (abémaciclib), neutropénie (palbo/ribo), LVEF, interactions médicamenteuses" colors={colors} />
      </SCard>

      <SCard title="Métastatique RH+/HER2- — Approche Gériatrique" icon="trending-up"  colors={colors}>
        <Row label="1ère ligne : AI ± CDK4/6i — même bénéfice que femme jeune" detail="MONALEESA-3 : ribociclib + fulvestrant — OS HR 0,73 (sous-groupe > 60 ans confirmé) · monarchE : abémaciclib bénéfice maintenu ≥ 65 ans · Fulvestrant 500 mg IM J1 J15 (cycle 1) puis J1 — injections IM parfois difficiles chez patiente dénutrie" colors={colors} />
        <Row label="PIK3CA muté : Alpelisib + fulvestrant (SOLAR-1)" detail="ATTENTION hyperglycémie sévère (G3 : 36 %) → surveillance glycémie dès J1 · Rash (G3 : 9 %) · Diabète préexistant = CI relative (prise en charge spécialisée) · Patiente fragile : éviter alpelisib (toxicité cumulative)" level="critical" colors={colors} />
        <Row label="ESR1 muté post-AI : Élacestrant (EMERALD trial)" detail="ER dégradant · OS 8,6 vs 5,0 mois (mutation ESR1) · Profil tolérance favorable pour patiente âgée (oral, pas de neutropénie) · Nausées (35 %) : prendre avec repas · Dyslipidémie : surveiller bilan lipidique" colors={colors} />
      </SCard>

      <View style={[s.refBox, { backgroundColor: colors.muted }]}>
        <Text style={[s.refText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          ESMO Early Breast Cancer CPG 2023 · ESMO Metastatic Breast Cancer CPG 2021 · SIOG Recommendations — Lancet Oncol 2021 · NCCN Older Adult Oncology v2.2024 · RESPECT Trial (JAMA 2021) · BIG 1-98, ATAC · monarchE (ASCO 2023) · SOLAR-1 (NEJM 2019)
        </Text>
      </View>
    </>
  );
}

// ─── TAB 3 : Chimiothérapie & Thérapies Ciblées ─────────────────────────────

function ChemoContent({ colors }: { colors: ReturnType<typeof useColors> }) {
  return (
    <>
      <View style={[s.banner, { backgroundColor: '#EF444410', borderColor: '#EF444430' }]}>
        <Ionicons name="warning-outline" size={12} color="#EF4444" style={{ marginRight: 7, marginTop: 1 }} />
        <Text style={[s.bannerText, { color: '#EF4444', fontFamily: 'Inter-Medium' }]}>
          G-CSF prophylactique systématique recommandé (ASCO Grade 1A) pour toute patiente ≥ 65 ans recevant une chimiothérapie cytotoxique.
        </Text>
      </View>

      <SCard title="Principes d'Adaptation de la Chimiothérapie" icon="options-outline"  colors={colors}>
        <Row label="Calcul de la CrCl obligatoire avant chaque ligne" detail="Utiliser Cockcroft-Gault avec poids réel (PAS DFG MDRD pour adaptation de dose chimio) · CrCl < 60 mL/min → réduire/adapter : capécitabine, carboplatine, méthotrexate · CrCl < 30 → CI à plusieurs agents" level="critical" colors={colors} />
        <Row label="Réduction de dose initiale 75–80 % si patiente vulnérable (G8 ≤ 14)" detail="ESMO/SIOG : commencer à 75 % dose standard + escalade cycle 2 si tolérance acceptable · Ne jamais réduire d'emblée chez patiente FIT (risque sous-traitement) · Documenter la raison de toute réduction en RCP" level="highlight" colors={colors} />
        <Row label="G-CSF systématique si ≥ 65 ans + chimio cytotoxique" detail="Filgrastim 5 µg/kg/j SC J4–J13 ou Pégfilgrastim 6 mg SC J2 · ASCO 2015 : âge ≥ 65 ans = facteur de risque de neutropénie fébrile indépendant → prophylaxie primaire · Risque décès par neutropénie fébrile × 3–5 chez ≥ 70 ans" level="critical" colors={colors} />
        <Row label="Monitoring hebdomadaire NFS les 2 premiers cycles" detail="Nadir J10–J14 selon protocole · Adapter décision de suite selon NFS nadir · Thrombopénie plus persistante chez patiente âgée (délai de récupération plaquettaire allongé)" level="warning" colors={colors} />
      </SCard>

      <SCard title="Protocoles Préférés Chez la Patiente Âgée" icon="layers"  colors={colors}>
        <Row label="Paclitaxel hebdomadaire (80 mg/m² qw × 12) — PRÉFÉRÉ" detail="Moins de neutropénie que q3w (G3-4 : 2 % vs 16 %) · Neuropathie à surveiller hebdomadairement (NCI-CTCAE) · Préféré aux taxanes q3w chez ≥ 65 ans · Efficacité identique en adjuvant (ECOG 1199)" level="highlight" colors={colors} />
        <Row label="Capécitabine orale — option idéale si patient isolé ou accès IV difficile" detail="1000–1250 mg/m² bid J1-14 q21j · Pas d'accès veineux IV requis · Adapter dose si CrCl 30–50 mL/min (800 mg/m² bid) · Enseigner HFS : crème urée 10 % préventive · Interactions : warfarine (INR × 2–4) — SURVEILLER" level="highlight" colors={colors} />
        <Row label="TC (Docétaxel 75 mg/m² + Cyclophosphamide 600 mg/m²) × 4–6" detail="Alternative aux anthracyclines chez patiente avec LVEF limite ou cardiopathie · Moins cardiotoxique qu'AC · Prémédication dexaméthasone 3 jours · G-CSF prophylactique (AC ASCO-grade 1A ≥ 65 ans)" colors={colors} />
        <Row label="Éviter si possible : AC ou EC standard dose en patiente ≥ 70 ans fragile" detail="Cardiotoxicité des anthracyclines augmentée avec l'âge et comorbidités cardiaques · Si anthracyclines nécessaires : EC préféré (moins cardiotoxique) + dose cumulée contrôlée" level="warning" colors={colors} />
        <Row label="CMF (Cyclophosphamide PO + Méthotrexate + 5-FU) — option si très fragile" detail="Protocole ancien mais tolérable en gériatrie (pas de taxane) · Indications limitées : patiente très fragile avec tumeur chimio-sensible · Peu utilisé actuellement — discuter en RCP" colors={colors} />
      </SCard>

      <SCard title="Chimiothérapie Néoadjuvante ≥ 65 Ans" icon="arrow-forward-outline"  colors={colors}>
        <Row label="KEYNOTE-522 (TN) : pembrolizumab ≥ 65 ans inclus — même bénéfice" detail="Sous-groupe ≥ 65 ans : pCR similaire · iRAE : thyroïdite plus fréquente (surveillance TSH + T4L) · Insuffisance surrénale : URGENCE chez patiente âgée → cortisol matin si fatigue intense" level="highlight" colors={colors} />
        <Row label="Réduire d'emblée la chimiothérapie néo si G8 ≤ 14" detail="Paclitaxel qw préféré au docétaxel q3w · Carboplatine : ajuster AUC selon CrCl Cockcroft-Gault · Évaluation geriatrique intermédiaire à mi-traitement (G8 + NFS + nutrition)" level="warning" colors={colors} />
        <Row label="Si progression sous chimio néo ou toxicité inacceptable" detail="Ne pas compléter à tout prix → chirurgie en l'état · Éviter retard opératoire pour toxicité non maîtrisable · Traitement adjuvant discuté en RCP selon résidu" colors={colors} />
      </SCard>

      <SCard title="Trastuzumab & HER2+ — Adaptation Gériatrique" icon="heart"  colors={colors} accentColor="#EC4899">
        <Row label="Même bénéfice démontré ≥ 65 ans (HERA, BCIRG-006 sous-groupes)" detail="Réduction risque rechute identique · Ne pas priver la patiente FIT/VULNÉRABLE du trastuzumab sous prétexte de l'âge" level="highlight" colors={colors} />
        <Row label="Surveillance LVEF renforcée chez ≥ 65 ans" detail="Échocardiographie : baseline + tous les 6 semaines les 3 premiers mois → puis tous les 3 mois · Seuil de suspension LVEF < 50 % ou chute > 10 pts · Cardiologue référent gériatrique si LVEF initiale 50–55 %" level="critical" colors={colors} />
        <Row label="T-DM1 (KATHERINE) — adapté en gériatrie" detail="Plaquettes fréquemment basses chez patiente ≥ 70 ans → surveillance accrue (avant chaque cycle) · Neuropathie préexistante : évaluer NCI-CTCAE grade avant J1 cycle · Réduire si G3 neuropathie ou plaquettes < 75 G/L" level="warning" colors={colors} />
        <Row label="T-DXd (DESTINY-Breast03/04) ≥ 65 ans" detail="ILD : risque similaire mais conséquences plus sévères chez patiente âgée (réserve respiratoire réduite) · TDM thorax baseline obligatoire · G1 ILD chez patiente ≥ 70 ans : suspendre et discuter poursuite en RCP" level="critical" colors={colors} />
        <Row label="Pertuzumab + Trastuzumab en néoadjuvant : pas de restriction d'âge si FIT" detail="Diarrhée (60 %) : surveillance nutritionnelle accrue chez patiente âgée · Lopéramide préventif conseillé" colors={colors} />
      </SCard>

      <SCard title="Immunothérapie — Pembrolizumab ≥ 65 Ans" icon="shield"  colors={colors}>
        <Row label="Bénéfice KEYNOTE-522 confirmé dans les sous-groupes ≥ 65 ans" detail="Pas d'exclusion d'âge dans l'essai · Efficacité préservée · Tolérance acceptable mais iRAE potentiellement plus graves" level="highlight" colors={colors} />
        <Row label="iRAE plus dangereux chez la patiente âgée" detail="Insuffisance surrénale aiguë : diagnostic retardé chez ≥ 70 ans (fatigue non spécifique) → cortisol matin systématique si fatigue inexpliquée · Colite sévère → déshydratation rapide · Pneumonite : réserve respiratoire réduite = dégradation plus rapide" level="critical" colors={colors} />
        <Row label="Thyroïdite immunologique (fréquente)" detail="TSH + T4L avant chaque cycle · Hypothyroïdie post-immunothérapie : traitement L-thyroxine · Peut masquer une fatigue gériatrique → évaluer systématiquement" level="warning" colors={colors} />
        <Row label="Contre-indications renforcées chez ≥ 65 ans" detail="Maladie auto-immune active sous traitement immunosuppresseur · Corticothérapie > 10 mg/j prednisone · Insuffisance surrénalienne connue non substituée" level="critical" colors={colors} />
      </SCard>

      <SCard title="Olaparib (gBRCA1/2+) & Capécitabine Adjuvante ≥ 65 Ans" icon="locate-outline"  colors={colors}>
        <Row label="Olaparib (OlympiA) — gBRCA1/2+, HER2-, ≥ 65 ans inclus" detail="Sous-groupe ≥ 65 ans : bénéfice iDFS maintenu (HR 0,58) · Anémie plus fréquente (Hb souvent basse en gériatrie) → NFS mensuel systématique × 1 an · Réduire à 200 mg bid si Hb < 9 g/dL" level="highlight" colors={colors} />
        <Row label="Capécitabine CREATE-X ≥ 65 ans (non-pCR TN)" detail="Réduire d'emblée à 1000 mg/m² bid si CrCl 30–50 mL/min · HFS : fréquence et sévérité augmentées avec l'âge (peau plus fragile) → crème urée 10 % dès J1 préventive · INR si anticoagulants oraux : interactions majeures" level="warning" colors={colors} />
      </SCard>

      <SCard title="Soins de Support Oncogériatriques" icon="person-add-outline"  colors={colors} accentColor="#0D9488">
        <Row label="Support nutritionnel : alimentation enrichie ou CNO si MNA < 24" detail="Compléments Nutritionflavor oraux ou Fortimel (200 mL × 2/j) si IMC < 22 ou perte de poids > 5 % sur 3 mois · Consultation diététique mensuelle sous chimio" colors={colors} />
        <Row label="Rééducation et prévention des chutes" detail="Kinésithérapie préventive : renforcement musculaire, équilibre · TUG > 20 s → kiné + adaptation domicile · Chute sous chimio = critère d'adaptation ou d'arrêt" level="warning" colors={colors} />
        <Row label="Soutien cognitif pendant le traitement" detail="Chimio-cognition (chemo-brain) plus marquée chez ≥ 65 ans · MoCA avant et après chimio · Informer la patiente et l'aidant · Neuropsychologue si déclin > 2 pts MoCA" colors={colors} />
        <Row label="Gestion de la polypharmacie" detail="Révision médicamenteuse avant chaque ligne · Outils STOPP/START pour déprescription · Éviter AINS (interactions rénales chimio) · Sevrer digitaliques si LVEF stable · Anticoagulants sous chimio : HBPM préférée aux AVK" level="critical" colors={colors} />
        <Row label="Maintien à domicile vs hospitalisation" detail="Évaluer capacité d'administration orale à domicile (capécitabine, tamoxifène, olaparib, CDK4/6i) · Aidant formé obligatoire si cognition limite · Hospitalisation à domicile (HAD) si perfusions IV ambulatoires impossibles" colors={colors} />
      </SCard>

      <View style={[s.refBox, { backgroundColor: colors.muted }]}>
        <Text style={[s.refText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          Pallis AG, et al. SIOG — Ann Oncol 2021 · ASCO G-CSF Guideline 2015 · NCCN Breast Cancer + Older Adult Oncology v2.2024 · ECOG 1199 (J Clin Oncol 2008) · OlympiA ASCO 2022 update · ESMO Breast CPG 2023
        </Text>
      </View>
    </>
  );
}

// ─── MAIN SCREEN ─────────────────────────────────────────────────────────────

export default function GeriatricBreastCancer() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('eval');
  const bottomPad = Platform.OS === 'web' ? 100 : insets.bottom + 20;

  const tabs: { id: Tab; label: string }[] = [
    { id: 'eval', label: t('toolScreens.evaluation') },
    { id: 'hormo', label: 'Chirurgie/Hormo.' },
    { id: 'chemo', label: 'Chimio/Ciblé' },
  ];

  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: t('nav.geriatric'),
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
            <Ionicons name="people-outline" size={20} color="#FFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[s.heroTitle, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>
              Cancer du Sein ≥ 60 Ans
            </Text>
            <Text style={[s.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              Oncogériatrie · G8 · CGA · SIOG 2021 · ESMO/NCCN · Traitements adaptés
            </Text>
          </View>
        </View>

        {/* Stats */}
        <View style={{ flexDirection: 'row', marginBottom: 14 }}>
          {[
            { label: 'des cas', value: '40 %', sub: '≥ 65 ans au diag.' },
            { label: 'sensibilité G8', value: '87 %', sub: 'Seuil ≤ 14/17' },
            { label: 'G-CSF ≥ 65 ans', value: 'ASCO 1A', sub: 'Toute chimio cyto.' },
          ].map((st, i) => (
            <View key={i} style={[s.statCard, { backgroundColor: colors.card, borderColor: colors.border, marginRight: i < 2 ? 7 : 0 }]}>
              <Text style={[s.statVal, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>{st.value}</Text>
              <Text style={[s.statLbl2, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{st.label}</Text>
              <Text style={[s.statSub2, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{st.sub}</Text>
            </View>
          ))}
        </View>

        {/* Key alert */}
        <View style={[s.banner, { backgroundColor: '#EF444410', borderColor: '#EF444430', marginBottom: 14 }]}>
          <Ionicons name="warning-outline" size={12} color="#EF4444" style={{ marginRight: 7, marginTop: 1 }} />
          <Text style={[s.bannerText, { color: '#EF4444', fontFamily: 'Inter-SemiBold' }]}>
            L'âge seul ne doit PAS exclure une patiente d'un traitement standard. La décision repose sur la classification gériatrique SIOG (Fit / Vulnérable / Fragile), pas sur l'âge chronologique.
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

        {/* Tab content */}
        <View style={{ marginBottom: 8 }}>
          {tab === 'eval' && <EvalContent colors={colors} />}
          {tab === 'hormo' && <HormoContent colors={colors} />}
          {tab === 'chemo' && <ChemoContent colors={colors} />}
        </View>

        {/* Disclaimer */}
        <View style={[s.disclaimer, { backgroundColor: colors.muted }]}>
          <Ionicons name="information-circle-outline" size={11} color={colors.mutedForeground} style={{ marginRight: 7, marginTop: 1 }} />
          <Text style={[s.disclaimerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            Guide basé sur ESMO 2023 · SIOG 2021 · NCCN Older Adult Oncology v2.2024. Ne remplace pas le jugement clinique. Toute décision en RCP multidisciplinaire avec gériatre.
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

// ─── STYLES ──────────────────────────────────────────────────────────────────
const s = StyleSheet.create({
  root: { flex: 1 },
  scroll: { padding: 16 },
  hero: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, borderWidth: 1, padding: 14, marginBottom: 12 },
  heroIcon: { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  heroTitle: { fontSize: 15 },
  heroSub: { fontSize: 11, marginTop: 2, lineHeight: 16 },
  statCard: { flex: 1, borderRadius: 12, borderWidth: 1, padding: 10, alignItems: 'center' },
  statVal: { fontSize: 13 },
  statLbl2: { fontSize: 9, marginTop: 2, textAlign: 'center' },
  statSub2: { fontSize: 9, marginTop: 1, textAlign: 'center' },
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
  statCell: { flex: 1, borderRadius: 9, borderWidth: 1, padding: 8, alignItems: 'center' },
  statLbl: { fontSize: 9, marginTop: 2, textAlign: 'center' },
  statSub: { fontSize: 9, marginTop: 1, textAlign: 'center' },
  classChip: { borderRadius: 12, borderWidth: 1.5, padding: 12, flexDirection: 'row', alignItems: 'flex-start' },
  classDot: { width: 8, height: 8, borderRadius: 4, marginTop: 5, marginRight: 10, flexShrink: 0 },
  classLabel: { fontSize: 13, marginBottom: 3 },
  classDesc: { fontSize: 11, lineHeight: 16 },
  refBox: { flexDirection: 'row', alignItems: 'flex-start', padding: 11, borderRadius: 12, marginBottom: 12 },
  refText: { flex: 1, fontSize: 10, lineHeight: 15 },
  disclaimer: { flexDirection: 'row', alignItems: 'flex-start', padding: 12, borderRadius: 12, marginBottom: 12 },
  disclaimerText: { flex: 1, fontSize: 11, lineHeight: 16 },
  backBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 13, borderRadius: 14, borderWidth: 1.5 },
  backBtnText: { fontSize: 15 },
});
