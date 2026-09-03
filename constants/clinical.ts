export type BiRads = '0' | '1' | '2' | '3' | '4A' | '4B' | '4C' | '5' | '6';
export type MenoStatus = 'premenopausal' | 'postmenopausal' | 'unknown';
export type Histotype = 'dcis' | 'lcis' | 'cci' | 'cli' | 'other_invasive';
export type GradeSBR = 1 | 2 | 3;
export type HormonalStatus = 'positive' | 'negative';
export type Her2Status = 'negative' | 'equivocal' | 'positive';
export type Ki67Level = 'low' | 'intermediate' | 'high';
export type TStage = 'T1' | 'T2' | 'T3' | 'T4';
export type NStage = 'N0' | 'N1' | 'N2' | 'N3';
export type MStage = 'M0' | 'M1';
export type UrgencyLevel = 'routine' | 'urgent' | 'semi_urgent';

export type MolecularSubtype =
  | 'luminal_a'
  | 'luminal_b_her2_neg'
  | 'luminal_b_her2_pos'
  | 'her2_enriched'
  | 'triple_negative';

export type BRCAStatus = 'positive' | 'negative' | 'unknown';

export interface AssessmentData {
  patientAge: number;
  menoStatus: MenoStatus;
  familyHistory: boolean;
  personalHistory: boolean;
  brcaStatus?: BRCAStatus;
  birads: BiRads;
  histotype: Histotype | null;
  gradeSBR: GradeSBR | null;
  reStatus: HormonalStatus | null;
  rpStatus: HormonalStatus | null;
  her2Status: Her2Status | null;
  ki67: Ki67Level | null;
  tStage: TStage | null;
  nStage: NStage | null;
  mStage: MStage | null;
}

export interface AdditionalExam {
  name: string;
  indication: string;
  urgency: UrgencyLevel;
  category: 'imaging' | 'biology' | 'pathology' | 'cardio' | 'genetics' | 'fertility';
}

export interface TreatmentItem {
  title: string;
  details: string[];
  type: 'surgery' | 'chemo' | 'radio' | 'hormone' | 'targeted' | 'immuno' | 'supportive';
}

export type FollowUpPhase = 'treatment' | 'early' | 'mid' | 'late' | 'longterm';

export interface FollowUpPeriod {
  phase: FollowUpPhase;
  period: string;
  interval: string;
  doctorTasks: string[];
  patientAlerts: string[];
}

export interface ClinicalResult {
  biopsyRequired: boolean;
  imagingManagement?: string;
  followUpRecommendation?: string;
  molecularSubtype?: MolecularSubtype;
  stage?: string;
  additionalExams: AdditionalExam[];
  treatmentPlan: TreatmentItem[];
  followUpSchedule?: FollowUpPeriod[];
  youngPatientRisk?: boolean;
  brcaPositive?: boolean;
  multidisciplinaryRequired: boolean;
  urgencyLevel: UrgencyLevel;
  notes: string[];
  reference: string;
}

export function getMolecularSubtype(data: AssessmentData): MolecularSubtype | null {
  if (!data.reStatus || !data.rpStatus || !data.her2Status || !data.ki67) return null;
  const hrPositive = data.reStatus === 'positive' || data.rpStatus === 'positive';
  const her2Pos = data.her2Status === 'positive';
  const her2Neg = data.her2Status === 'negative';
  const ki67Low = data.ki67 === 'low';
  const ki67High = data.ki67 === 'high' || data.ki67 === 'intermediate';

  if (!hrPositive && her2Neg) return 'triple_negative';
  if (!hrPositive && her2Pos) return 'her2_enriched';
  if (hrPositive && her2Pos) return 'luminal_b_her2_pos';
  if (hrPositive && her2Neg) {
    if (ki67Low && data.rpStatus === 'positive' && (data.gradeSBR === 1 || data.gradeSBR === 2)) {
      return 'luminal_a';
    }
    return 'luminal_b_her2_neg';
  }
  return null;
}

export function getStage(t: TStage | null, n: NStage | null, m: MStage | null): string {
  if (!t || !n || !m) return 'Non défini';
  if (m === 'M1') return 'Stade IV (Métastatique)';
  // AJCC 8e édition — groupes de stades anatomiques
  if (n === 'N3') return 'Stade IIIC';
  if (t === 'T4') return 'Stade IIIB'; // T4 N0/N1/N2 M0 = IIIB (T4N3 déjà traité ci-dessus)
  if (n === 'N2') return t === 'T3' ? 'Stade IIIA' : 'Stade IIIA'; // T1-T3 N2 = IIIA
  if (t === 'T3') return n === 'N0' ? 'Stade IIB' : 'Stade IIIA'; // T3N1 = IIIA
  if (t === 'T2') return n === 'N0' ? 'Stade IIA' : 'Stade IIB';
  if (t === 'T1') return n === 'N0' ? 'Stade IA' : 'Stade IIA';
  return 'Non défini';
}

export function getBiRadsManagement(birads: BiRads): { biopsyRequired: boolean; management: string; followUp: string; urgency: UrgencyLevel } {
  switch (birads) {
    case '0':
      return { biopsyRequired: false, management: 'Bilan incomplet — imagerie complémentaire nécessaire', followUp: 'Compléter par mammographies de face et profil + échographie mammaire ± IRM', urgency: 'semi_urgent' };
    case '1':
      return { biopsyRequired: false, management: 'Mammographie normale', followUp: 'Surveillance mammographique annuelle standard', urgency: 'routine' };
    case '2':
      return { biopsyRequired: false, management: 'Lésion bénigne', followUp: 'Surveillance mammographique annuelle standard', urgency: 'routine' };
    case '3':
      return { biopsyRequired: false, management: 'Lésion probablement bénigne (< 2% malignité)', followUp: 'Contrôle à 4 mois (nodule/opacité) ou 6 mois (micro-calcifications). En cas d\'antécédents familiaux : discuter la biopsie', urgency: 'routine' };
    case '4A':
      return { biopsyRequired: true, management: 'Lésion suspecte — VPP faible (2-10%)', followUp: 'Microbiopsie guidée par échographie ou stéréotaxie. Pose de clip recommandée.', urgency: 'semi_urgent' };
    case '4B':
      return { biopsyRequired: true, management: 'Lésion suspecte — VPP intermédiaire (10-50%)', followUp: 'Microbiopsie 14G ou 16G guidée. Pose de clip obligatoire.', urgency: 'semi_urgent' };
    case '4C':
      return { biopsyRequired: true, management: 'Lésion suspecte — VPP forte (>50%)', followUp: 'Microbiopsie/macrobiopsie en urgence. Bilan d\'extension selon résultats.', urgency: 'urgent' };
    case '5':
      return { biopsyRequired: true, management: 'Haute probabilité de malignité (≥ 95%)', followUp: 'Biopsie en urgence. Préparer le bilan pré-thérapeutique en parallèle.', urgency: 'urgent' };
    case '6':
      return { biopsyRequired: false, management: 'Malignité prouvée — prise en charge thérapeutique', followUp: 'Bilan d\'extension + RCP. Compléter le bilan anatomopathologique.', urgency: 'urgent' };
  }
}

export function computeAdditionalExams(data: AssessmentData): AdditionalExam[] {
  const exams: AdditionalExam[] = [];
  const isInvasive = data.histotype && data.histotype !== 'dcis' && data.histotype !== 'lcis';

  if (data.her2Status === 'equivocal') {
    exams.push({ name: 'FISH / CISH HER2', indication: 'HER2 IHC 2+ (résultat équivoque) — nécessite confirmation par hybridation in situ', urgency: 'urgent', category: 'pathology' });
  }

  const hasHighTStage = data.tStage === 'T3' || data.tStage === 'T4';
  const hasHighNStage = data.nStage === 'N2' || data.nStage === 'N3';
  const isMetastatic = data.mStage === 'M1';
  const isLobularHighStage = data.histotype === 'cli' && (data.tStage === 'T2' || data.tStage === 'T3');
  const needsExtensionBilan = isInvasive && (hasHighTStage || hasHighNStage || isMetastatic || isLobularHighStage);

  if (needsExtensionBilan) {
    exams.push({ name: 'Scanner thoraco-abdomino-pelvien', indication: 'Bilan d\'extension (T3/T4 ou N2/N3) — recherche de métastases pulmonaires, hépatiques et ganglionnaires', urgency: 'urgent', category: 'imaging' });
    exams.push({ name: 'Scintigraphie osseuse', indication: 'Bilan d\'extension — recherche de métastases osseuses', urgency: 'urgent', category: 'imaging' });
  }

  const needsMRI = isInvasive && (
    data.histotype === 'cli' ||
    (data.tStage === 'T2' || data.tStage === 'T3')
  );

  if (needsMRI) {
    exams.push({ name: 'IRM mammaire bilatérale', indication: data.histotype === 'cli' ? 'Carcinome lobulaire invasif — évaluation de l\'extension locale (multifocalité)' : 'Évaluation de la taille tumorale et recherche de multifocalité avant traitement néoadjuvant', urgency: 'semi_urgent', category: 'imaging' });
  }

  const subtype = getMolecularSubtype(data);
  const needsChemo = isInvasive && (
    subtype === 'triple_negative' ||
    subtype === 'her2_enriched' ||
    subtype === 'luminal_b_her2_pos' ||
    subtype === 'luminal_b_her2_neg'
  );

  if (needsChemo) {
    exams.push({ name: 'Échocardiographie (FEVG)', indication: 'Évaluation cardiaque pré-thérapeutique avant anthracyclines et/ou trastuzumab', urgency: 'semi_urgent', category: 'cardio' });
    exams.push({ name: 'Bilan biologique pré-thérapeutique', indication: 'NFS, bilan hépatique, rénal, ionogramme, coagulation avant chimiothérapie', urgency: 'semi_urgent', category: 'biology' });
  }

  const needsGenetics = isInvasive && (
    data.patientAge < 40 ||
    data.familyHistory ||
    (subtype === 'triple_negative' && data.patientAge < 60) ||
    data.personalHistory
  );

  if (needsGenetics) {
    exams.push({ name: 'Consultation d\'oncogénétique', indication: data.patientAge < 40 ? 'Age < 40 ans — indication systématique' : data.familyHistory ? 'Antécédents familiaux de cancer du sein / ovaire' : 'Triple négatif < 60 ans ou ATCD personnels', urgency: 'semi_urgent', category: 'genetics' });
  }

  if (isInvasive && data.menoStatus === 'premenopausal' && data.patientAge < 40) {
    exams.push({ name: 'Consultation préservation de la fertilité', indication: 'Patiente préménopausée jeune avant chimiothérapie gonadotoxique — indication urgente avant tout traitement', urgency: 'urgent', category: 'fertility' });
  }

  return exams;
}

