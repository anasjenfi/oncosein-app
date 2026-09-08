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

const ACCENT = '#BE185D';
const ACCENT_LIGHT = '#BE185D12';
const ACCENT_BORDER = '#BE185D30';
const GREEN = '#16A34A';
const RED = '#EF4444';
const AMBER = '#F59E0B';

type Tab = 'diag' | 'traitement' | 'fertilite';

// ─── Shared sub-components ───────────────────────────────────────────────────

function SCard({ title, icon, children, colors, accentColor }: {
  title: string; icon: string;
  children: React.ReactNode;
  colors: ReturnType<typeof useColors>;
  accentColor?: string;
}) {
  const ac = accentColor ?? ACCENT;
  return (
    <View style={[sc.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={sc.header}>
        <View style={[sc.iconWrap, { backgroundColor: ac + '18' }]}>
          <Ionicons name={icon as any} size={14} color={ac} />
        </View>
        <Text style={[sc.title, { color: colors.text, fontFamily: 'Inter-Bold' }]}>{title}</Text>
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
  const fontFamily =
    level === 'highlight' || level === 'critical' || level === 'ci' || level === 'safe'
      ? 'Inter-SemiBold' : 'Inter-Medium';
  return (
    <View style={[sc.row, { backgroundColor: bg, borderColor: bc, borderWidth: bg !== 'transparent' ? 1 : 0, borderRadius: 9, marginBottom: 7 }]}>
      <View style={[sc.dot, { backgroundColor: dotColor }]} />
      <View style={{ flex: 1 }}>
        <Text style={[sc.rowLabel, { color: labelColor, fontFamily }]}>{label}</Text>
        {detail ? <Text style={[sc.rowDetail, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{detail}</Text> : null}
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

function TrimesterBadge({ label, color }: { label: string; color: string }) {
  return (
    <View style={[sc.trimBadge, { backgroundColor: color + '18', borderColor: color + '35' }]}>
      <Text style={[sc.trimText, { color, fontFamily: 'Inter-Bold' }]}>{label}</Text>
    </View>
  );
}

function Banner({ text, level, colors }: { text: string; level: 'info' | 'warning' | 'critical' | 'safe'; colors: ReturnType<typeof useColors> }) {
  const color = level === 'critical' ? RED : level === 'warning' ? AMBER : level === 'safe' ? GREEN : ACCENT;
  const icon = level === 'critical' ? 'warning-outline' : level === 'warning' ? 'alert-circle-outline' : level === 'safe' ? 'checkmark-circle-outline' : 'information-circle-outline';
  return (
    <View style={[sc.banner, { backgroundColor: color + '10', borderColor: color + '30' }]}>
      <Ionicons name={icon as any} size={12} color={color} style={{ marginRight: 7, marginTop: 1 }} />
      <Text style={[sc.bannerText, { color, fontFamily: 'Inter-Medium' }]}>{text}</Text>
    </View>
  );
}

// ─── TAB 1 : Diagnostic & Évaluation ────────────────────────────────────────

function DiagContent({ colors }: { colors: ReturnType<typeof useColors> }) {
  return (
    <>
      <Banner level="info" colors={colors}
        text="Cancer associé à la grossesse (CAG) : tout cancer diagnostiqué pendant la grossesse ou dans les 12 mois post-partum. ~1/3 000 grossesses. 1ère cause de cancer pendant la grossesse." />

      <SCard title="Épidémiologie & Particularités" icon="bar-chart-outline" colors={colors}>
        <Row label="Incidence : ~1/3 000 grossesses · Médiane d'âge : 32–34 ans" detail="Incidence en hausse avec le recul de l'âge à la maternité · Représente 1 % de tous les cancers du sein" level="highlight" colors={colors} />
        <Row label="Diagnostic souvent retardé de 5–7 mois" detail="Mastodynie, engorgement mammaire physiologique masquent la tumeur · Tout nodule mammaire persistant > 2 semaines pendant grossesse → biopsie immédiate" level="critical" colors={colors} />
        <Row label="Profil histologique" detail="~60–70 % RH+ · ~15 % HER2+ · ~25 % Triple Négatif (surreprésenté vs grossesse hors CAG) · Grade SBR II–III fréquent · Envahissement ganglionnaire fréquent au diagnostic" colors={colors} />
        <Row label="Pronostic : identique stade pour stade à la femme non enceinte" detail="À stade égal, pas de sur-risque de mortalité lié à la grossesse · Le retard diagnostique explique le pronostic défavorable observé dans certaines séries" level="highlight" colors={colors} />
        <Row label="Décision de poursuite de grossesse : autonomie absolue de la patiente" detail="L'interruption de grossesse ne modifie pas le pronostic maternel · Information claire et non directive · Décision informée, libre, sans pression · RCP multidisciplinaire (onco, obstétricien, psychologue)" level="critical" colors={colors} />
      </SCard>

      <SCard title="Imagerie — Ce qui est Autorisé et Interdit" icon="desktop-outline" colors={colors}>
        <Row label="✓ Échographie mammaire — 1ère intention" detail="Pas de radiation · Distingue lésion solide/kystique · Guidage biopsie · Peut évaluer les ganglions axillaires · À faire en première intention à tout stade de grossesse" level="safe" colors={colors} />
        <Row label="✓ Mammographie (protection pelvienne)" detail="Dose fœtale < 0,03 mGy (limite sécurité : 50 mGy) · Acceptable si protection abdominale plombée · Sensibilité réduite (seins denses pendant grossesse) · 2ème intention après écho" level="safe" colors={colors} />
        <Row label="✓ IRM sans injection de gadolinium" detail="Sécurisée à partir du 2ème trimestre · ÉVITER gadolinium : passage placentaire, dépôt fœtal (pas de données de sécurité long terme) · Indications : bilan extension locale, BRCA connue, multifocalité suspectée" level="safe" colors={colors} />
        <Row label="✓ Biopsie core-biopsie sous échographie" detail="Sécurisée à tout terme · Pas de CI obstétricale · Informer de l'examen histologique habituel + récepteurs hormonaux + HER2" level="safe" colors={colors} />
        <Row label="⚠ TDM TAP : éviter — irradiation fœtale significative" detail="Si indispensable (bilan extension T4/N3/M suspected) : blindage abdominal, limiter coupes, discuter bénéfice/risque en RCP · Préférer IRM abdominale si bilan hépatique requis" level="warning" colors={colors} />
        <Row label="✗ TEP-TDM (FDG-PET) : CONTRE-INDIQUÉE" detail="Radiation fœtale + tératogénicité potentielle du FDG · À réserver au post-partum sauf urgence vitale extrême" level="ci" colors={colors} />
        <Row label="⚠ Scintigraphie osseuse (99mTc) : acceptable si nécessaire" detail="Dose fœtale estimée < 0,5 mGy (largement inférieure au seuil de 50 mGy) · Acceptable si suspicion de métastases osseuses · Bonne hydratation pour accélérer élimination du traceur · IRM rachis/bassin en alternative si disponible" level="warning" colors={colors} />
      </SCard>

      <SCard title="Bilan d'Extension Adapté à la Grossesse" icon="layers" colors={colors}>
        <Row label="N0 clinique : pas de bilan à distance systématique" detail="Risque métastatique identique à hors grossesse · Bilan si symptômes (douleurs osseuses, dyspnée, neurologique)" colors={colors} />
        <Row label="N+ clinique ou T3-T4 : bilan d'extension obligatoire" detail="IRM hépatique sans gadolinium (alternative TDM abdominal si IRM impossible) · Radiographie thorax (protection pelvienne) · IRM rachis si douleurs osseuses · Scintigraphie si os symptomatique" level="warning" colors={colors} />
        <Row label="Marqueurs tumoraux : CA15-3 et ACE" detail="Interprétation difficile pendant grossesse (variations physiologiques) · Utiles pour le suivi évolutif, pas pour le diagnostic" colors={colors} />
        <Row label="Test génétique gBRCA : recommandé" detail="Peut être réalisé pendant la grossesse · Résultat guide le traitement et les perspectives chirurgicales · Délai de résultat : 3–4 semaines" colors={colors} />
      </SCard>

      <SCard title="Organisation & Équipe Multidisciplinaire" icon="people-outline" colors={colors}>
        <Row label="RCP spécialisée CAG obligatoire" detail="Idéalement dans centre de référence cancers rares/CAG · Membres : oncologue, obstétricien, néonatologiste, psychologue, infirmière coordinatrice, sage-femme" level="critical" colors={colors} />
        <Row label="Information complète de la patiente et du partenaire" detail="Risques pour le fœtus de chaque traitement · Risques de ne pas traiter (progression maternelle) · Options de préservation de fertilité si souhait futur · Décision de poursuite ou interruption de grossesse" level="highlight" colors={colors} />
        <Row label="Monitoring obstétrical renforcé sous chimiothérapie" detail="Échographies obstétricales toutes les 4 semaines (croissance fœtale, liquide amniotique, doppler) · RCIU (retard de croissance intra-utérin) sous chimio : 15–25 % · Oligohydramnios : arrêt chimio si sévère" level="critical" colors={colors} />
      </SCard>

      <View style={[sc.refBox, { backgroundColor: colors.muted }]}>
        <Text style={[sc.refText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          Loibl S, et al. ESMO Guidelines — Ann Oncol 2015; 26(suppl 5) · Peccatori FA, et al. ESMO Clinical Practice Guideline 2013 (update 2017) · NCCN Breast Cancer v3.2024 (Breast Cancer in Pregnancy section) · Amant F, et al. Lancet 2012
        </Text>
      </View>
    </>
  );
}

// ─── TAB 2 : Traitements pendant la Grossesse ───────────────────────────────

function TraitContent({ colors }: { colors: ReturnType<typeof useColors> }) {
  return (
    <>
      <Banner level="critical" colors={colors}
        text="Aucune chimiothérapie au 1er trimestre (< 14 SA). Risque tératogène maximal pendant l'organogenèse (J15–J56). À partir du 2ème trimestre : certains agents sont utilisables." />

      <SCard title="Chirurgie pendant la Grossesse" icon="cut-outline" colors={colors}>
        <Row label="Chirurgie mammaire : sécurisée à tout terme" detail="Mastectomie ou chirurgie conservatrice (BCS) · BCS préférée si RT post-op peut être différée après l'accouchement · Mastectomie si RT indispensable précocement" level="safe" colors={colors} />
        <Row label="Anesthésie générale : sécurisée à partir de T2 (≥ 14 SA)" detail="Position en décubitus latéral gauche pour éviter compression cave · Monitoring fœtal en peropératoire (selon terme) · Risque de naissance prématurée : ~5 % chirurgie majeure" level="highlight" colors={colors} />
        <Row label="Ganglion sentinelle (SLNB) : modalités adaptées" detail="Bleu patenté / isosulfan blue : CONTRE-INDIQUÉ (risque anaphylaxie + données de sécurité insuffisantes) · 99mTc (isotope) : ACCEPTABLE (dose fœtale estimée 5 mGy, seuil 50 mGy) · ICG (vert d'indocyanine) : données insuffisantes pendant grossesse, à éviter" level="warning" colors={colors} />
        <Row label="Curage axillaire : si cN+ ou SLNB non réalisable" detail="Morbidité identique hors grossesse · Lymphœdème si bras dominant — kinésithérapie précoce" colors={colors} />
        <Row label="Reconstruction immédiate : à différer post-partum si possible" detail="Diminue la durée d'anesthésie · Réduit risque chirurgical fœtal · Reconstruction post-partum sans impact oncologique" level="warning" colors={colors} />
      </SCard>

      <SCard title="Chimiothérapie — Agents SÛRS (≥ 14 SA)" icon="checkmark-circle-outline" colors={colors} accentColor={GREEN}>
        <Banner level="safe" colors={colors} text="Démarrer au plus tôt à 14 SA (T2 commencé). Dernier cycle : ≥ 3 semaines avant accouchement prévu (récupération hématologique fœtale et maternelle)." />
        <View style={{ height: 6 }} />

        <Row label="✓ Anthracyclines (Doxorubicine, Épirubicine) — SÉCURISÉES en T2-T3" detail="AC × 4 ou EC × 4 : données rassurantes sur 1 000+ fœtus exposés · Pas d'augmentation des malformations · Suivi cardiaque fœtal recommandé (échocardiographie fœtale si possible) · Dose cumulée maternelle à surveiller" level="safe" colors={colors} />
        <Row label="✓ Taxanes (Paclitaxel, Docétaxel) — ACCEPTABLES en T2-T3" detail="Données croissantes (> 200 cas publiés) · Paclitaxel hebdomadaire bien documenté · Docétaxel : série limitée mais rassurante · Préférer après 26 SA si possible (données < 26 SA plus limitées)" level="safe" colors={colors} />
        <Row label="✓ Cyclophosphamide — SÉCURISÉ en T2-T3" detail="Composant des protocoles AC/EC/CMF · Données rassurantes en T2-T3 · Éviter T1 (risque malformation)" level="safe" colors={colors} />
        <Row label="✓ Carboplatine — UTILISABLE si nécessaire (gBRCA+, TN)" detail="Données limitées mais rassurantes dans les séries publiées · BRCA1/2 mutée + grossesse : carboplatine justifié · Ajuster dose sur CrCl (modifier pendant grossesse : DFG augmenté)" level="highlight" colors={colors} />
        <Row label="✓ 5-Fluorouracile (FEC) — ACCEPTABLE en T2-T3" detail="Composant du protocole FEC-D · Éviter au 1er trimestre (antifolate) · En T2-T3 : données rassurantes" level="safe" colors={colors} />
        <Row label="✓ Schémas recommandés en pratique" detail="① AC × 4 → Paclitaxel qw × 12 post-partum · ② EC × 4 (si T2 au diagnostic) · ③ Paclitaxel qw (si anthracycline CI) · G-CSF si neutropénie : filgrastim acceptable, pégfilgrastim données plus limitées" level="highlight" colors={colors} />
      </SCard>

      <SCard title="Agents CONTRE-INDIQUÉS pendant la Grossesse" icon="close-circle-outline" colors={colors} accentColor={RED}>
        <Banner level="critical" colors={colors} text="CI absolues — ne jamais administrer pendant la grossesse, quel que soit le terme." />
        <View style={{ height: 6 }} />

        <Row label="✗ Méthotrexate — CI ABSOLUE (tout trimestre)" detail="Antagoniste folate → tératogène majeur · Syndrome de méthotrexate fœtal : craniosynostose, retard mental, anomalies squelettiques, mort fœtale · Inclus dans certains protocoles CMF — ÉVITER pendant grossesse" level="ci" colors={colors} />
        <Row label="✗ Tamoxifène — CI ABSOLUE" detail="Tératogène : anomalies génitales (ambiguïté), fausses couches, mort fœtale · À arrêter avant conception · Washout : 3 mois avant grossesse envisagée · POSITIVE trial : interruption sécurisée APRÈS accouchement et sevrage allaitement" level="ci" colors={colors} />
        <Row label="✗ Inhibiteurs d'Aromatase — CI ABSOLUE" detail="Létrozole / Anastrozole / Exémestane : bloquent estradiol essentiel au développement fœtal · Pas d'indication pendant grossesse (patiente est fertile par définition)" level="ci" colors={colors} />
        <Row label="✗ Trastuzumab — CI ABSOLUE" detail="Oligohydramnios sévère (anhydramnios) → insuffisance rénale fœtale irréversible, décès néonatal · Cas rapportés : mort fœtale in utero · Arrêter immédiatement si grossesse découverte sous trastuzumab" level="ci" colors={colors} />
        <Row label="✗ Pertuzumab — CI ABSOLUE" detail="Données précliniques tératogènes · Mécanisme similaire à trastuzumab · Oligohydramnios probable · Pas de données humaines solides" level="ci" colors={colors} />
        <Row label="✗ T-DM1 / T-DXd / Sacituzumab — CI ABSOLUE" detail="ADC : payload cytotoxique franchit le placenta · Pas de données humaines · Tératogénicité certaine dans modèles animaux" level="ci" colors={colors} />
        <Row label="✗ Pembrolizumab / Immunothérapies — CI ABSOLUE" detail="Checkpoint inhibitors : activent immunité maternelle contre antigènes fœtaux paternels → fausses couches, mort fœtale, RCIU sévère · Modèles murins : létalité fœtale élevée · KEYNOTE-522 : exclusion grossesse" level="ci" colors={colors} />
        <Row label="✗ CDK4/6 inhibiteurs — CI ABSOLUE" detail="Palbociclib / Ribociclib / Abemaciclib : embryotoxiques dans modèles animaux (malformations osseuses) · Pas de données humaines · Contraception obligatoire pendant traitement" level="ci" colors={colors} />
        <Row label="✗ Olaparib / PARP inhibiteurs — CI ABSOLUE" detail="Inhibition réparation ADN embryonnaire → mort cellulaire massive · Tératogène confirmé in vitro et animaux · Contraception obligatoire pendant et 6 mois après traitement" level="ci" colors={colors} />
      </SCard>

      <SCard title="Radiothérapie pendant la Grossesse" icon="flash-outline" colors={colors}>
        <Row label="RT mammaire : CONTRE-INDIQUÉE pendant grossesse (sauf urgence)" detail="Même avec protection : dose de diffusion fœtale inacceptable · Différer systématiquement après accouchement · Si mastectomie réalisée et RT indispensable précocement → accouchement induit ≥ 34 SA si possible" level="critical" colors={colors} />
        <Row label="RT palliative en urgence (compression médullaire)" detail="Possible avec blindage si bénéfice vital maternel immédiat · Champs loin du fœtus (rachis cervical/thoracique) : dose fœtale plus acceptable · Décision RCP + physicien médical pour calcul dosimétrique fœtal" level="warning" colors={colors} />
      </SCard>

      <SCard title="Allaitement sous Traitement" icon="heart" colors={colors}>
        <Row label="Chimiothérapie : CI à l'allaitement" detail="Délai de sécurité : attendre 2 semaines après le dernier cycle avant d'allaiter (élimination de la majorité des agents) · En pratique si chimio post-partum planifiée : recommander biberon d'emblée" level="critical" colors={colors} />
        <Row label="Tamoxifène et AI : CI à l'allaitement" detail="Passage dans le lait maternel · Effets estrogéniques/anti-estrogéniques sur le nourrisson · Ne pas allaiter si hormonothérapie en cours" level="critical" colors={colors} />
        <Row label="Trastuzumab : déconseillé" detail="Données insuffisantes de sécurité · Poids moléculaire élevé (passage faible mais non nul) · Recommander de ne pas allaiter par précaution" level="warning" colors={colors} />
        <Row label="Tamoxifène peut être repris après sevrage allaitement complet" detail="POSITIVE trial : reprise tamoxifène possible après sevrage · Pas de délai minimum entre sevrage et reprise tamoxifène" level="highlight" colors={colors} />
      </SCard>

      <View style={[sc.refBox, { backgroundColor: colors.muted }]}>
        <Text style={[sc.refText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          ESMO CAG Guidelines 2017 (update en cours) · Cardonick EH, et al. Lancet Oncol 2010 · Loibl S, et al. Ann Oncol 2015 · NCCN Breast Cancer v3.2024 · Azim HA, et al. Breast 2012 · Avilés A, et al. Cancer 1999 (anthracyclines) · Ring AE, et al. Br J Cancer 2005
        </Text>
      </View>
    </>
  );
}

// ─── TAB 3 : Accouchement, Fertilité & POSITIVE Trial ───────────────────────

function FertiliteContent({ colors }: { colors: ReturnType<typeof useColors> }) {
  return (
    <>
      <Banner level="info" colors={colors}
        text="Essai POSITIVE (NEJM 2023) : interruption temporaire de l'hormonothérapie pour grossesse est SÉCURISÉE. 74 % des participantes ont eu un enfant vivant. Pas d'excès de rechute à 3 ans." />

      <SCard title="Timing de l'Accouchement" icon="calendar" colors={colors}>
        <Row label="Ne jamais induire prématurément le seul motif oncologique" detail="Le cancer du sein ne constitue pas une indication à l'accouchement prématuré sauf situation maternelle vitale urgente (progression rapide T4/M1 nécessitant RT ou agents CI pendant grossesse)" level="critical" colors={colors} />
        <Row label="Terme optimal : ≥ 36–37 SA" detail="Prématurité iatrogène = principal risque néonatal des CAG · Poumons fœtaux matures à 37 SA · Planifier avec obstétricien le terme d'accouchement en fonction du calendrier chimio" level="highlight" colors={colors} />
        <Row label="Intervalle chimio-accouchement : MINIMUM 3 semaines" detail="Permet récupération NFS maternelle et fœtale · Évite aplasie néonatale grave · Dernier cycle de chimio ≥ 3 semaines avant date d'accouchement prévue" level="critical" colors={colors} />
        <Row label="Mode d'accouchement : voie basse ou C-section selon critères obstétricaux" detail="Pas de modification des critères de C-section par le cancer · Voie basse ne contre-indique pas le traitement oncologique ultérieur · Préférer maternité de niveau III si prématurité < 34 SA prévue" colors={colors} />
        <Row label="Post-partum : reprendre le traitement oncologique rapidement" detail="Délai idéal entre accouchement et reprise chimio : 2–4 semaines (cicatrisation, récupération) · RT : démarrable 4–6 semaines post-partum si allaitement arrêté" level="warning" colors={colors} />
      </SCard>

      <SCard title="Essai POSITIVE — Grossesse Après Cancer du Sein RH+" icon="star" colors={colors}>
        <TrialBadge name="NEJM 2023 — Partridge AH et al. · N Engl J Med 2023;388:1815" colors={colors} />
        <Row label="Question : l'interruption temporaire de l'HT pour grossesse augmente-t-elle le risque de rechute ?" level="highlight" colors={colors} />
        <Row label="Population : 518 femmes RH+, HER2−, âge ≤ 42 ans · ≥ 18 mois d'HT avant inclusion" detail="Stades I–III · Tout sous-type RH+ · Tamoxifène ou AI (préménopause = tamoxifène)" colors={colors} />
        <Row label="Résultats clés (suivi médian 41 mois)" detail="DFS HR 0,81 (95 % CI 0,57–1,15) — non-inférieur · Rechutes : 8,9 % (interruption) vs 9,2 % (données historiques SOFT/TEXT) · Pas de surrisque de rechute démontré" level="safe" colors={colors} />
        <Row label="74 % des participantes ont eu au moins un enfant vivant" detail="Taux de grossesse à terme très satisfaisant · 55 % de grossesses spontanées · 45 % par AMP (FIV/ICSI)" level="safe" colors={colors} />
        <Row label="Protocole POSITIVE — Comment procéder" detail="① Attendre ≥ 18 mois d'HT avant d'envisager interruption · ② Washout tamoxifène : 3 mois · Washout AI : 3 mois · ③ Tenter grossesse pendant interruption (naturellement ou AMP) · ④ Reprendre HT après accouchement + sevrage allaitement complet · ⑤ Durée totale HT = 5–10 ans (périodes d'interruption ne comptent pas)" level="highlight" colors={colors} />
        <Row label="ATTENTION : données de suivi à 3 ans — suivi long terme en cours" detail="Rechutes tardives RH+ possibles à 5–10 ans · Informer la patiente : résultats définitifs à 5 ans attendus 2027 · Décision informée et documentée en RCP" level="warning" colors={colors} />
      </SCard>

      <SCard title="Préservation de la Fertilité — AVANT Chimiothérapie" icon="locate-outline" colors={colors}>
        <Banner level="critical" colors={colors} text="Consultation oncofertilité URGENTE dès l'annonce diagnostique — avant le 1er cycle de chimiothérapie. Délai maximum acceptable : 2 semaines." />
        <View style={{ height: 6 }} />
        <Row label="① Cryopréservation d'embryons (FIV) — méthode de référence" detail="Efficacité la plus élevée : 40–50 % de naissances vivantes par transfert · Nécessite partenaire ou donneur de sperme · Protocole de stimulation ovarienne d'urgence : 2–3 semaines · Référer CECOS / centre d'AMP immédiatement" level="highlight" colors={colors} />
        <Row label="② Cryopréservation d'ovocytes matures — si sans partenaire" detail="Efficacité légèrement inférieure aux embryons : 35–45 % par transfert · Même protocole de stimulation · Recommandée si refus de donneur de sperme" level="highlight" colors={colors} />
        <Row label="③ Protocole de stimulation ovarienne d'URGENCE (RH+)" detail="Létrozole 2,5–5 mg/j D1–7 + FSH (protocole Oktay/Proctor) → pas d'élévation prolongée estradiol · Durée : 10–14 jours de stimulation → ponction · SÉCURISÉ pour patiente RH+ (estradiol peak limité vs protocoles classiques)" level="highlight" colors={colors} />
        <Row label="④ Cryopréservation de tissu ovarien (CTO) — option si urgence extrême" detail="Pas de délai de stimulation · Indiquée si : enfants prépubères, urgence chimio < 1 semaine, refus stimulation · Réimplantation discutée après traitement (risque théorique de réimplantation cellules tumorales — données rassurantes pour sein)" level="warning" colors={colors} />
      </SCard>

      <SCard title="GnRH Agoniste pendant Chimiothérapie — Protection Ovarienne" icon="shield" colors={colors}>
        <Row label="Goséréline 3,6 mg SC mensuel pendant toute la durée de la chimio" detail="Mécanisme : mise au repos ovarien → réduction de l'atteinte des follicules par chimio · Commence 1–2 semaines avant le 1er cycle" colors={colors} />
        <Row label="POEMS Trial (NEJM 2015) — TN" detail="Prémature Ovarian Failure : 8 % (goséréline) vs 22 % (chimio seule) · OS à 4 ans : 89 % vs 78 % (HR 0,55) — AMÉLIORATION SURVIE inattendue · Bénéfice de fertilité + possible bénéfice oncologique en TN" level="safe" colors={colors} />
        <Row label="PROMISE-GIM6 (Lancet Oncol 2016)" detail="Insuffisance ovarienne précoce : 8,9 % (goséréline) vs 25,9 % (chimio seule) · RH+ et TN confondus · Grossesse : 10 % vs 2 % (goséréline vs contrôle)" level="safe" colors={colors} />
        <Row label="IMPORTANT : le GnRH agoniste ne remplace PAS la cryopréservation" detail="Méthode complémentaire, non exclusive · Proposer les deux quand délai le permet · En RH+ : l'analogue GnRH peut être démarré conjointement à la FIV en urgence" level="critical" colors={colors} />
        <Row label="Effets indésirables pendant chimio" detail="Bouffées vasomotrices, sécheresse vaginale, arthralgies · Ostéoporose si > 6 mois : supplémentation Ca2+ + Vit D · Réversible à l'arrêt" colors={colors} />
      </SCard>

      <SCard title="Fertilité après Traitement — Données de Sécurité" icon="trending-up" colors={colors}>
        <Row label="Grossesse après cancer du sein RH+ : SÉCURISÉE (essai POSITIVE)" detail="Pas de surrisque de rechute démontré · Attendre ≥ 18 mois d'HT avant interruption · Voir section POSITIVE" level="safe" colors={colors} />
        <Row label="Grossesse après cancer du sein TN : données rassurantes" detail="L'estrogène de grossesse ne stimule pas les tumeurs TN (pas de récepteurs) · Attendre 2 ans après fin traitement (période à plus haut risque de rechute précoce) · Méta-analyse (Valachis 2010) : pas de surrisque maternel" level="safe" colors={colors} />
        <Row label="Grossesse après cancer du sein HER2+ : données limitées" detail="Trastuzumab doit être terminé · Attendre ≥ 7 mois de washout post-trastuzumab avant grossesse · Données rassurantes dans petites séries" level="highlight" colors={colors} />
        <Row label="Allaitement après cancer du sein : possible si traitement terminé" detail="Sein irradié : production de lait diminuée mais pas nulle · Allaitement contre-indication si chimio ou HT en cours (voir onglet Traitement) · Psychologiquement bénéfique · Pas de surrisque de rechute lié à l'allaitement (ESMO)" level="highlight" colors={colors} />
        <Row label="Délais recommandés avant grossesse (après fin traitement)" detail="RH+ : ≥ 18–24 mois HT + 3 mois washout (POSITIVE) · TN : ≥ 2 ans post-chimio · HER2+ : ≥ 7 mois post-trastuzumab · Olaparib : ≥ 6 mois post-arrêt" level="warning" colors={colors} />
      </SCard>

      <SCard title="Accompagnement Psychosocial" icon="heart" colors={colors} accentColor={ACCENT}>
        <Row label="Sentiment de culpabilité : 'la grossesse a caché le cancer'" detail="Fréquent et intense · Information factuelle : la grossesse n'aggrave pas le pronostic à stade égal · Support psychologique systématique pour la patiente ET le partenaire" level="highlight" colors={colors} />
        <Row label="Anxiété pour le bébé sous traitement" detail="Exacerbée par les incertitudes sur la toxicité fœtale · Rassurer sur les données rassurantes des agents autorisés en T2-T3 · Échographies obstétricales fréquentes = outil de réassurance" colors={colors} />
        <Row label="Deuil si interruption de grossesse ou perte fœtale" detail="IMG médicale si traitement urgent CI pendant grossesse · Accompagnement par psychologue spécialisé · Associations de patientes (SEIN&SENS, Mathilde Association)" level="critical" colors={colors} />
        <Row label="Décision de grossesse future : processus non urgent" detail="Ne pas presser la décision de grossesse future · Réévaluer désir de maternité après stabilisation oncologique · Groupe de paroles si disponible" colors={colors} />
      </SCard>

      <View style={[sc.refBox, { backgroundColor: colors.muted }]}>
        <Text style={[sc.refText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          Partridge AH, et al. POSITIVE Trial — N Engl J Med 2023;388:1815 · Moore HCF, et al. POEMS Trial — N Engl J Med 2015;372:923 · Lambertini M, et al. PROMISE-GIM6 — Lancet Oncol 2018 · ESMO CAG Guidelines 2017 · NCCN Breast Cancer v3.2024 · Oktay K, et al. JCO 2006 (stimulation létrozole)
        </Text>
      </View>
    </>
  );
}

// ─── MAIN SCREEN ─────────────────────────────────────────────────────────────

export default function PregnancyBreastCancer() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('diag');
  const bottomPad = Platform.OS === 'web' ? 100 : insets.bottom + 20;

  const tabs: { id: Tab; label: string }[] = [
    { id: 'diag', label: 'Diagnostic' },
    { id: 'traitement', label: 'Traitements' },
    { id: 'fertilite', label: 'Fertilité' },
  ];

  return (
    <View style={[g.root, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: t('nav.pregnancy'),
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
            <Ionicons name="heart-outline" size={20} color="#FFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[g.heroTitle, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>
              Cancer du Sein & Grossesse
            </Text>
            <Text style={[g.heroSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              Cancer associé à la grossesse · ESMO · NCCN · POSITIVE Trial 2023
            </Text>
          </View>
        </View>

        {/* Stats */}
        <View style={{ flexDirection: 'row', marginBottom: 14 }}>
          {[
            { value: '1/3 000', label: 'grossesses', sub: 'CBS associé' },
            { value: '≥ 14 SA', label: 'chimio autorisée', sub: '2ème trimestre' },
            { value: '74 %', label: 'naissances vivantes', sub: 'Essai POSITIVE' },
          ].map((st, i) => (
            <View key={i} style={[g.statCard, { backgroundColor: colors.card, borderColor: colors.border, marginRight: i < 2 ? 7 : 0 }]}>
              <Text style={[g.statVal, { color: ACCENT, fontFamily: 'Inter-Bold' }]}>{st.value}</Text>
              <Text style={[g.statLbl, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{st.label}</Text>
              <Text style={[g.statSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{st.sub}</Text>
            </View>
          ))}
        </View>

        {/* Trimester indicator */}
        <View style={{ flexDirection: 'row', marginBottom: 14 }}>
          <TrimesterBadge label="T1 (< 14 SA) : Chimio CI" color={RED} />
          <View style={{ width: 8 }} />
          <TrimesterBadge label="T2–T3 (≥ 14 SA) : Certains agents autorisés" color={GREEN} />
        </View>

        {/* Tabs */}
        <View style={[g.tabBar, { backgroundColor: colors.muted, borderRadius: 14 }]}>
          {tabs.map((t) => (
            <TouchableOpacity
              key={t.id}
              style={[g.tabBtn, tab === t.id && [g.tabActive, { backgroundColor: ACCENT, shadowColor: ACCENT }]]}
              onPress={() => { Haptics.selectionAsync(); setTab(t.id); }}
              activeOpacity={0.8}
            >
              <Text style={[g.tabLabel, {
                color: tab === t.id ? '#FFF' : colors.mutedForeground,
                fontFamily: tab === t.id ? 'Inter-Bold' : 'Inter-Regular',
              }]}>
                {t.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ marginBottom: 8 }}>
          {tab === 'diag' && <DiagContent colors={colors} />}
          {tab === 'traitement' && <TraitContent colors={colors} />}
          {tab === 'fertilite' && <FertiliteContent colors={colors} />}
        </View>

        <View style={[g.disclaimer, { backgroundColor: colors.muted }]}>
          <Ionicons name="information-circle-outline" size={11} color={colors.mutedForeground} style={{ marginRight: 7, marginTop: 1 }} />
          <Text style={[g.disclaimerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            Basé sur ESMO CAG Guidelines 2017 · NCCN Breast Cancer v3.2024 · POSITIVE (NEJM 2023) · POEMS (NEJM 2015). Ne remplace pas le jugement clinique — toute décision validée en RCP multidisciplinaire (onco + obstétricien + psychologue).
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
  statVal: { fontSize: 12 },
  statLbl: { fontSize: 9, marginTop: 2, textAlign: 'center' },
  statSub: { fontSize: 9, marginTop: 1, textAlign: 'center' },
  tabBar: { flexDirection: 'row', padding: 4, marginBottom: 14 },
  tabBtn: { flex: 1, alignItems: 'center', paddingVertical: 9, borderRadius: 10 },
  tabActive: { shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 4, elevation: 3 },
  tabLabel: { fontSize: 13, textAlign: 'center' },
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
  trimBadge: { borderRadius: 8, borderWidth: 1, paddingHorizontal: 10, paddingVertical: 5 },
  trimText: { fontSize: 11 },
  banner: { flexDirection: 'row', alignItems: 'flex-start', padding: 10, borderRadius: 10, borderWidth: 1, marginBottom: 6 },
  bannerText: { flex: 1, fontSize: 11, lineHeight: 17 },
  refBox: { flexDirection: 'row', alignItems: 'flex-start', padding: 11, borderRadius: 12, marginBottom: 12 },
  refText: { flex: 1, fontSize: 10, lineHeight: 15 },
});