export function computeTreatmentPlan(data: AssessmentData): TreatmentItem[] {
  const items: TreatmentItem[] = [];
  const subtype = getMolecularSubtype(data);
  const isInvasive = data.histotype && data.histotype !== 'dcis' && data.histotype !== 'lcis';

  // Numeric staging helpers
  const tNum = data.tStage === 'T1' ? 1 : data.tStage === 'T2' ? 2 : data.tStage === 'T3' ? 3 : data.tStage === 'T4' ? 4 : 0;
  const nNum = data.nStage === 'N0' ? 0 : data.nStage === 'N1' ? 1 : data.nStage === 'N2' ? 2 : data.nStage === 'N3' ? 3 : 0;

  // Staging risk booleans
  const isTNM_LowRisk = tNum === 1 && nNum === 0 && data.mStage === 'M0';
  const isHighStage = tNum >= 3 || nNum >= 2;           // T3/T4 or N2/N3
  const isNodePos = nNum >= 1;
  const isMetastatic = data.mStage === 'M1';
  const isPreMeno = data.menoStatus === 'premenopausal';
  const isPostMeno = data.menoStatus === 'postmenopausal';
  const isYoung = data.patientAge > 0 && data.patientAge < 40;
  const isElderly = data.patientAge >= 70;
  const isBRCA = data.brcaStatus === 'positive';

  // Subtype booleans
  const isHER2pos = subtype === 'her2_enriched' || subtype === 'luminal_b_her2_pos';
  const isLuminal = subtype === 'luminal_a' || subtype === 'luminal_b_her2_neg' || subtype === 'luminal_b_her2_pos';
  const isTN = subtype === 'triple_negative';

  // ──────────────────────────────────────────────────────────
  // DCIS (Carcinome Canalaire In Situ)
  // ──────────────────────────────────────────────────────────
  if (data.histotype === 'dcis') {
    items.push({
      title: 'Chirurgie — CCIS',
      type: 'surgery',
      details: [
        'Traitement conservateur (tumorectomie) : marges ≥ 2 mm en tissu sain (standard)',
        'Mastectomie totale si : taille > 3 cm, multifocalité, marges non obtenues après reprise, microcalcifications diffuses',
        'Biopsie du ganglion sentinelle : recommandée si mastectomie, ou CCIS grade III / étendu ≥ 2 cm (risque de carcinome infiltrant occulte)',
        'Conservation de la plaque aréolo-mamelonnaire possible si critères réunis (marge radiologique ≥ 1 cm, pas de maladie de Paget)',
      ],
    });
    items.push({
      title: 'Radiothérapie — CCIS',
      type: 'radio',
      details: [
        'Après chirurgie conservatrice : irradiation du sein entier obligatoire — 40,05 Gy / 15 fr (hypofractionnement modéré — standard SENORIF)',
        'Boost sur le lit tumoral discuté : haut grade, marges < 2 mm, âge < 50 ans',
        'Après mastectomie totale : irradiation non indiquée si bas risque (pT1-pT2 bien excisé)',
        'Option irradiation partielle (IPS) si bas risque : âge > 50 ans, pT1N0, grade I-II, RH+, marges saines, pas d\'emboles',
      ],
    });
    if (data.reStatus === 'positive') {
      items.push({
        title: 'Hormonothérapie — CCIS RE+',
        type: 'hormone',
        details: [
          isPreMeno
            ? 'Tamoxifène 20 mg/j × 5 ans — réduit le risque de récidive ipsi et controlatérale (NSABP B-24)'
            : 'Inhibiteur d\'aromatase (anastrozole ou létrozole) × 5 ans — préféré chez la femme ménopausée (IBIS-II DCIS)',
          'L\'hormonothérapie réduit le risque de récidive locale et de cancer controlatéral — rapport bénéfice/risque à discuter avec la patiente',
        ],
      });
    }
    return items;
  }

  // ──────────────────────────────────────────────────────────
  // LCIS (Carcinome Lobulaire In Situ)
  // ──────────────────────────────────────────────────────────
  if (data.histotype === 'lcis') {
    items.push({
      title: 'Prise en charge du CLIS',
      type: 'surgery',
      details: [
        'CLIS classique : pas de traitement chirurgical radical — marqueur de risque bilatéral augmenté (RR ×8–10)',
        'Excision chirurgicale avec marges saines à discuter en RCP (CLIS pléomorphe ou avec nécrose comédone)',
        'Surveillance clinique et mammographique annuelle rapprochée',
        'Chimioprévention à discuter chez les femmes à haut risque : Tamoxifène 5 ans (prémén.) ou Raloxifène / IA (postmén.)',
        'Consultation oncogénétique si antécédents familiaux ou âge < 40 ans',
      ],
    });
    return items;
  }

  if (!isInvasive) return items;

  // ──────────────────────────────────────────────────────────
  // STADE IV — MALADIE MÉTASTATIQUE
  // ──────────────────────────────────────────────────────────
  if (isMetastatic) {
    items.push({
      title: 'Prise en charge métastatique — RCP Obligatoire',
      type: 'supportive',
      details: [
        'Présentation en Réunion de Concertation Pluridisciplinaire (RCP) obligatoire avant toute décision',
        'Objectif principal : contrôle de la maladie, qualité de vie, traitements à visée palliative',
        'Bilan d\'extension complet : TEP-TDM FDG, IRM cérébrale si symptômes',
        'Biopsie de la métastase recommandée pour confirmer le phénotype et rechercher une discordance RE/RP/HER2',
        'Évaluation nutritionnelle, soins de support, annonce du diagnostic',
      ],
    });

    if (subtype === 'luminal_a' || subtype === 'luminal_b_her2_neg') {
      items.push({
        title: 'Hormonothérapie 1ère ligne — Luminal Métastatique',
        type: 'hormone',
        details: [
          isPreMeno
            ? 'Suppression ovarienne (agoniste LH-RH) + Inhibiteur d\'aromatase + Inhibiteur CDK4/6 (Ribociclib — schéma MONALEESA-7)'
            : 'Inhibiteur d\'aromatase (létrozole/anastrozole) + Inhibiteur CDK4/6 (Ribociclib, Palbociclib ou Abemaciclib)',
          'Si progression sous HT ± CDK4/6i : Fulvestrant ± Alpelisib (si mutation PIK3CA) ou Everolimus + Exémestane',
          isBRCA ? 'gBRCA1/2 muté : Olaparib 300 mg × 2/j ou Talazoparib 1 mg/j (OlympiAD / EMBRACA — préféré sur la chimio)' : '',
          'Si progression HT/CDK4/6i : chimiothérapie (capécitabine, éribuline, vinorelbine, taxanes, gemcitabine)',
          'Métastases osseuses : dénosumab 120 mg SC q4w ou zolédronate 4 mg IV q4w (prévention événements osseux)',
        ].filter(Boolean) as string[],
      });
    }

    if (isHER2pos) {
      items.push({
        title: 'Thérapie Anti-HER2 1ère ligne — HER2+ Métastatique',
        type: 'targeted',
        details: [
          '1ère ligne : Pertuzumab + Trastuzumab + Taxane (Docétaxel ou Paclitaxel) — schéma CLEOPATRA (OS médiane > 57 mois)',
          '2ème ligne : Trastuzumab déruxtecan (T-DXd) — DESTINY-Breast03 (PFS médiane 28,8 mois vs T-DM1)',
          '3ème ligne : Trastuzumab emtansine (T-DM1) ou Tucatinib + Trastuzumab + Capécitabine (HER2CLIMB)',
          'Rechute cérébrale : Tucatinib + Trastuzumab + Capécitabine (efficacité intracrânienne démontrée)',
          isLuminal ? 'RH+ : ajouter hormonothérapie (IA ou tamoxifène) après stabilisation de la maladie' : '',
        ].filter(Boolean) as string[],
      });
    }

    if (isTN) {
      items.push({
        title: 'Traitement systémique — Triple Négatif Métastatique',
        type: 'chemo',
        details: [
          'Bilan PD-L1 (CPS) et BRCA germinale obligatoires avant choix thérapeutique',
          'PD-L1 CPS ≥ 10 : Pembrolizumab + chimiothérapie (nab-paclitaxel, paclitaxel ou gemcitabine-carboplatine) — KEYNOTE-522/355',
          isBRCA ? 'gBRCA1/2 muté : Olaparib 300 mg × 2/j ou Talazoparib 1 mg/j — préféré sur la chimio (OlympiAD, EMBRACA)' : 'Si gBRCA muté : Olaparib ou Talazoparib (inhibiteur PARP)',
          'Sacituzumab govitécan (TROP-2) : 2ème ligne ou plus (ASCENT — bénéfice OS significatif)',
          'Chimiothérapie standard : capécitabine, éribuline, vinorelbine, gemcitabine-carboplatine, taxanes',
        ].filter(Boolean) as string[],
      });
    }
    return items;
  }

  // ──────────────────────────────────────────────────────────
  // SÉNORIF 2026 — INDICATIONS DE CHIMIOTHÉRAPIE NÉOADJUVANTE
  // HER2+ (her2_enriched ou luminal_b_her2_pos) : T ≥ T2 OU N ≥ N1
  // Triple Négatif : T ≥ T2 OU N ≥ N1  (T1cN0 à discuter selon contexte)
  // Luminal B HER2- : (T ≥ T2 ET N ≥ N1) OU T ≥ T3
  // Luminal A : pas de CNA standard sauf T4 ou localement avancé inopérable
  // Tous : T3/T4 ou N2/N3 → néoadjuvant systématiquement discuté
  // ──────────────────────────────────────────────────────────
  const preferNeoadjuvant =
    isHighStage ||
    (isHER2pos && (tNum >= 2 || nNum >= 1)) ||
    (isTN && (tNum >= 2 || nNum >= 1)) ||
    (subtype === 'luminal_b_her2_neg' && ((tNum >= 2 && nNum >= 1) || tNum >= 3));

  // ── NÉOADJUVANT ──────────────────────────────────────────
  if (preferNeoadjuvant) {
    if (isHER2pos) {
      items.push({
        title: 'Chimiothérapie Néoadjuvante — HER2+ (SENORIF 2026)',
        type: 'chemo',
        details: [
          'Standard : 3-4 cycles EC100/AC60 q3w → 3-4 cycles Taxanes (Docétaxel 100 ou Paclitaxel 80 heb. × 12)',
          'Anti-HER2 : Trastuzumab ± Pertuzumab démarré dès la phase taxanes (pas de remboursement pertuzumab systématique)',
          'CI aux anthracyclines : 4-6 cycles TC (Docétaxel 75 + Cyclophosphamide 600 q3w) + Trastuzumab, ou 6 cycles Paclitaxel-Carboplatine + Trastuzumab',
          'Évaluation de la réponse par IRM mammaire (ou angiomammographie) à mi-parcours et avant la chirurgie',
          '→ pCR obtenue : compléter Trastuzumab jusqu\'à 18 cycles au total ± Pertuzumab si cN+ initial ou T4d (14 cycles)',
          '→ Résidu tumoral : T-DM1 (trastuzumab emtansine) 3,6 mg/kg q3w × 14 cycles — KATHERINE (réduction récidive invasive 50%)',
        ],
      });
    } else if (isTN) {
      items.push({
        title: 'Chimiothérapie Néoadjuvante — Triple Négatif (SENORIF 2026)',
        type: 'chemo',
        details: [
          'Stades II-III (référence) : KEYNOTE-522 — 4 cycles Paclitaxel 80 heb. + Carboplatine AUC 1,5/sem + Pembrolizumab 200 mg q3w, puis 4 cycles EC90 + Pembrolizumab 200 mg q3w',
          'T1cN0 sans pembrolizumab : 4 cycles AC60/ECdd → Paclitaxel 80 heb. × 12',
          'CI aux anthracyclines : 6 cycles Paclitaxel 80 heb. + Carboplatine AUC 5 q3w (ou AUC 1,5–2 heb.) + Pembrolizumab',
          '→ pCR : continuer Pembrolizumab adjuvant × 9 cycles (200 mg q3w ou 400 mg q6w) — KEYNOTE-522',
          '→ Résidu tumoral — gBRCAm : Olaparib 300 mg × 2/j × 12 mois (OlympiA) ; gBRCAwt : Capécitabine 1250 mg/m² × 2/j J1-14/q3w × 8 cycles (CREATE-X)',
          '→ Résidu tumoral + Pembrolizumab administré : pembrolizumab adjuvant × 9 cycles en parallèle de la capécitabine',
        ],
      });
    } else {
      // Luminal B HER2- neoadjuvant (or high stage luminal A)
      items.push({
        title: 'Chimiothérapie Néoadjuvante — Luminal B HER2- (SENORIF 2026)',
        type: 'chemo',
        details: [
          'Schéma préféré (dose-dense) : 4 cycles AC60/EC90 q14j → Paclitaxel 80 heb. × 12',
          'Alternative : 3-4 cycles EC100 q3w → 3-4 cycles Docétaxel 100 q3w (ou Paclitaxel 175 q2w)',
          'CI aux anthracyclines : TC × 6 (Docétaxel 75 + Cyclophosphamide 600 q3w)',
          '→ Post-néoadjuvant : hormonothérapie adaptée au statut ménopausique ± Inhibiteur CDK4/6 selon AMM',
          '→ gBRCA muté + CPS-EG ≥ 3 ou non-pCR à haut risque : Olaparib 300 mg × 2/j × 12 mois (OlympiA)',
        ],
      });
    }
  }

  // ── CHIRURGIE ─────────────────────────────────────────────
  const surgeryConservative = !isHighStage && tNum <= 2;
  items.push({
    title: 'Chirurgie',
    type: 'surgery',
    details: [
      surgeryConservative
        ? 'Chirurgie conservatrice (tumorectomie) : marges saines (absence de cellules tumorales sur les berges encrées) — standard si techniquement réalisable'
        : 'Mastectomie totale : T3/T4, multifocalité non accessible à la conservation, marges non obtenues après reprise',
      preferNeoadjuvant
        ? 'Chirurgie après réponse au traitement néoadjuvant (délai ≥ 3 sem. après la dernière cure, au plus tard 4 sem.)'
        : 'Chirurgie en première intention — délai < 6 semaines entre décision et 1er traitement complémentaire',
      nNum === 0
        ? 'Geste axillaire : biopsie du ganglion sentinelle (N0 clinique et échographique) — curage non systématique si ≤ 2 GS macro+ (Z0011/AMAROS/SENOMAC)'
        : preferNeoadjuvant
          ? 'Axillaire post-néo : TAD (procédure GS + exérèse du ganglion positif clipé) si cN1 en réponse complète ; curage d\'emblée si cN2/N3 ou réponse incomplète'
          : 'Axillaire : curage axillaire niveaux I-II si N+ prouvé (cytoponction ou histologie) — TAD si ≤ 2 ganglions atteints et clip posé',
      'Reconstruction mammaire immédiate à proposer systématiquement si mastectomie (pas de contre-indication avec chimio/RT adjuvante)',
      ...(isBRCA
        ? ['BRCA1/2 muté : mastectomie bilatérale prophylactique du sein controlatéral à discuter en RCP (risque controlatéral à 10 ans : 20–40%) — pas d\'indication sans mutation']
        : []),
    ],
  });

  // ── RADIOTHÉRAPIE ─────────────────────────────────────────
  // SÉNORIF 2026 / ESTRO / RECORAD 2025 indications
  const boostIndicated = data.patientAge < 50 ||
    (data.patientAge >= 50 && (data.gradeSBR === 3 || isTN));
  const nodalRT = isNodePos || isHighStage;
  const wallRTafterMasto = tNum >= 3 || (tNum === 4) ||
    (!surgeryConservative && (isNodePos || isHighStage));

  items.push({
    title: 'Radiothérapie',
    type: 'radio',
    details: [
      surgeryConservative
        ? 'Irradiation du sein entier : 40,05 Gy / 15 fr (hypofractionnement modéré — standard START-B/HypoG-01) — obligatoire après chirurgie conservatrice'
        : wallRTafterMasto
          ? 'Irradiation de la paroi thoracique après mastectomie : 40,05 Gy / 15 fr — indiquée si pT3-T4, ou ≥ 2 critères parmi [âge < 40 ans, pT2, emboles, grade III/TN], ou pN+ macro, ou berges atteintes (R1)'
          : 'Radiothérapie pariétale après mastectomie : à discuter en RCP selon facteurs de risque (grade, emboles, âge)',
      nodalRT
        ? 'Irradiation des aires ganglionnaires (CMI, niveaux II-IV axillaires) : indiquée si N+ macromét. initial ou résiduel — inclure niveau I si > 50% du curage envahi'
        : (surgeryConservative && (tNum >= 3 || (isYoung && data.gradeSBR === 3)))
          ? 'Irradiation ganglionnaire (CMI + niveaux III-IV) : option si pT3 ou ≥ 2 critères de risque [âge ≤ 40, pT2, emboles, grade III]'
          : 'Aires ganglionnaires : non irradiées si pN0 / pN0mi / pN0i+ sans autre facteur de risque',
      surgeryConservative && boostIndicated
        ? `Boost sur le lit tumoral : systématique si âge < 50 ans (48 Gy SIB en 15 fr — référence RECORAD 2025); option si âge ≥ 50 ans + [grade III / emboles / TN]`
        : surgeryConservative
          ? 'Boost sur le lit tumoral : non systématique si âge ≥ 50 ans sans facteur de risque supplémentaire'
          : '',
      !nodalRT && surgeryConservative && !boostIndicated
        ? 'Ultra-hypofractionnement (option) : 26 Gy / 5 fr / 1 sem. (FAST-FORWARD) ou 28,5 Gy / 5 fr / 5 sem. (UK-FAST) — si sein seul, sans boost ni irradiation ganglionnaire'
        : '',
    ].filter(Boolean) as string[],
  });

  // ── LUMINAL A ─────────────────────────────────────────────
  if (subtype === 'luminal_a') {
    // Hormonal therapy (INCa 2025 recommendations)
    items.push({
      title: 'Hormonothérapie adjuvante — Luminal A (INCa 2025)',
      type: 'hormone',
      details: [
        isPreMeno
          ? (isHighStage || isNodePos || isYoung
            ? 'Suppression ovarienne (agoniste LH-RH : goséréline 3,6 mg SC/28j ou leuproréline) + Inhibiteur d\'aromatase × 5 ans — haut risque clinique (INCa 2025 Grade A)'
            : 'Tamoxifène 20 mg/j × 5 ans (faible risque clinique) — option : LH-RH + IA si préférence ou CI tamoxifène')
          : 'Inhibiteur d\'aromatase (anastrozole 1 mg/j ou létrozole 2,5 mg/j ou exémestane 25 mg/j) × 5 ans minimum (INCa 2025 Grade A)',
        (isPostMeno || !isPreMeno) && (nNum >= 2 || (data.gradeSBR === 3 && isNodePos))
          ? 'Extension à 7-10 ans recommandée si stade II-III (INCa 2025 Grade A) — guider par score CTS5 (https://cts5-calculator.com/)'
          : isPreMeno && (isHighStage || isNodePos)
            ? 'Extension à 7-10 ans à discuter si stade II-III après 5 ans d\'hormonothérapie initiale (avis d\'experts INCa 2025)'
            : 'Durée standard : 5 ans — tolérance à surveiller (bouffées, arthralgies, ostéoporose)',
        isPostMeno && isNodePos
          ? 'Bisphosphonate adjuvant : zolédronate 4 mg IV q6m × 3 ans (prémén. sous OFS incluses) — réduction métastases osseuses et récidive (EBCTCG 2015)'
          : '',
      ].filter(Boolean) as string[],
    });

    // Chemo for Luminal A — only if clear high-risk factors present
    // T2N0 Grade II alone is NOT an indication without genomic testing (ESMO / NCCN 2024)
    const lumaT2N0GradeII = tNum === 2 && nNum === 0 && data.gradeSBR === 2 && !isYoung && !isHighStage;
    if (lumaT2N0GradeII) {
      items.push({
        title: 'Test génomique recommandé — Luminal A T2N0 Grade II',
        type: 'chemo',
        details: [
          'T2N0 Grade II Luminal A : chimiothérapie NON recommandée d\'emblée (ESMO / NCCN 2024)',
          'Oncotype DX (RS) : RS < 26 → pas de chimiothérapie (TAILORX — niveau IA)',
          'MammaPrint : risque génomique faible → abstention chimiothérapie (MINDACT)',
          'Si test génomique non disponible : décision en RCP multidisciplinaire selon Ki67 précis, grade et préférences patiente',
          'Ne pas initier la chimiothérapie sans avis oncologique spécialisé pour ce profil',
        ],
      });
    }
    const lumaChemoIndicated = !isTNM_LowRisk && !lumaT2N0GradeII && (
      isHighStage || isNodePos || isYoung || data.gradeSBR === 3
    );
    if (lumaChemoIndicated) {
      items.push({
        title: 'Chimiothérapie adjuvante — Luminal A (si facteurs de risque)',
        type: 'chemo',
        details: [
          isYoung
            ? 'Patiente < 40 ans : chimiothérapie recommandée même stade précoce — discuter systématiquement en RCP'
            : isNodePos
              ? 'N+ : chimiothérapie recommandée — 3-4 EC100/AC60 → 3-4 Docétaxel q3w ou dose-dense si N2+ (SENORIF)'
              : 'Grade III ou T3+ : chimiothérapie recommandée après validation en RCP',
          isNodePos
            ? (nNum >= 2
              ? 'Dose-dense : 4 AC60/EC90 q14j → 12 Paclitaxel 80 heb. (N2-N3)'
              : '3-4 EC100 q3w → 3-4 Docétaxel q3w (schéma séquentiel standard)')
            : '4 cycles TC (Docétaxel 75 + Cyclophosphamide 600 q3w) — option si pas d\'anthracyclines',
          'Tests génomiques (Oncotype DX RS, Mammaprint, EndoPredict, Prosigna) : validés N0-N1 pré-mén. pour guider la décision de chimiothérapie (HAS 2023)',
          isPreMeno && isNodePos
            ? 'Non-ménopausée N1 : pas de désescalade par signature génomique (RxPONDER/MINDACT) — chimiothérapie recommandée'
            : '',
        ].filter(Boolean) as string[],
      });
    }

    // Abemaciclib for Luminal A if high risk (same criteria as monarchE apply to all luminal HER2-)
    if (!isHER2pos && (nNum >= 2 || (isNodePos && data.gradeSBR === 3))) {
      items.push({
        title: 'Inhibiteur CDK4/6 adjuvant — Abemaciclib (monarchE)',
        type: 'targeted',
        details: [
          'Indication (AMM) : RH+/HER2- N+ haut risque — ≥ 4 ganglions envahis (pN2+) OU 1-3 N+ + [grade III ou pT3+] (SENORIF 2026)',
          'Abemaciclib (Verzenio) 150 mg × 2/j en continu × 2 ans — démarrer après la radiothérapie',
          'En association obligatoire avec l\'hormonothérapie (tamoxifène, IA ou LH-RH + IA)',
          'Réduction risque récidive invasive à distance de 34% à 5 ans (monarchE — IDFS HR 0,66)',
          'NB : Palbociclib n\'a aucune indication en situation adjuvante (Grade A)',
        ],
      });
    }
  }

  // ── LUMINAL B HER2- ───────────────────────────────────────
  if (subtype === 'luminal_b_her2_neg') {
    items.push({
      title: 'Chimiothérapie adjuvante — Luminal B HER2- (SENORIF 2026)',
      type: 'chemo',
      details: [
        !preferNeoadjuvant
          ? (isNodePos
            ? 'N+ standard : dose-dense 4 AC60/EC90 q14j → 12 Paclitaxel 80 heb. (référence SENORIF)'
            : '3-4 EC100 q3w → 3-4 Docétaxel 100 q3w OU 3-4 EC100 q3w → 9-12 Paclitaxel 80 heb. (schéma de référence N0)')
          : 'Chimiothérapie néoadjuvante déjà planifiée — pas de chimiothérapie adjuvante supplémentaire standard',
        isElderly
          ? 'Femme ≥ 70 ans : hormonothérapie seule reste la référence (RE+) ; si haut risque et bon état général (G8 ≥ 14) : 4 TC q3w ou 4 AC q3w après avis oncogériatrique'
          : 'CI aux anthracyclines (comorbidités, fragilité) : 4-6 TC (Docétaxel 75 + Cyclophosphamide 600 q3w)',
        'Tests génomiques HAS 2023 (Oncotype DX, Mammaprint, EndoPredict, Prosigna) : N0 ou N1 (1-3 ganglions) — guidage décision chimiothérapie en cas d\'incertitude',
        isPreMeno && isNodePos
          ? 'Femme préménopausée N+ : chimiothérapie recommandée indépendamment du score génomique (RxPONDER — bénéfice absolu significatif)'
          : '',
      ].filter(Boolean) as string[],
    });

    items.push({
      title: 'Hormonothérapie adjuvante — Luminal B HER2- (INCa 2025)',
      type: 'hormone',
      details: [
        isPreMeno
          ? (isHighStage || isNodePos || isYoung
            ? 'Suppression ovarienne (agoniste LH-RH) + Inhibiteur d\'aromatase × 5 ans — haut risque clinique / indication chimiothérapie (INCa 2025 Grade A)'
            : 'Tamoxifène 20 mg/j × 5 ans (faible risque) ou LH-RH + IA si préférence de la patiente')
          : 'Inhibiteur d\'aromatase × 5 ans minimum — extension à 7-10 ans si stade II-III (INCa 2025 Grade A) ; guider par score CTS5',
        isPostMeno && isNodePos
          ? 'Bisphosphonate adjuvant : zolédronate 4 mg IV q6m × 3 ans — femme ménopausée N+ (prémén. sous OFS incluses) (EBCTCG 2015)'
          : '',
      ].filter(Boolean) as string[],
    });

    // Abemaciclib / Ribociclib adjuvant
    if (nNum >= 2 || (isNodePos && (data.gradeSBR === 3 || tNum >= 3))) {
      items.push({
        title: 'Inhibiteur CDK4/6 adjuvant — Abemaciclib / Ribociclib',
        type: 'targeted',
        details: [
          'Abemaciclib (Verzenio) 150 mg × 2/j × 2 ans — AMM : ≥ pN2 (≥ 4 ganglions) OU pN1 + [grade III ou pT3+] — monarchE (iDFS HR 0,66)',
          'Ribociclib (Kisqali) 400 mg/j 3S/4 × 3 ans — AMM étendue NATALEE : ≥ pN1, ou ≥ pT3, ou pT2N0 + [grade 3 / Ki67 > 20% / Oncotype ≥ 26] — (sous réserve remboursement)',
          'Démarrer après la fin de la radiothérapie — en association avec l\'hormonothérapie',
          'NB : Palbociclib n\'a aucune indication en situation adjuvante (Grade A — PALLAS/PENELOPE-B)',
        ],
      });
    }

    // Olaparib if gBRCA+
    if (isBRCA) {
      items.push({
        title: 'Inhibiteur PARP adjuvant — gBRCA1/2 Muté (OlympiA)',
        type: 'targeted',
        details: [
          'Indication : mutation germinale BRCA1/2 confirmée, HER2-, haut risque de récidive',
          'Après chimio néoadjuvante : non-pCR + CPS-EG ≥ 3 (calculateur MD Anderson)',
          'Après chimio adjuvante : ≥ 4 ganglions envahis (pN2+)',
          'Olaparib 300 mg × 2/j × 12 mois — démarrer après la radiothérapie',
          'Si indication CDK4/6i (abemaciclib) concomitante : l\'olaparib est à privilégier (bénéfice en OS démontré dans OlympiA ; pas de données OS pour CDK4/6i adjuvant à ce jour)',
          'Réduction du risque de récidive invasive de 42% (HR 0,58) — OlympiA (NEJM 2021)',
        ],
      });
    }
  }

  // ── HER2+ (luminal_b_her2_pos ET her2_enriched) ───────────
  if (isHER2pos) {
    if (!preferNeoadjuvant) {
      items.push({
        title: 'Chimiothérapie + Anti-HER2 adjuvant — HER2+ (SENORIF 2026)',
        type: 'chemo',
        details: [
          isTNM_LowRisk
            ? 'pT1pN0 : 12 Paclitaxel 80 mg/m² heb. + Trastuzumab × 1 an — schéma Tolaney (APT trial — iDFS 93,3% à 7 ans)'
            : 'Standard : 4 EC90-100/AC60 q3w → 4 cycles Taxanes (Docétaxel 100 ou Paclitaxel 80 heb. × 12) + Trastuzumab (18 injections au total)',
          isNodePos
            ? 'N+ : 4 EC → 4 Taxanes + Trastuzumab + Pertuzumab (si remboursement possible — APHINITY, bénéfice en iDFS si N+)'
            : '',
          isElderly
            ? 'Femme ≥ 70 ans (G8 < 14) : 4 TC q3w + Trastuzumab ou 12 Paclitaxel heb. + Trastuzumab — schéma séquentiel après avis oncogériatrique'
            : 'CI aux anthracyclines : 4-6 Docétaxel 75 + Cyclophosphamide 600 + Trastuzumab OU 6 Docétaxel 75 + Carboplatine AUC5 + Trastuzumab',
        ].filter(Boolean) as string[],
      });
    }

    items.push({
      title: 'Thérapie Ciblée Anti-HER2',
      type: 'targeted',
      details: [
        preferNeoadjuvant
          ? 'Néoadjuvant : Trastuzumab ± Pertuzumab démarré pendant la phase taxanes (Pertuzumab si N+ / stade avancé)'
          : `Trastuzumab × 18 injections au total (en concomitant des taxanes puis en mono) — durée 1 an`,
        preferNeoadjuvant
          ? 'Résidu tumoral → T-DM1 (trastuzumab emtansine) 3,6 mg/kg q3w × 14 cycles — KATHERINE (NEJM 2019 — réduction récidive invasive 50%)'
          : (isNodePos
            ? 'N+ : Pertuzumab en adjuvant si remboursement possible (APHINITY — bénéfice iDFS absolu 1,6% à 6 ans chez N+)'
            : 'Trastuzumab seul si pT1pN0 (pertuzumab non recommandé en adjuvant pour N0)'),
        'Échocardiographie (FEVG) : avant traitement, puis tous les 3 mois pendant Trastuzumab/T-DM1 — arrêt si baisse FEVG > 10% ou FEVG < 50%',
      ],
    });

    // Hormonal therapy for luminal_b_her2_pos
    if (subtype === 'luminal_b_her2_pos') {
      items.push({
        title: 'Hormonothérapie adjuvante — Luminal B HER2+ (INCa 2025)',
        type: 'hormone',
        details: [
          isPreMeno
            ? (isHighStage || isNodePos || isYoung
              ? 'Suppression ovarienne (agoniste LH-RH) + Inhibiteur d\'aromatase × 5 ans — haut risque (INCa 2025 Grade A). Note : le statut hormonal n\'influence pas le choix anti-HER2'
              : 'Tamoxifène 20 mg/j × 5 ans ± LH-RH si préférence — faible risque clinique')
            : 'Inhibiteur d\'aromatase × 5 ans minimum (INCa 2025 Grade A)',
          'Démarrer l\'hormonothérapie en concomitant avec les anticorps anti-HER2 ou le T-DM1 (pas de délai à respecter)',
          nNum >= 2 || (data.gradeSBR === 3 && isNodePos)
            ? 'Extension à 7-10 ans recommandée si stade II-III (INCa 2025 Grade A)'
            : 'Extension à 7-10 ans à discuter si N+ ou haut risque de rechute tardive',
          isPostMeno && isNodePos
            ? 'Bisphosphonate adjuvant : zolédronate 4 mg IV q6m × 3 ans (femme ménopausée N+) — EBCTCG 2015'
            : '',
        ].filter(Boolean) as string[],
      });
    }
  }

  // ── TRIPLE NÉGATIF ────────────────────────────────────────
  if (isTN) {
    if (!preferNeoadjuvant) {
      items.push({
        title: 'Chimiothérapie adjuvante — Triple Négatif (SENORIF 2026)',
        type: 'chemo',
        details: [
          isTNM_LowRisk
            ? 'pT1pN0 : EC standard q3w × 3-4 cycles → 3-4 cycles Taxanes q3w (ou 9-12 Paclitaxel 80 heb.)'
            : 'Dose-dense (référence N+ ou T2+) : 4 AC60/EC90 q14j → 12 Paclitaxel 80 heb. sans pause',
          isElderly
            ? 'Femme ≥ 70 ans : 4 cycles TC q3w (Docétaxel 75 + Cyclophosphamide 600) — schéma adapté après score G8 et avis oncogériatrique'
            : 'CI aux anthracyclines : 4-6 cycles TC q3w',
          isBRCA && !isTNM_LowRisk
            ? 'gBRCA1/2 muté : Olaparib 300 mg × 2/j × 12 mois après chimio adjuvante — indication si pT2 ou ≥ pN1 (OlympiA)'
            : !isBRCA
              ? 'Consultation oncogénétique systématique pour statut BRCA — Olaparib adjuvant si gBRCA+ et haut risque'
              : '',
        ].filter(Boolean) as string[],
      });
    }

    // Targeted therapy / immunotherapy summary
    items.push({
      title: isBRCA ? 'Thérapies Ciblées — Triple Négatif gBRCA1/2 Muté' : 'Thérapies Ciblées — Triple Négatif',
      type: 'targeted',
      details: [
        isBRCA
          ? 'Olaparib (OlympiA) : 300 mg × 2/j × 12 mois en adjuvant — gBRCA1/2 muté TN après chimio. Indication : non-pCR après néoadj. OU pT2 ou ≥ pN1 après chimio adjuvante. HR récidive 0,57 (NEJM 2021)'
          : 'Si gBRCA1/2 muté (résultat oncogénétique) : Olaparib 300 mg × 2/j × 12 mois — OlympiA (iDFS HR 0,57)',
        preferNeoadjuvant
          ? 'Pembrolizumab adjuvant (si administré en néoadjuvant) : 200 mg q3w × 9 cycles OU 400 mg q6w × 5 cycles — KEYNOTE-522 (indépendamment pCR/résidu)'
          : 'Si PD-L1 CPS ≥ 10 : Pembrolizumab envisageable en contexte néoadjuvant (KEYNOTE-522) — discuter si stade II-III',
        isBRCA
          ? 'Discuter salpingo-ovariectomie bilatérale prophylactique selon l\'âge (BRCA1 : 35-40 ans, BRCA2 : 40-45 ans) après accomplissement du projet parental'
          : 'Consultation oncogénétique systématique (TN < 60 ans) — résultat BRCA conditionne l\'éligibilité à l\'olaparib adjuvant',
      ],
    });
  }

  return items;
}

export function computeFollowUp(data: AssessmentData): FollowUpPeriod[] {
  const subtype = getMolecularSubtype(data);
  const isMetastatic = data.mStage === 'M1';
  const isHighStage = data.tStage === 'T3' || data.tStage === 'T4' || data.nStage === 'N2' || data.nStage === 'N3';
  const hasHER2 = subtype === 'her2_enriched' || subtype === 'luminal_b_her2_pos';
  const hasHormone = subtype === 'luminal_a' || subtype === 'luminal_b_her2_neg' || subtype === 'luminal_b_her2_pos';
  const isTN = subtype === 'triple_negative';
  const onAromataseInhibitor = hasHormone && data.menoStatus === 'postmenopausal';
  const onTamoxifen = hasHormone && data.menoStatus === 'premenopausal';

  if (isMetastatic) {
    return [{
      phase: 'treatment',
      period: 'Suivi Métastatique',
      interval: 'Tous les 1–3 mois selon réponse',
      doctorTasks: [
        'Évaluation de la réponse (imagerie tous les 2–3 cycles)',
        'Bilan biologique mensuel : NFS, bilan hépatique et rénal',
        'Surveillance des toxicités spécifiques au traitement en cours',
        'Gestion des soins de support : douleur, fatigue, qualité de vie',
        'Réévaluation en RCP si progression ou changement de ligne',
      ],
      patientAlerts: [
        'Toute douleur nouvelle ou aggravée — consulter sans délai',
        'Difficultés respiratoires ou douleur thoracique',
        'Fracture ou douleur osseuse intense',
        'Troubles neurologiques : confusion, céphalées, troubles visuels',
        'Perte de poids rapide non expliquée',
      ],
    }];
  }

  const periods: FollowUpPeriod[] = [];

  const treatmentDoctor: string[] = [
    'Examen clinique avant chaque cycle de chimiothérapie',
    'NFS avant chaque cure (seuil de neutrophiles)',
    'Bilan hépatique et rénal mensuel',
    'Surveillance des toxicités : nausées, mucites, neuropathie périphérique',
  ];
  if (hasHER2) {
    treatmentDoctor.push('Échocardiographie (FEVG) à J0, M3, M6, M9 et M12 pendant trastuzumab');
  }
  treatmentDoctor.push('Consultation fertilité si patiente jeune préménopausée avant chimiothérapie gonadotoxique');

  periods.push({
    phase: 'treatment',
    period: 'Pendant le traitement',
    interval: 'À chaque cycle / mensuel',
    doctorTasks: treatmentDoctor,
    patientAlerts: [
      'Fièvre > 38,5 °C → consulter en urgence (risque de neutropénie fébrile)',
      'Douleur thoracique ou essoufflement inexpliqué',
      'Saignements ou ecchymoses importants et inhabituels',
      'Fourmillements ou engourdissements des mains et pieds (neuropathie)',
      'Diarrhée sévère ou vomissements persistants incontrôlables',
    ],
  });

  const earlyDoctor: string[] = [
    'Examen clinique tous les 3 mois',
    'Évaluation des séquelles post-thérapeutiques : lymphœdème, fibrose, fatigue',
    'Mammographie de référence à 6 mois post-radiothérapie',
    'Vérification de l\'observance et tolérance de l\'hormonothérapie',
  ];
  if (hasHER2) earlyDoctor.push('FEVG de contrôle à M12 (fin du trastuzumab)');
  if (isTN) earlyDoctor.push('Surveillance rapprochée (risque de récidive plus élevé dans les 2 premières années)');
  if (data.brcaStatus === 'positive') earlyDoctor.push('Surveillance gynécologique : CA-125 + échographie pelvienne tous les 6 mois (mutation BRCA — risque cancer de l\'ovaire)');

  periods.push({
    phase: 'early',
    period: 'Post-traitement — Mois 1 à 6',
    interval: 'Tous les 3 mois',
    doctorTasks: earlyDoctor,
    patientAlerts: [
      'Toute nouvelle masse au sein ou dans l\'aisselle — signaler immédiatement',
      'Douleurs osseuses persistantes (rachis, hanches, sternum)',
      'Toux persistante > 2 semaines ou difficultés respiratoires',
      'Signes neurologiques : céphalées, troubles visuels, confusion',
      'Gonflement du bras (lymphœdème) → orienter vers kinésithérapie',
    ],
  });

  const midDoctor: string[] = [
    'Examen clinique tous les 3–6 mois',
    'Mammographie annuelle bilatérale',
    'Suivi de l\'hormonothérapie : observance et tolérance',
  ];
  if (onAromataseInhibitor) {
    midDoctor.push('Densitométrie osseuse (DEXA) — baseline puis tous les 2 ans');
    midDoctor.push('Supplémentation calcium + vitamine D si sous inhibiteur d\'aromatase');
    midDoctor.push('Bilan lipidique annuel (risque cardiovasculaire des inhibiteurs d\'aromatase)');
  }
  if (hasHER2) midDoctor.push('Surveillance cardiaque annuelle après fin du trastuzumab');
  if (data.brcaStatus === 'positive') midDoctor.push('IRM mammaire bilatérale annuelle (sein controlatéral) en complément de la mammographie standard');

  periods.push({
    phase: 'mid',
    period: 'An 1–2',
    interval: 'Tous les 3–6 mois',
    doctorTasks: midDoctor,
    patientAlerts: [
      'Surveillance locale : érythème, induration ou peau d\'orange sur le sein traité',
      onAromataseInhibitor
        ? 'Douleurs articulaires (arthralgie des inhibiteurs d\'aromatase) → adapter le traitement'
        : 'Bouffées de chaleur ou saignements vaginaux sous tamoxifène → consulter',
      'Fatigue persistante, perte d\'appétit inexpliquée',
      'Tout symptôme osseux, pulmonaire ou hépatique évocateur de récidive',
    ],
  });

  const lateDoctor: string[] = [
    'Examen clinique tous les 6 mois',
    'Mammographie annuelle',
    onAromataseInhibitor
      ? 'DEXA tous les 2 ans — ajuster si ostéoporose confirmée (bisphosphonates)'
      : 'Suivi de l\'observance du tamoxifène et effets indésirables',
    'Discuter l\'extension de l\'hormonothérapie à 10 ans si N+ ou haut risque',
  ];
  if (isHighStage) lateDoctor.push('Scanner TAP si symptômes évocateurs de récidive systémique');
  else lateDoctor.push('Pas d\'imagerie systémique systématique en l\'absence de symptôme');

  periods.push({
    phase: 'late',
    period: 'An 3–5',
    interval: 'Tous les 6 mois',
    doctorTasks: lateDoctor,
    patientAlerts: [
      'Ne pas interrompre l\'hormonothérapie sans avis médical — risque de rechute',
      'Exercice physique régulier (≥ 150 min/sem modéré) : réduit le risque de récidive',
      'Contrôle du poids — l\'obésité augmente le risque de récidive et de métastases',
      'Bilan gynécologique annuel si sous tamoxifène (risque d\'hyperplasie endométriale)',
    ],
  });

  const longtermDoctor: string[] = [
    'Examen clinique annuel',
    'Mammographie annuelle à vie',
    onTamoxifen
      ? 'Suivi gynécologique annuel (tamoxifène : risque d\'hyperplasie endométriale)'
      : 'Bilan gynécologique standard annuel',
    'Surveillance des effets tardifs selon traitements reçus (cardiaque, osseux)',
  ];
  if (isTN || data.familyHistory || data.patientAge < 40) {
    longtermDoctor.push('Consultation oncogénétique si BRCA non encore évalué');
  }
  if (data.brcaStatus === 'positive') {
    longtermDoctor.push('Discuter salpingo-ovariectomie bilatérale prophylactique (BRCA1 : 35–40 ans, BRCA2 : 40–45 ans, après projet parental)');
    longtermDoctor.push('Surveillance gynécologique semestrielle : CA-125 + échographie pelvienne si RRSO non encore réalisée');
  }

  periods.push({
    phase: 'longterm',
    period: 'Au-delà de 5 ans',
    interval: 'Annuel',
    doctorTasks: longtermDoctor,
    patientAlerts: [
      onTamoxifen
        ? 'Signaler tout saignement vaginal — peut indiquer une hyperplasie endométriale'
        : 'Signaler toute anomalie mammaire, axillaire ou osseuse',
      'Le risque de récidive tardive persiste pour les tumeurs luminales : ne pas négliger les symptômes',
      'Maintenir un mode de vie sain : activité physique, alimentation équilibrée, sevrage tabagique',
      'Informer tout nouveau médecin consultant de l\'historique de cancer du sein',
    ],
  });

  return periods;
}

export function computeClinicalResult(data: AssessmentData): ClinicalResult {
  const biRadsInfo = getBiRadsManagement(data.birads);
  const isConfirmedCancer = ['4A', '4B', '4C', '5', '6'].includes(data.birads) && data.histotype !== null;
  const subtype = isConfirmedCancer ? getMolecularSubtype(data) : null;
  const stage = isConfirmedCancer ? getStage(data.tStage, data.nStage, data.mStage) : undefined;
  const additionalExams = isConfirmedCancer ? computeAdditionalExams(data) : [];
  const treatmentPlan = isConfirmedCancer ? computeTreatmentPlan(data) : [];
  const followUpSchedule = isConfirmedCancer ? computeFollowUp(data) : undefined;
  const needsRCP = isConfirmedCancer && (
    data.mStage === 'M1' ||
    data.tStage === 'T3' ||
    data.tStage === 'T4' ||
    data.nStage === 'N2' ||
    data.nStage === 'N3' ||
    subtype === 'triple_negative' ||
    subtype === 'her2_enriched'
  );

  const youngPatientRisk = isConfirmedCancer && data.patientAge > 0 && data.patientAge < 40;
  const brcaPositive = isConfirmedCancer && data.brcaStatus === 'positive';

  const notes: string[] = [];
  if (!isConfirmedCancer && biRadsInfo.biopsyRequired) {
    notes.push('Compléter le bilan anatomopathologique avant de finaliser la prise en charge.');
  }
  if (youngPatientRisk) {
    notes.push('Patiente < 40 ans — profil haut risque : consultation oncogénétique (BRCA1/2) et préservation de la fertilité obligatoires avant tout traitement gonadotoxique.');
    if (subtype && ['luminal_a', 'luminal_b_her2_neg', 'luminal_b_her2_pos'].includes(subtype)) {
      notes.push('OFS (suppression ovarienne fonctionnelle) recommandée systématiquement chez la patiente jeune hormonosensible — études SOFT/TEXT 2014-2018.');
    }
    notes.push('IRM mammaire bilatérale annuelle recommandée en complément de la mammographie (densité mammaire élevée, haut risque cumulatif).');
  }
  if (brcaPositive) {
    notes.push('Mutation BRCA1/2 germinale confirmée : risque cumulatif de cancer controlatéral de 20–40% à 10 ans — discuter mastectomie prophylactique bilatérale en RCP avec la patiente.');
    notes.push('Salpingo-ovariectomie bilatérale prophylactique à planifier selon l\'âge (BRCA1 : 35–40 ans, BRCA2 : 40–45 ans) après accomplissement du projet parental.');
    notes.push('Surveillance ovarienne si RRSO différée : CA-125 + IRM/échographie pelvienne semestrielle.');
  }
  if (subtype === 'luminal_b_her2_neg' && data.ki67 === 'intermediate') {
    notes.push('Ki67 intermédiaire (14-20%) : la décision de chimiothérapie peut bénéficier d\'un test génomique (Oncotype DX) si accessible.');
  }
  if (data.histotype === 'cli') {
    notes.push('Carcinome lobulaire invasif : risque bilatéral accru. IRM bilatérale recommandée.');
  }

  return {
    biopsyRequired: biRadsInfo.biopsyRequired,
    imagingManagement: !isConfirmedCancer ? biRadsInfo.management : undefined,
    followUpRecommendation: !isConfirmedCancer ? biRadsInfo.followUp : undefined,
    molecularSubtype: subtype ?? undefined,
    stage,
    additionalExams,
    treatmentPlan,
    followUpSchedule,
    youngPatientRisk,
    brcaPositive,
    multidisciplinaryRequired: !!needsRCP,
    urgencyLevel: biRadsInfo.urgency,
    notes,
    reference: 'Référentiel National Marocain (ANAM/SMSM 2022) · ONCOLOGIK 2024 · SENORIF 2025-2026 · INCa 2025 · ESMO 2024 · St Gallen 2023',
  };
}

export const MOLECULAR_SUBTYPE_LABELS: Record<MolecularSubtype, string> = {
  luminal_a: 'Luminal A',
  luminal_b_her2_neg: 'Luminal B (HER2−)',
  luminal_b_her2_pos: 'Luminal B (HER2+)',
  her2_enriched: 'HER2 enrichi (non luminal)',
  triple_negative: 'Triple Négatif',
};

export const MOLECULAR_SUBTYPE_COLORS: Record<MolecularSubtype, string> = {
  luminal_a: '#22C55E',
  luminal_b_her2_neg: '#F59E0B',
  luminal_b_her2_pos: '#F97316',
  her2_enriched: '#8B5CF6',
  triple_negative: '#EF4444',
};

export const TREATMENT_TYPE_COLORS: Record<TreatmentItem['type'], string> = {
  surgery: '#1A7B6E',
  chemo: '#8B5CF6',
  radio: '#F59E0B',
  hormone: '#EC4899',
  targeted: '#3B82F6',
  immuno: '#06B6D4',
  supportive: '#6B7280',
};

export const TREATMENT_TYPE_LABELS: Record<TreatmentItem['type'], string> = {
  surgery: 'Chirurgie',
  chemo: 'Chimiothérapie',
  radio: 'Radiothérapie',
  hormone: 'Hormonothérapie',
  targeted: 'Thérapie Ciblée',
  immuno: 'Immunothérapie',
  supportive: 'Soins de support',
};

export type PathologicalResponse = 'pcr' | 'residual';
export type RCBClass = 'rcb1' | 'rcb2' | 'rcb3';
export type SurgeryType = 'conservative' | 'mastectomy';
export type YpTStage = 'ypT0' | 'ypT1' | 'ypT2' | 'ypT3' | 'ypT4';
export type YpNStage = 'ypN0' | 'ypN1' | 'ypN2' | 'ypN3';

export interface NeoadjuvantResponseData {
  surgeryType: SurgeryType;
  pathResponse: PathologicalResponse;
  ypT: YpTStage | null;
  ypN: YpNStage | null;
  rcbClass: RCBClass | null;
  pembrolizumabGiven: boolean;
  pertuzumabGiven: boolean;
  brcaStatus: BRCAStatus;
}

export interface NeoadjuvantAdjuvantResult {
  responseLabel: string;
  responseColor: string;
  prognosisNote: string;
  adjuvantPlan: TreatmentItem[];
  radiotherapyGuidance: string;
  monitoring: string[];
  notes: string[];
  reference: string;
}

export function computeNeoadjuvantAdjuvantPlan(
  original: AssessmentData,
  response: NeoadjuvantResponseData
): NeoadjuvantAdjuvantResult {
  const subtype = getMolecularSubtype(original);
  const isPCR = response.pathResponse === 'pcr';
  const isHER2pos = subtype === 'her2_enriched' || subtype === 'luminal_b_her2_pos';
  const isLuminal = subtype === 'luminal_a' || subtype === 'luminal_b_her2_neg' || subtype === 'luminal_b_her2_pos';
  const isTN = subtype === 'triple_negative';
  const isPreMeno = original.menoStatus === 'premenopausal';
  const initiallyNodePos = original.nStage !== 'N0';
  const highInitialStage = original.tStage === 'T3' || original.tStage === 'T4' || original.nStage === 'N2' || original.nStage === 'N3';
  const residualNodePos = response.ypN === 'ypN1' || response.ypN === 'ypN2' || response.ypN === 'ypN3';
  const highRCB = response.rcbClass === 'rcb2' || response.rcbClass === 'rcb3';

  const adjuvantPlan: TreatmentItem[] = [];
  const notes: string[] = [];

  const responseLabel = isPCR ? 'Réponse Complète Pathologique (pCR)' : 'Maladie Résiduelle';
  const responseColor = isPCR ? '#22C55E' : highRCB ? '#EF4444' : '#F59E0B';
  const prognosisNote = isPCR
    ? isTN
      ? 'pCR après néoadjuvant pour cancer triple négatif : pronostic significativement amélioré. EFS à 3 ans > 85% (KEYNOTE-522).'
      : isHER2pos
      ? 'pCR après néoadjuvant HER2+ : excellent pronostic. iDFS à 5 ans > 85%.'
      : 'Réponse complète pathologique obtenue. Surveiller la tolérance hormonothérapie.'
    : isTN
    ? response.rcbClass === 'rcb3'
      ? 'Maladie résiduelle étendue (RCB III) : risque élevé de récidive. Traitement adjuvant intensif recommandé.'
      : 'Maladie résiduelle (RCB II) : capécitabine adjuvante réduit significativement le risque de récidive (CREATE-X).'
    : isHER2pos
    ? 'Maladie résiduelle HER2+ après néoadjuvant : T-DM1 adjuvant réduit le risque de récidive invasive de 50% (KATHERINE).'
    : 'Maladie résiduelle après néoadjuvant : optimiser l\'hormonothérapie adjuvante.';

  if (isHER2pos) {
    if (isPCR) {
      adjuvantPlan.push({
        title: 'Anti-HER2 adjuvant (après pCR)',
        type: 'targeted',
        details: [
          response.pertuzumabGiven
            ? 'Compléter trastuzumab + pertuzumab jusqu\'à 12 mois au total (APHINITY si N+ initial)'
            : 'Compléter trastuzumab jusqu\'à 12 mois au total',
          'Surveillance FEVG par échocardiographie tous les 3 mois',
          initiallyNodePos
            ? 'Si N+ initial et pertuzumab non donné : discuter ajout pertuzumab pour compléter 12 mois (APHINITY)'
            : 'Pas d\'escalade thérapeutique nécessaire après pCR',
        ],
      });
    } else {
      adjuvantPlan.push({
        title: 'T-DM1 (Trastuzumab Emtansine) — KATHERINE',
        type: 'targeted',
        details: [
          'T-DM1 3,6 mg/kg IV J1 = J21 × 14 cycles (environ 14 mois)',
          'Remplace le trastuzumab standard : NE PAS combiner avec trastuzumab seul',
          'Réduction du risque de récidive invasive de 50% vs trastuzumab (KATHERINE trial)',
          'Toxicités à surveiller : thrombopénie, neuropathie périphérique, élévation des transaminases',
          'Surveillance FEVG tous les 3 mois',
        ],
      });
      if (isLuminal) {
        notes.push('Après T-DM1 : discuter neratinib × 12 mois (ExteNET) chez les patientes HR+ HER2+ à haut risque.');
      }
    }
    if (isLuminal) {
      adjuvantPlan.push({
        title: 'Hormonothérapie adjuvante',
        type: 'hormone',
        details: [
          isPCR
            ? (isPreMeno
              ? 'Tamoxifène ± agoniste LH-RH × 5-10 ans (démarrer en parallèle de l\'anti-HER2)'
              : 'Inhibiteur d\'aromatase × 5-10 ans (démarrer en parallèle de l\'anti-HER2)')
            : (isPreMeno
              ? 'Tamoxifène ± OFS (goséréline) × 5-10 ans — démarrer PENDANT ou APRÈS T-DM1'
              : 'Inhibiteur d\'aromatase × 5-10 ans — démarrer PENDANT ou APRÈS T-DM1'),
          'Durée prolongée à 10 ans si N+ initial ou haut risque',
        ],
      });
    }
  }

  if (isTN) {
    if (isPCR) {
      if (response.pembrolizumabGiven) {
        adjuvantPlan.push({
          title: 'Pembrolizumab adjuvant — KEYNOTE-522',
          type: 'immuno',
          details: [
            'Pembrolizumab 200 mg IV q3w × 9 cycles adjuvants (≈ 27 semaines)',
            'Continuer indépendamment de la réponse pathologique (pCR ou résidu)',
            'Arrêt si toxicité immunologique de grade ≥ 3',
            'Surveillance : bilan thyroïdien, glycémie, transaminases tous les 3 cycles',
          ],
        });
      } else {
        adjuvantPlan.push({
          title: 'Surveillance post-pCR (Triple Négatif)',
          type: 'supportive',
          details: [
            'pCR = excellent pronostic pour le cancer triple négatif — pas de chimiothérapie adjuvante supplémentaire',
            'Consultation d\'oncogénétique si non réalisée (BRCA1/2)',
            'Olaparib adjuvant si BRCA1/2 muté (OlympiA) : discuter à ce stade',
            'Suivi rapproché : examen clinique + mammographie annuelle',
          ],
        });
      }
    } else {
      adjuvantPlan.push({
        title: 'Capécitabine adjuvante — CREATE-X',
        type: 'chemo',
        details: [
          'Capécitabine 1250 mg/m² × 2/j, J1-14 / J21 × 8 cycles (6 mois)',
          'Réduction significative du risque de récidive et de décès (CREATE-X, HR 0.61)',
          'Réduction de dose à 1000 mg/m² × 2/j si syndrome main-pied ou toxicité digestive',
          'Bilan pré-traitement : NFS, créatinine, DPD si disponible',
        ],
      });
      if (response.pembrolizumabGiven) {
        adjuvantPlan.push({
          title: 'Pembrolizumab adjuvant (continuation) — KEYNOTE-522',
          type: 'immuno',
          details: [
            'Pembrolizumab 200 mg IV q3w × 9 cycles — continuer indépendamment du résidu',
            'Peut être donné en séquentiel ou en parallèle de la capécitabine',
            'Surveillance immunologique obligatoire (thyroïde, foie, glycémie)',
          ],
        });
      }
      if (response.brcaStatus === 'positive') {
        adjuvantPlan.push({
          title: 'Olaparib adjuvant — OlympiA',
          type: 'targeted',
          details: [
            'Olaparib 300 mg × 2/j × 12 mois — après chimiothérapie adjuvante (dont capécitabine)',
            'Réduction du risque de récidive invasive de 42% chez les patientes BRCA1/2 mutées (OlympiA)',
            'Toxicités : anémie, nausées, fatigue — surveillance NFS tous les mois',
            'Indication : germline BRCA1/2 muté + haut risque de récidive',
          ],
        });
      } else if (response.brcaStatus === 'unknown') {
        notes.push('Résultat BRCA non disponible : obtenir le résultat de la consultation d\'oncogénétique — olaparib indiqué si BRCA1/2 muté.');
      }
    }
  }

  if (isLuminal && !isHER2pos) {
    if (isPCR) {
      adjuvantPlan.push({
        title: 'Hormonothérapie adjuvante standard',
        type: 'hormone',
        details: [
          isPreMeno
            ? 'Tamoxifène 20 mg/j × 5-10 ans ± agoniste LH-RH si haut risque'
            : 'Inhibiteur d\'aromatase (létrozole/anastrozole) × 5 ans',
          initiallyNodePos
            ? 'Discuter abemaciclib (Verzenio) × 2 ans si N+ initial (monarchE) — réduit risque récidive de 30%'
            : 'Surveillance clinique et mammographique annuelle',
        ],
      });
    } else {
      adjuvantPlan.push({
        title: 'Hormonothérapie adjuvante optimisée',
        type: 'hormone',
        details: [
          isPreMeno
            ? 'OFS (goséréline) + Inhibiteur d\'aromatase × 5-10 ans (SOFT/TEXT trials)'
            : 'Inhibiteur d\'aromatase × 5-10 ans — extension à 10 ans recommandée si N+ ou grade III',
          residualNodePos || highInitialStage
            ? 'Abemaciclib (Verzenio) 150 mg × 2/j × 2 ans (monarchE) — fortement recommandé si N+ ou haut risque Ki67'
            : 'Discuter abemaciclib si facteurs de risque supplémentaires (grade III, Ki67 élevé)',
          'Biphosphonates (acide zolédronique 4 mg IV q6m × 5 ans) si postménopausée ou sous OFS — réduction du risque de récidive osseuse',
        ],
      });
      if (residualNodePos || highInitialStage) {
        notes.push('Abemaciclib (monarchE) : indication validée si ≥ 4 ganglions OU 1-3 ganglions + grade III OU Ki67 ≥ 20%. Vérifier éligibilité.');
      }
    }
  }

  const radiotherapyGuidance = response.surgeryType === 'conservative'
    ? 'Radiothérapie du sein entier obligatoire après chirurgie conservatrice : 40 Gy en 15 fractions (ou 50 Gy/25 fr). Boost sur lit tumoral si âge < 50 ans ou grade III. Irradiation ganglionnaire si N+ initial ou résidu ganglionnaire.'
    : residualNodePos || highInitialStage
    ? 'Radiothérapie pariétale obligatoire après mastectomie si N+ au bilan final ou initial T3/T4. Irradiation des aires ganglionnaires (axillaire, sus-claviculaire, mammaire interne).'
    : 'Radiothérapie après mastectomie à discuter en RCP selon les facteurs de risque initiaux et la réponse obtenue. Non systématique si pCR + N0 initial.';

  const monitoring = [
    'Examen clinique tous les 3-6 mois pendant 2 ans, puis annuellement',
    'Mammographie ± échographie annuelle (ipsi et controlatérale si conservatrice)',
    isHER2pos ? 'FEVG : échocardiographie tous les 3 mois pendant anti-HER2, puis à 6 mois et 12 mois après arrêt' : '',
    isTN && response.pembrolizumabGiven ? 'Bilan immunologique (TSH, glycémie, bilan hépatique) avant chaque cycle pembrolizumab' : '',
    isLuminal && !isHER2pos ? 'Densité osseuse (ostéodensitométrie) si inhibiteur d\'aromatase ou OFS — tous les 2 ans' : '',
    'Bilan sanguin : NFS + bilan hépatique avant chaque cycle de chimiothérapie',
  ].filter(Boolean) as string[];

  return {
    responseLabel,
    responseColor,
    prognosisNote,
    adjuvantPlan,
    radiotherapyGuidance,
    monitoring,
    notes,
    reference: 'KATHERINE trial (NEJM 2019) · CREATE-X trial (NEJM 2017) · KEYNOTE-522 (NEJM 2022) · OlympiA trial (NEJM 2021) · monarchE trial (JCO 2022) · APHINITY trial · Référentiel Marocain 2022 · SENORIF 2025-2026',
  };
}
