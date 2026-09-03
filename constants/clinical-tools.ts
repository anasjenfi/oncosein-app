export interface ProtocolDrug {
  name: string;
  dose: number | null;
  doseUnit: 'mg/m²' | 'mg/kg' | 'mg' | 'AUC' | 'mg/m² bid';
  fixedMg?: number;
  route: 'IV' | 'PO' | 'SC' | 'IM';
  timing: string;
  capMg?: number;
  notes?: string;
}

export interface Protocol {
  id: string;
  name: string;
  shortName: string;
  indication: string;
  setting: 'neo' | 'adj' | 'both' | 'met' | 'endocrine';
  cycleInterval: number;
  totalCycles: string;
  drugs: ProtocolDrug[];
  premedication: string[];
  notes: string[];
  color: string;
}

export interface ComputedDrug {
  name: string;
  doseFormula: string;
  computedMg: number | null;
  route: string;
  timing: string;
  notes?: string;
  needsCrCl: boolean;
  isFixed: boolean;
}

export const PROTOCOLS: Protocol[] = [
  {
    id: 'ac',
    name: 'AC — Doxorubicine + Cyclophosphamide',
    shortName: 'AC',
    indication: 'Néoadjuvant / adjuvant — Luminal B, TN',
    setting: 'both',
    cycleInterval: 21,
    totalCycles: '4',
    color: '#8B5CF6',
    drugs: [
      { name: 'Doxorubicine', dose: 60, doseUnit: 'mg/m²', route: 'IV', timing: 'Jour 1', capMg: 120 },
      { name: 'Cyclophosphamide', dose: 600, doseUnit: 'mg/m²', route: 'IV', timing: 'Jour 1' },
    ],
    premedication: ['Ondansétron 8 mg IV avant chimio', 'Dexaméthasone 8 mg IV', 'Hyperhydratation'],
    notes: ['Dose cumulée Doxorubicine max : 450–500 mg/m²', 'LVEF baseline obligatoire', 'Ne pas combiner avec Trastuzumab concomitant'],
  },
  {
    id: 'ec',
    name: 'EC — Épirubicine + Cyclophosphamide',
    shortName: 'EC',
    indication: 'Alternative à AC — néoadjuvant / adjuvant',
    setting: 'both',
    cycleInterval: 21,
    totalCycles: '4',
    color: '#8B5CF6',
    drugs: [
      { name: 'Épirubicine', dose: 100, doseUnit: 'mg/m²', route: 'IV', timing: 'Jour 1', capMg: 200 },
      { name: 'Cyclophosphamide', dose: 600, doseUnit: 'mg/m²', route: 'IV', timing: 'Jour 1' },
    ],
    premedication: ['Ondansétron 8 mg IV', 'Dexaméthasone 8 mg IV', 'Hyperhydratation'],
    notes: ['Dose cumulée Épirubicine max : 900 mg/m²', 'LVEF baseline obligatoire'],
  },
  {
    id: 'tc',
    name: 'TC — Docétaxel + Cyclophosphamide',
    shortName: 'TC',
    indication: 'Adjuvant — alternative aux anthracyclines (N0–N1, T1–T2)',
    setting: 'adj',
    cycleInterval: 21,
    totalCycles: '4–6',
    color: '#1A7B6E',
    drugs: [
      { name: 'Docétaxel', dose: 75, doseUnit: 'mg/m²', route: 'IV', timing: 'Jour 1', capMg: 200 },
      { name: 'Cyclophosphamide', dose: 600, doseUnit: 'mg/m²', route: 'IV', timing: 'Jour 1' },
    ],
    premedication: ['Dexaméthasone 8 mg PO ×2/j — J-1, J0, J+1', 'Hyperhydratation cyclophosphamide'],
    notes: ['Réduction de risque identique à AC×4 (EBCTCG)', 'Moins de cardiotoxicité que les anthracyclines'],
  },
  {
    id: 'docetaxel',
    name: 'Docétaxel (monothérapie)',
    shortName: 'Docétaxel',
    indication: 'Phase 2 adjuvante après AC ou EC',
    setting: 'adj',
    cycleInterval: 21,
    totalCycles: '4',
    color: '#3B82F6',
    drugs: [
      { name: 'Docétaxel', dose: 100, doseUnit: 'mg/m²', route: 'IV', timing: 'Jour 1', capMg: 200 },
    ],
    premedication: ['Dexaméthasone 8 mg PO ×2/j — J-1, J0, J+1'],
    notes: ['Phase 2 du protocole AC→T ou FEC→D'],
  },
  {
    id: 'paclitaxel_qw',
    name: 'Paclitaxel hebdomadaire',
    shortName: 'Paclitaxel qw',
    indication: 'Phase 2 après AC — ou HER2+ avec Trastuzumab',
    setting: 'both',
    cycleInterval: 7,
    totalCycles: '12',
    color: '#3B82F6',
    drugs: [
      { name: 'Paclitaxel', dose: 80, doseUnit: 'mg/m²', route: 'IV', timing: 'Jour 1 (hebdomadaire)', capMg: 200 },
    ],
    premedication: ['Dexaméthasone 20 mg IV', 'Diphénhydramine 50 mg IV', 'Ranitidine 50 mg IV'],
    notes: ['Moins de neuropathie que Paclitaxel q3w', 'Surveiller réaction hypersensibilité 30–60 min post-injection'],
  },
  {
    id: 'tch',
    name: 'TCH — Docétaxel + Carboplatine + Trastuzumab',
    shortName: 'TCH',
    indication: 'HER2+ néoadjuvant / adjuvant (stade I–II)',
    setting: 'both',
    cycleInterval: 21,
    totalCycles: '6',
    color: '#F97316',
    drugs: [
      { name: 'Docétaxel', dose: 75, doseUnit: 'mg/m²', route: 'IV', timing: 'Jour 1', capMg: 200 },
      { name: 'Carboplatine', dose: 6, doseUnit: 'AUC', route: 'IV', timing: 'Jour 1', notes: 'Calvert: Dose (mg) = AUC × (CrCl + 25)' },
      { name: 'Trastuzumab', dose: null, doseUnit: 'mg/kg', route: 'IV', timing: 'Jour 1', notes: 'Charge: 8 mg/kg J1 cycle 1 → Maint.: 6 mg/kg' },
    ],
    premedication: ['Dexaméthasone 8 mg PO ×2/j — J-1, J0, J+1', 'Paracétamol 1g + Diphénhydramine avant Trastuzumab (1ère dose)'],
    notes: [
      'Trastuzumab : charge 8 mg/kg, puis 6 mg/kg q21j',
      'Carboplatine : Calvert avec CrCl Cockcroft-Gault (entrer CrCl ci-dessus)',
      'LVEF avant chaque cycle',
      'Suite adjuvante : Trastuzumab seul pour compléter 12 mois',
    ],
  },
  {
    id: 'tchp',
    name: 'TCHP — Docétaxel + Carboplatine + Trastuzumab + Pertuzumab',
    shortName: 'TCHP',
    indication: 'HER2+ stade II–III néoadjuvant (standard de soins)',
    setting: 'neo',
    cycleInterval: 21,
    totalCycles: '6',
    color: '#EC4899',
    drugs: [
      { name: 'Docétaxel', dose: 75, doseUnit: 'mg/m²', route: 'IV', timing: 'Jour 1', capMg: 200 },
      { name: 'Carboplatine', dose: 6, doseUnit: 'AUC', route: 'IV', timing: 'Jour 1', notes: 'Calvert: Dose (mg) = AUC × (CrCl + 25)' },
      { name: 'Trastuzumab', dose: null, doseUnit: 'mg/kg', route: 'IV', timing: 'Jour 1', notes: 'Charge: 8 mg/kg → Maint.: 6 mg/kg' },
      { name: 'Pertuzumab', dose: null, fixedMg: 840, doseUnit: 'mg', route: 'IV', timing: 'Jour 1', notes: 'Charge: 840 mg → Maint.: 420 mg (dose fixe, indépendant du poids)' },
    ],
    premedication: ['Dexaméthasone 8 mg PO ×2/j — J-1, J0, J+1'],
    notes: [
      'Standard néoadjuvant HER2+ localement avancé (NEOSPHERE, TRYPHAENA)',
      'Pertuzumab : dose fixe – pas de calcul BSA',
      'Trastuzumab : charge 8 mg/kg, puis 6 mg/kg',
      'LVEF surveillance à chaque cycle',
    ],
  },
  {
    id: 'fec_d',
    name: 'FEC × 3 → Docétaxel × 3',
    shortName: 'FEC-D',
    indication: 'Néoadjuvant / adjuvant — ganglions positifs',
    setting: 'both',
    cycleInterval: 21,
    totalCycles: '6 (3+3)',
    color: '#8B5CF6',
    drugs: [
      { name: '5-Fluoro-uracile (FEC – cycles 1–3)', dose: 500, doseUnit: 'mg/m²', route: 'IV', timing: 'Jour 1' },
      { name: 'Épirubicine (FEC – cycles 1–3)', dose: 100, doseUnit: 'mg/m²', route: 'IV', timing: 'Jour 1' },
      { name: 'Cyclophosphamide (FEC – cycles 1–3)', dose: 500, doseUnit: 'mg/m²', route: 'IV', timing: 'Jour 1' },
      { name: 'Docétaxel (cycles 4–6)', dose: 100, doseUnit: 'mg/m²', route: 'IV', timing: 'Jour 1', capMg: 200 },
    ],
    premedication: ['FEC : Ondansétron + Dexaméthasone', 'Docétaxel : Dexaméthasone 8 mg ×2/j J-1 à J+1'],
    notes: ['Calculer les doses séparément pour chaque phase', 'Switch vers Docétaxel au cycle 4'],
  },
  {
    id: 'capecitabine',
    name: 'Capécitabine (Xeloda)',
    shortName: 'Capécitabine',
    indication: 'Adjuvant résidu TN (CREATE-X) — ou métastatique',
    setting: 'both',
    cycleInterval: 21,
    totalCycles: '8',
    color: '#F59E0B',
    drugs: [
      { name: 'Capécitabine', dose: 1250, doseUnit: 'mg/m² bid', route: 'PO', timing: 'bid × 14 jours (J1–J14), repos J15–J21', capMg: 3000, notes: 'Dose par prise ; dose/j totale = 2× cette valeur' },
    ],
    premedication: [],
    notes: ['Prendre avec les repas', 'Réduire de 25 % si HFS grade ≥ 2', 'Créatinine avant chaque cycle', 'Cap par prise : 1500 mg max'],
  },
  {
    id: 'tdm1',
    name: 'T-DM1 — Trastuzumab emtansine (Kadcyla)',
    shortName: 'T-DM1',
    indication: 'Adjuvant HER2+ résidu post-néoadjuvant (KATHERINE)',
    setting: 'adj',
    cycleInterval: 21,
    totalCycles: '14',
    color: '#EC4899',
    drugs: [
      { name: 'T-DM1 (Trastuzumab emtansine)', dose: 3.6, doseUnit: 'mg/kg', route: 'IV', timing: 'Jour 1', capMg: 360 },
    ],
    premedication: [],
    notes: ['LVEF tous les 3 cycles', 'NFS + LFTs avant chaque cycle', 'Neuropathie périphérique : évaluer à chaque visite'],
  },
  {
    id: 'olaparib',
    name: 'Olaparib (Lynparza)',
    shortName: 'Olaparib',
    indication: 'Adjuvant BRCA1/2 muté, HER2−, résidu ou stade III (OlympiA)',
    setting: 'adj',
    cycleInterval: 28,
    totalCycles: '24 (2 ans)',
    color: '#8B5CF6',
    drugs: [
      { name: 'Olaparib', dose: null, fixedMg: 300, doseUnit: 'mg', route: 'PO', timing: 'bid quotidien (600 mg/j total)', notes: 'Dose fixe — indépendant du poids/BSA' },
    ],
    premedication: [],
    notes: ['Dose fixe 300 mg bid — pas de calcul BSA', 'Durée : 2 ans (OlympiA, HR 0.58)', 'NFS mensuel × 6 mois, puis trimestriel', 'Risque rare de SMD/LAM — surveiller NFS'],
  },
];

export function computeBSA(heightCm: number, weightKg: number): number {
  return Math.sqrt((heightCm * weightKg) / 3600);
}

export function computeCrCl(age: number, weightKg: number, creatMgDl: number, female: boolean): number {
  return ((140 - age) * weightKg * (female ? 0.85 : 1.0)) / (72 * creatMgDl);
}

export function computeProtocolDoses(
  protocol: Protocol,
  bsa: number,
  weightKg: number,
  crCl?: number
): ComputedDrug[] {
  return protocol.drugs.map((drug): ComputedDrug => {
    let computedMg: number | null = null;
    let doseFormula = '';

    if (drug.doseUnit === 'mg/m²' || drug.doseUnit === 'mg/m² bid') {
      if (drug.dose !== null) {
        const raw = drug.dose * bsa;
        computedMg = drug.capMg ? Math.min(raw, drug.capMg) : raw;
        doseFormula = `${drug.dose} ${drug.doseUnit} × ${bsa.toFixed(2)} m²${drug.capMg && raw > drug.capMg ? ` (plafonné à ${drug.capMg} mg)` : ''}`;
      }
    } else if (drug.doseUnit === 'mg/kg') {
      if (drug.dose !== null) {
        const raw = drug.dose * weightKg;
        computedMg = drug.capMg ? Math.min(raw, drug.capMg) : raw;
        doseFormula = `${drug.dose} mg/kg × ${weightKg} kg`;
      } else {
        doseFormula = 'Voir notes (charge vs maintenance)';
      }
    } else if (drug.doseUnit === 'AUC') {
      if (drug.dose !== null && crCl !== undefined) {
        const cappedCrCl = Math.min(crCl, 125);
        const wasCapped = crCl > 125;
        computedMg = drug.dose * (cappedCrCl + 25);
        doseFormula = `AUC ${drug.dose} × (CrCl ${Math.round(crCl)} + 25)${wasCapped ? ' → plafonné à 125 mL/min' : ''}`;
      } else {
        doseFormula = `AUC ${drug.dose} — CrCl requis`;
      }
    } else if (drug.doseUnit === 'mg') {
      computedMg = drug.fixedMg ?? null;
      doseFormula = 'Dose fixe';
    }

    return {
      name: drug.name,
      doseFormula,
      computedMg: computedMg !== null ? Math.round(computedMg) : null,
      route: drug.route,
      timing: drug.timing,
      notes: drug.notes,
      needsCrCl: drug.doseUnit === 'AUC',
      isFixed: drug.dose === null && drug.doseUnit !== 'AUC',
    };
  });
}

export function protocolNeedsCrCl(protocol: Protocol): boolean {
  return protocol.drugs.some((d) => d.doseUnit === 'AUC');
}

// ══ TOXICITY MONITORING ═══════════════════════════════════════════════════

export interface MonitoringItem {
  label: string;
  detail?: string;
  urgency: 'routine' | 'important' | 'critical';
}

export interface MonitoringPeriod {
  timing: string;
  icon: string;
  items: MonitoringItem[];
}

export interface TreatmentMonitor {
  id: string;
  name: string;
  colorHex: string;
  maxCumulativeDose?: string;
  schedule: MonitoringPeriod[];
}

export const TREATMENT_MONITORS: TreatmentMonitor[] = [
  {
    id: 'anthracyclines',
    name: 'Anthracyclines (Doxo / Épirubicine)',
    colorHex: '#8B5CF6',
    maxCumulativeDose: 'Doxorubicine ≤ 450–500 mg/m²  |  Épirubicine ≤ 900 mg/m²',
    schedule: [
      {
        timing: 'Avant chaque cycle',
        icon: 'refresh-cw',
        items: [
          { label: 'NFS + différentielle', detail: 'Reporter si PNN < 1,5 G/L ou plaquettes < 100 G/L', urgency: 'critical' },
          { label: 'Bilan hépatique (ALAT, ASAT, bilirubine)', detail: 'Réduire dose si bilirubine > 1,5× LSN', urgency: 'important' },
          { label: 'Créatinine', urgency: 'routine' },
          { label: 'Symptômes cardiaques (dyspnée, palpitations)', urgency: 'critical' },
        ],
      },
      {
        timing: 'Surveillance cardiaque (LVEF)',
        icon: 'heart',
        items: [
          { label: 'Échocardiographie baseline', detail: 'Avant le 1er cycle — LVEF de référence', urgency: 'critical' },
          { label: 'LVEF après cycle 4', detail: 'Suspendre si chute > 10 pts ou LVEF < 50 %', urgency: 'critical' },
          { label: 'LVEF en fin de traitement', urgency: 'important' },
          { label: 'LVEF à M6 post-traitement', urgency: 'important' },
        ],
      },
      {
        timing: 'Suivi cumulatif',
        icon: 'bar-chart-2',
        items: [
          { label: 'Dose cumulée anthracycline — tenir un registre', urgency: 'critical' },
          { label: 'Évaluation nadir NFS à J14', urgency: 'routine' },
          { label: 'Mucite — grade NCI-CTCAE chaque cycle', urgency: 'routine' },
        ],
      },
    ],
  },
  {
    id: 'taxanes',
    name: 'Taxanes (Docétaxel / Paclitaxel)',
    colorHex: '#3B82F6',
    schedule: [
      {
        timing: 'Avant chaque cycle',
        icon: 'refresh-cw',
        items: [
          { label: 'NFS + différentielle', detail: 'Reporter si PNN < 1,5 G/L', urgency: 'critical' },
          { label: 'Bilan hépatique', detail: 'Docétaxel : réduire si ALAT/ASAT > 1,5× LSN', urgency: 'important' },
          { label: 'Score neuropathie périphérique (NCI-CTCAE)', detail: 'Réduire ou arrêter si grade ≥ 3', urgency: 'important' },
          { label: 'Onychodystrophie (Docétaxel)', urgency: 'routine' },
        ],
      },
      {
        timing: 'Pendant la perfusion',
        icon: 'alert-triangle',
        items: [
          { label: 'Paclitaxel : surveiller hypersensibilité (30–60 min)', detail: 'Fièvre, frissons, rash, dyspnée — arrêter immédiatement', urgency: 'critical' },
          { label: 'Prémédication vérifiée (dexaméthasone, antihistaminique)', urgency: 'critical' },
        ],
      },
      {
        timing: 'Suivi à distance',
        icon: 'activity',
        items: [
          { label: 'Neuropathie sensorielle — suivi à long terme', urgency: 'important' },
          { label: 'Œdème périphérique (Docétaxel q3w)', urgency: 'routine' },
        ],
      },
    ],
  },
  {
    id: 'trastuzumab',
    name: 'Trastuzumab (Herceptin)',
    colorHex: '#EC4899',
    schedule: [
      {
        timing: 'Avant chaque injection',
        icon: 'heart',
        items: [
          { label: 'Symptômes cardiaques', detail: 'Dyspnée d\'effort, palpitations, œdèmes des membres inférieurs', urgency: 'critical' },
          { label: 'LVEF si symptômes cardiaques', urgency: 'critical' },
        ],
      },
      {
        timing: 'Tous les 3 mois',
        icon: 'activity',
        items: [
          { label: 'Échocardiographie — LVEF', detail: 'Suspendre si LVEF < 50 % ou chute > 10 pts symptomatique', urgency: 'critical' },
          { label: 'NFS (si combiné avec chimio)', urgency: 'routine' },
        ],
      },
      {
        timing: 'Durée totale',
        icon: 'calendar',
        items: [
          { label: 'Durée standard : 12 mois adjuvant', detail: 'HERA, BCIRG006, BETH trials', urgency: 'important' },
          { label: 'Écho fin de traitement + M6 post-arrêt', urgency: 'important' },
        ],
      },
    ],
  },
  {
    id: 'cyclophosphamide',
    name: 'Cyclophosphamide',
    colorHex: '#1A7B6E',
    schedule: [
      {
        timing: 'Avant chaque cycle',
        icon: 'refresh-cw',
        items: [
          { label: 'NFS + différentielle', detail: 'Reporter si PNN < 1,5 G/L', urgency: 'critical' },
          { label: 'Analyse d\'urines (bandelette)', detail: 'Hématurie → cystite hémorragique → arrêt + mesna', urgency: 'important' },
          { label: 'Créatinine', urgency: 'routine' },
        ],
      },
      {
        timing: 'Pendant et après la perfusion',
        icon: 'droplet',
        items: [
          { label: 'Hyperhydratation : boire > 2 L/j pendant le cycle', urgency: 'important' },
          { label: 'Signaler hématurie, douleurs vésicales', urgency: 'critical' },
        ],
      },
    ],
  },
  {
    id: 'capecitabine',
    name: 'Capécitabine (Xeloda)',
    colorHex: '#F59E0B',
    schedule: [
      {
        timing: 'Avant chaque cycle (J1)',
        icon: 'refresh-cw',
        items: [
          { label: 'NFS + différentielle', urgency: 'important' },
          { label: 'Bilan hépatique + créatinine', detail: 'Adapter dose si CrCl < 50 mL/min', urgency: 'important' },
          { label: 'Score syndrome mains-pieds (HFS)', detail: 'Grade 2 → réduire 25 % ; Grade 3 → suspendre', urgency: 'critical' },
          { label: 'Diarrhée — grade NCI-CTCAE', detail: 'Grade ≥ 2 persistante → suspendre', urgency: 'important' },
        ],
      },
      {
        timing: 'Mensuel',
        icon: 'bar-chart-2',
        items: [
          { label: 'Bilan hépatique', urgency: 'routine' },
          { label: 'Évaluation stomatite, nausées', urgency: 'routine' },
        ],
      },
    ],
  },
  {
    id: 'tamoxifene',
    name: 'Tamoxifène',
    colorHex: '#D64E7B',
    schedule: [
      {
        timing: 'Annuel',
        icon: 'calendar',
        items: [
          { label: 'Consultation gynécologique', detail: 'Surveillance endomètre — risque de cancer de l\'endomètre ×2–3', urgency: 'important' },
          { label: 'Bilan lipidique', urgency: 'routine' },
          { label: 'Ophthalmologie si > 5 ans de traitement', urgency: 'routine' },
        ],
      },
      {
        timing: 'Si symptômes',
        icon: 'alert-triangle',
        items: [
          { label: 'Saignements vaginaux → URGENCE gynécologique', detail: 'Echographie pelvienne + biopsie endomètre', urgency: 'critical' },
          { label: 'Signes de TVP/EP → bilan thromboembolique', urgency: 'critical' },
        ],
      },
    ],
  },
  {
    id: 'ai',
    name: 'Inhibiteurs d\'Aromatase (Létrozole / Anastrozole / Exémestane)',
    colorHex: '#D64E7B',
    schedule: [
      {
        timing: 'Baseline',
        icon: 'shield',
        items: [
          { label: 'DEXA scan (densité osseuse)', detail: 'Référence — si T-score < –2,5 : bisphosphonate d\'emblée', urgency: 'critical' },
          { label: 'Bilan lipidique', urgency: 'routine' },
          { label: 'NFS, bilan hépatique, glycémie', urgency: 'routine' },
        ],
      },
      {
        timing: 'Tous les 6 mois',
        icon: 'activity',
        items: [
          { label: 'Évaluation arthralgies / myalgies (NCI-CTCAE)', detail: 'Grade ≥ 2 : switch AI ou traitement symptomatique', urgency: 'important' },
          { label: 'Observance et tolérance', urgency: 'routine' },
        ],
      },
      {
        timing: 'Annuel (à 2 ans et 5 ans)',
        icon: 'calendar',
        items: [
          { label: 'DEXA scan repeat', detail: 'Si T-score < –2,5 : Acide Zolédronique 4 mg IV/6 mois ou Denosumab 60 mg SC/6 mois', urgency: 'critical' },
          { label: 'Bilan lipidique', urgency: 'routine' },
          { label: 'Ionogramme + créatinine (si bisphosphonate)', urgency: 'important' },
        ],
      },
    ],
  },
  {
    id: 'olaparib',
    name: 'Olaparib (Lynparza)',
    colorHex: '#8B5CF6',
    schedule: [
      {
        timing: 'Mensuel × 6 premiers mois',
        icon: 'refresh-cw',
        items: [
          { label: 'NFS complète', detail: 'Anémie fréquente — réduire si Hb < 9 g/dL', urgency: 'critical' },
          { label: 'Bilan hépatique', urgency: 'important' },
          { label: 'Créatinine', urgency: 'routine' },
        ],
      },
      {
        timing: 'Trimestriel (après M6)',
        icon: 'bar-chart-2',
        items: [
          { label: 'NFS + bilan hépatique', urgency: 'important' },
          { label: 'Évaluation tolérance digestive (nausées, vomissements)', urgency: 'routine' },
        ],
      },
      {
        timing: 'Annuel',
        icon: 'calendar',
        items: [
          { label: 'Recherche SMD/LAM (rare)', detail: 'NFS + frottis sanguin si cytopénies inexpliquées', urgency: 'critical' },
        ],
      },
    ],
  },
  {
    id: 'tdm1',
    name: 'T-DM1 — Trastuzumab emtansine',
    colorHex: '#EC4899',
    schedule: [
      {
        timing: 'Avant chaque cycle (J1)',
        icon: 'refresh-cw',
        items: [
          { label: 'NFS + plaquettes', detail: 'Réduire dose si plaquettes < 75 G/L', urgency: 'critical' },
          { label: 'Bilan hépatique (ASAT, ALAT, bilirubine)', detail: 'Grade ≥ 3 → réduction ou arrêt', urgency: 'critical' },
          { label: 'Score neuropathie périphérique', detail: 'Grade ≥ 3 → réduction de dose', urgency: 'important' },
        ],
      },
      {
        timing: 'Tous les 3 cycles',
        icon: 'heart',
        items: [
          { label: 'LVEF (échocardiographie)', detail: 'Suspendre si LVEF < 40 % ou chute > 15 pts', urgency: 'critical' },
        ],
      },
    ],
  },

  // ── RADIOTHÉRAPIE ────────────────────────────────────────────────────────
  {
    id: 'radiotherapy_breast',
    name: 'Radiothérapie mammaire / pariétale',
    colorHex: '#F97316',
    schedule: [
      {
        timing: 'Toxicités aiguës — Pendant et ≤ 3 mois',
        icon: 'zap',
        items: [
          {
            label: 'Radiodermatite',
            detail: 'G1 (érythème) : émollients, savon doux, éviter soleil → G2 (desquamation sèche) : crème à base d\'urée 10 % ou calendula → G3 (desquamation humide, douleurs) : pansements hydrogel, arrêt transitoire RT, antidouleurs → G4 (ulcération, nécrose) : avis dermatologique urgent, arrêt RT',
            urgency: 'critical',
          },
          {
            label: 'Fatigue radique',
            detail: 'G1–2 : activité physique adaptée (marche 30 min/j), gestion du sommeil → G3 : bilan anémie (NFS), thyroïde, dépression — traiter la cause',
            urgency: 'routine',
          },
          {
            label: 'Œdème mammaire',
            detail: 'G1–2 : soutien-gorge adapté, drainage lymphatique manuel → G3 : échographie si douleurs pour éliminer collection — corticoïdes locaux discutés',
            urgency: 'routine',
          },
          {
            label: 'Pneumopathie radique (si champ pulmonaire)',
            detail: 'Apparition 1–3 mois : toux sèche, fièvre, dyspnée d\'effort → TDM thorax → G2 : corticoïdes (prednisone 1 mg/kg/j, décroissance sur 6 semaines) → G3 : hospitalisation, O2, antibiothérapie si surinfection',
            urgency: 'critical',
          },
          {
            label: 'Œsophagite (irradiation sus-claviculaire)',
            detail: 'G1 : alimentation molle, antiacides, lidocaïne gel → G2 : IPP, bains de bouche, antalgiques → G3 : nutrition entérale, pause RT discutée',
            urgency: 'important',
          },
          {
            label: 'Lymphœdème précoce du membre supérieur',
            detail: 'Mesure circonférentielle bras en début de RT — différence > 2 cm : drainage lymphatique manuel + compression → référer kinésithérapeute formé',
            urgency: 'important',
          },
        ],
      },
      {
        timing: 'Surveillance pendant la radiothérapie (J1 chaque semaine)',
        icon: 'refresh-cw',
        items: [
          { label: 'Évaluation cutanée hebdomadaire — score RTOG', detail: 'RTOG 0 (normal) → 1 (érythème léger) → 2 (érythème fort, desquamation sèche) → 3 (desquamation humide, œdème) → 4 (nécrose)', urgency: 'important' },
          { label: 'Pesée et état général', urgency: 'routine' },
          { label: 'NFS si anémie clinique (pâleur, tachycardie)', detail: 'Hb < 8 g/dL : transfusion à discuter avant de poursuivre RT', urgency: 'important' },
          { label: 'Douleurs — EVA', detail: 'EVA ≥ 5 : analgésie palier II (tramadol), antineuropathiques si douleur neuropathique', urgency: 'important' },
          { label: 'Cardioprotection sein gauche', detail: 'Vérification paramètres dosimétrie : V30 cœur < 10 %, DMH < 2 Gy → Deep Inspiration Breath Hold (DIBH) recommandé si volume cardiaque > seuil', urgency: 'critical' },
        ],
      },
      {
        timing: 'Toxicités tardives — > 3 mois (à vie)',
        icon: 'calendar',
        items: [
          {
            label: 'Fibrose sous-cutanée et rétraction',
            detail: 'G1–2 : massage, physiothérapie, pentoxifylline 400 mg × 3/j + vitamine E 400 UI/j (données PENTOCLO) → G3 (rétraction sévère) : avis chirurgical pour correction',
            urgency: 'important',
          },
          {
            label: 'Lymphœdème chronique du bras',
            detail: 'Dépistage : mesure circonférentielle à M3, M6, M12, M24 → G1 : drainage lymphatique, manchon de compression classe 2 → G2–3 : kinésithérapie intensive, prise en charge pluridisciplinaire',
            urgency: 'important',
          },
          {
            label: 'Cardiotoxicité tardive (sein gauche)',
            detail: 'ECG + consultation cardiologie si symptômes → Contrôle facteurs de risque cardiovasculaires (HTA, diabète, dyslipidémie, tabac) — risque coronarien augmenté > 10–20 ans après RT',
            urgency: 'important',
          },
          {
            label: 'Pneumofibrose (rare)',
            detail: 'TDM thorax si toux chronique, dyspnée → Corticoïdes si évolution progressive : prednisone 0,5 mg/kg/j décroissance lente',
            urgency: 'important',
          },
          {
            label: 'Fractures costales (rare)',
            detail: 'Douleurs thoraciques → TDM ou IRM (fracture de stress) → Repos, antalgiques, bisphosphonates si ostéoporose associée',
            urgency: 'routine',
          },
          {
            label: 'Plexopathie brachiale (rare, > 5 ans)',
            detail: 'Paresthésies, faiblesse main/bras côté irradié → IRM plexus brachial → Avis neurologique — kinésithérapie, neuropathiques (prégabaline, amitriptyline)',
            urgency: 'important',
          },
          {
            label: 'Cancer radio-induit secondaire (< 1 %)',
            detail: 'Risque angiosarcome cutané (mammaire) > 5 ans : toute lésion cutanée évolutive → biopsie → Risque cancer poumon ipsilatéral (long terme, surtout si tabac)',
            urgency: 'critical',
          },
        ],
      },
      {
        timing: 'Suivi post-RT (calendrier)',
        icon: 'activity',
        items: [
          { label: 'Consultation à M1 post-RT', detail: 'Évaluation cutanée, douleurs, lymphœdème — prescrire kinésithérapie si besoin', urgency: 'important' },
          { label: 'Mammographie annuelle bilatérale', detail: '+ IRM si dense ou BRCA+ → Côté irradié : évaluation fibrose, œdème (peut masquer récidive)', urgency: 'important' },
          { label: 'Consultation cardiologie (sein gauche)', detail: 'À M6 et M12 si DMH cœur > 3 Gy — puis tous les 5 ans', urgency: 'important' },
          { label: 'DEXA scan si ménopausée sous AI', detail: 'RT + AI + ménopause = risque ostéoporose cumulé', urgency: 'routine' },
        ],
      },
    ],
  },

  // ── CDK4/6 INHIBITEURS ───────────────────────────────────────────────────
  {
    id: 'cdk46_palbociclib',
    name: 'Palbociclib (Ibrance) — CDK4/6i',
    colorHex: '#3B82F6',
    schedule: [
      {
        timing: 'Avant chaque cycle (J1) + J14 cycle 1–2',
        icon: 'refresh-cw',
        items: [
          {
            label: 'NFS complète — neutropénie (effet de classe)',
            detail: 'G1 (PNN 1,5–2 G/L) : continuer · G2 (PNN 1,0–1,5) : continuer, surveiller J14 · G3 (PNN 0,5–1,0) : SUSPENDRE jusqu\'à G1 → reprendre même dose (1er épisode) → réduire 100 mg bid (2ème épisode) → réduire 75 mg bid (3ème) → arrêter · G4 (PNN < 0,5 G/L) ou G3 fébrile : SUSPENDRE → réduire dose (palier –1) à reprise · Nadir typique J14 — vérifier NFS J14 cycle 1 et 2',
            urgency: 'critical',
          },
          {
            label: 'Thrombocytopénie',
            detail: 'G1–2 : continuer · G3 (plaquettes 25–50 G/L) : suspendre jusqu\'à G1 → reprendre même dose · G4 (< 25 G/L) : suspendre → réduire dose à reprise',
            urgency: 'important',
          },
          {
            label: 'Anémie',
            detail: 'G1–2 : continuer, supplémenter si carence martiale · G3 (Hb 8–10 g/dL) : transfusion si symptomatique, réduire dose si persistante',
            urgency: 'routine',
          },
        ],
      },
      {
        timing: 'Chaque cycle — évaluation clinique',
        icon: 'activity',
        items: [
          {
            label: 'Alopécie partielle',
            detail: 'Information préalable obligatoire : alopécie diffuse légère à modérée (~25 %) — soins capillaires doux, pas de réduction de dose requise',
            urgency: 'routine',
          },
          {
            label: 'Fatigue',
            detail: 'G1–2 : activité physique adaptée, gestion du sommeil · G3 : bilan (anémie, hypothyroïdie, dépression) — réduire dose si aucune cause retrouvée',
            urgency: 'routine',
          },
          {
            label: 'Nausées / vomissements',
            detail: 'G1–2 : antiémétiques à la demande (métoclopramide, dompéridone) · G3 : 5HT3 antagoniste, réduire dose si persistant',
            urgency: 'routine',
          },
          {
            label: 'Stomatite / mucite',
            detail: 'G1 : bains de bouche bicarbonate · G2 : bains de bouche chlorhexidine, antifongiques si suspicion candidose · G3 : suspendre jusqu\'à G1 → réduire dose',
            urgency: 'routine',
          },
        ],
      },
      {
        timing: 'Interactions médicamenteuses — à vérifier avant initiation',
        icon: 'alert-triangle',
        items: [
          { label: 'Inhibiteurs CYP3A4 forts : CONTRE-INDIQUÉS', detail: 'Clarithromycine, kétoconazole, itraconazole, ritonavir → augmentent concentration palbociclib × 5 → toxicité grave → substituer ou arrêter l\'inhibiteur 5 demi-vies avant', urgency: 'critical' },
          { label: 'Inducteurs CYP3A4 forts : ÉVITER', detail: 'Rifampicine, phénytoine, carbamazépine, millepertuis → réduisent efficacité palbociclib de 85 % → changer antiépileptique si possible', urgency: 'critical' },
          { label: 'Millepertuis (automédication) : CONTRE-INDIQUÉ', detail: 'Informer la patiente et ses proches — automédication très répandue', urgency: 'important' },
        ],
      },
    ],
  },
  {
    id: 'cdk46_ribociclib',
    name: 'Ribociclib (Kisqali) — CDK4/6i',
    colorHex: '#8B5CF6',
    schedule: [
      {
        timing: 'Avant initiation (bilan de base obligatoire)',
        icon: 'shield',
        items: [
          { label: 'ECG — intervalle QTc de base', detail: 'QTc > 450 ms : CONTRE-INDICATION FORMELLE — ne pas initier · QTc 450–480 ms : réévaluer facteurs de risque (hypokaliémie, hypoMg, médicaments allongeant QTc)', urgency: 'critical' },
          { label: 'Ionogramme (K+, Mg²+, Ca²+)', detail: 'Corriger toute hypokaliémie et hypomagnésémie AVANT initiation — risque QTc additif', urgency: 'critical' },
          { label: 'NFS + bilan hépatique de base', urgency: 'important' },
          { label: 'Liste des médicaments QT-prolongateurs', detail: 'Anti-arythmiques (amiodarone, sotalol), antipsychotiques, fluoroquinolones, azithromycine, hydroxychloroquine → CONTRE-INDIQUÉS ou à éviter — vérifier sur crediblemeds.org', urgency: 'critical' },
        ],
      },
      {
        timing: 'J14 cycle 1 — surveillance QTc critique',
        icon: 'heart',
        items: [
          { label: 'ECG à J14 cycle 1 (nadir QTc prévisible)', detail: 'QTc < 480 ms : continuer · QTc 480–500 ms : SUSPENDRE → répéter ECG J7 → si retour ≤ 480 ms reprendre à dose réduite 400 mg/j · QTc > 500 ms : ARRÊT DÉFINITIF', urgency: 'critical' },
          { label: 'Ionogramme J14 si QTc > 450 ms', urgency: 'critical' },
        ],
      },
      {
        timing: 'J1 chaque cycle — surveillance continue',
        icon: 'refresh-cw',
        items: [
          {
            label: 'NFS — neutropénie (grade 3-4 : 59 %)',
            detail: 'G3 (PNN 0,5–1,0) : suspendre → reprendre même dose si 1er épisode → 400 mg/j si 2ème → 200 mg/j si 3ème → arrêt · G4 ou G3 fébrile : suspendre → réduire dose (palier –1) à reprise',
            urgency: 'critical',
          },
          {
            label: 'Bilan hépatique (ALAT, ASAT)',
            detail: 'G1–2 : continuer, surveillance rapprochée (J14) · G3 (3–20× LSN) : SUSPENDRE → surveiller hebdomadaire → si retour G1 reprendre 400 mg/j · G3 récidivant ou G4 (> 20× LSN) : ARRÊT DÉFINITIF',
            urgency: 'critical',
          },
          { label: 'ECG J1 (facultatif sauf si antécédent QTc > 450 ms)', detail: 'À répéter si nouveau médicament QT-prolongateur ou symptôme cardiaque', urgency: 'important' },
          { label: 'Ionogramme si traitement diurétique associé', urgency: 'important' },
        ],
      },
      {
        timing: 'Effets indésirables spécifiques — gestion',
        icon: 'alert-triangle',
        items: [
          { label: 'Nausées / vomissements (49 %)', detail: 'Prendre ribociclib avec un repas léger · G1–2 : dompéridone, métoclopramide · G3 : 5HT3 antagoniste + réduire dose si persistant', urgency: 'routine' },
          { label: 'Alopécie (33 %)', detail: 'Diffuse, non cicatricielle — réversible à l\'arrêt · Soins capillaires doux, éviter chaleur', urgency: 'routine' },
          { label: 'Fatigue (37 %)', detail: 'Bilan anémie, thyroïde · Activité physique adaptée · Réduire dose si grade ≥ 3 invalidante', urgency: 'routine' },
        ],
      },
    ],
  },
  {
    id: 'cdk46_abemaciclib',
    name: 'Abemaciclib (Verzenios) — CDK4/6i',
    colorHex: '#F59E0B',
    schedule: [
      {
        timing: 'J1, J14, J28 cycle 1 — puis J1 chaque cycle',
        icon: 'refresh-cw',
        items: [
          {
            label: 'Diarrhée — TOXICITÉ PRINCIPALE (85 %, G3 : 9–13 %)',
            detail: 'INITIATION : lopéramide 4 mg à la première selle molle, puis 2 mg après chaque selle liquide (max 16 mg/j) · G1 (1–3 selles/j vs baseline) : lopéramide, régime pauvre en fibres, hydratation · G2 (4–6 selles/j) : lopéramide intensif + suspendre abémaciclib si persistance > 24 h malgré tt → reprendre même dose si résolution G1 sous 7 j · G3 (≥ 7 selles/j, hospitalisation) : SUSPENDRE → réduire palier –1 (150 → 100 → 50 mg bid) → racécadotril ou smectite en alternative · G4 (complications vitales) : ARRÊT DÉFINITIF',
            urgency: 'critical',
          },
          {
            label: 'NFS — neutropénie (grade 3-4 : 23 % — moindre que palbo/ribo)',
            detail: 'G3 (PNN 0,5–1,0) : suspendre jusqu\'à G1 → même dose 1er épisode → 100 mg bid 2ème → 50 mg bid 3ème · G4 ou fébrile : suspendre → réduire palier –1',
            urgency: 'important',
          },
          {
            label: 'Bilan hépatique (ALAT, ASAT)',
            detail: 'G1–2 (< 5× LSN) : continuer, surveiller hebdomadairement · G3 (5–20× LSN) : SUSPENDRE → si retour G1 reprendre 100 mg bid · G3 récidivant ou G4 : ARRÊT DÉFINITIF',
            urgency: 'critical',
          },
          {
            label: 'Thromboembolie veineuse (TVE) — 5 %',
            detail: 'Abémaciclib SPÉCIFIQUE — risque TVP/EP : mobilisation active, hydratation · Symptômes (douleur mollet, dyspnée, tachycardie) → écho-Doppler ou angioscanner en urgence · TVE confirmée : anticoagulation HBPM ou AOD — continuer abémaciclib si TVE sous contrôle',
            urgency: 'critical',
          },
        ],
      },
      {
        timing: 'Effets indésirables additionnels',
        icon: 'activity',
        items: [
          {
            label: 'Pneumopathie interstitielle / ILD (rare, < 2 %)',
            detail: 'Dyspnée nouvelle, toux sèche, hypoxémie → TDM thorax en urgence · G1 asymptomatique : surveillance étroite · G2 : SUSPENDRE + corticoïdes (prednisone 1 mg/kg/j) → reprendre si retour G1 · G3–4 : ARRÊT DÉFINITIF + corticoïdes haute dose',
            urgency: 'critical',
          },
          {
            label: 'Nausées / vomissements (45 %)',
            detail: 'Prendre abémaciclib avec repas · G1–2 : antiémétiques à la demande · G3 : 5HT3 antagoniste + réduire dose',
            urgency: 'routine',
          },
          {
            label: 'Fatigue (40 %)',
            detail: 'Bilan anémie, hypothyroïdie · Activité physique adaptée · G3 : réduire dose palier –1',
            urgency: 'routine',
          },
          {
            label: 'Alopécie (27 %) — plus faible que palbo/ribo',
            detail: 'Information préalable · Soins capillaires doux · Réversible à l\'arrêt',
            urgency: 'routine',
          },
          {
            label: 'Infection (35 % — toutes grades)',
            detail: 'Neutropénie modérée + ILD possible → risque infectieux · Vaccination antigrippale et pneumococcique recommandée avant initiation · Fièvre > 38,5 °C : NFS, hémocultures, antibioprophylaxie selon contexte',
            urgency: 'important',
          },
        ],
      },
      {
        timing: 'Interactions médicamenteuses',
        icon: 'alert-triangle',
        items: [
          { label: 'Inhibiteurs CYP3A4 forts : CONTRE-INDIQUÉS', detail: 'Clarithromycine, kétoconazole, itraconazole, ritonavir → augmentent exposition abémaciclib → substituer', urgency: 'critical' },
          { label: 'Inducteurs CYP3A4 forts : ÉVITER', detail: 'Rifampicine, carbamazépine, phénytoine → diminuent efficacité → changer antiépileptique', urgency: 'critical' },
        ],
      },
    ],
  },
];

// ══ PROGNOSIS ESTIMATOR ════════════════════════════════════════════════════

export interface PrognosisEntry {
  os5: number;
  os10: number;
  dfs5: number;
  dfs10: number;
}

export type ProgStage = 'I' | 'II' | 'III' | 'IV';
export type ProgSubtype = 'luminal_a' | 'luminal_b_her2_neg' | 'luminal_b_her2_pos' | 'her2_enriched' | 'triple_negative';

const TABLE: Record<ProgStage, Record<ProgSubtype, PrognosisEntry>> = {
  I: {
    luminal_a:         { os5: 99, os10: 96, dfs5: 98, dfs10: 92 },
    luminal_b_her2_neg: { os5: 97, os10: 90, dfs5: 94, dfs10: 84 },
    luminal_b_her2_pos: { os5: 97, os10: 89, dfs5: 93, dfs10: 82 },
    her2_enriched:      { os5: 97, os10: 88, dfs5: 93, dfs10: 80 },
    triple_negative:    { os5: 93, os10: 83, dfs5: 89, dfs10: 78 },
  },
  II: {
    luminal_a:         { os5: 89, os10: 80, dfs5: 84, dfs10: 73 },
    luminal_b_her2_neg: { os5: 83, os10: 69, dfs5: 76, dfs10: 62 },
    luminal_b_her2_pos: { os5: 84, os10: 70, dfs5: 77, dfs10: 63 },
    her2_enriched:      { os5: 83, os10: 68, dfs5: 75, dfs10: 60 },
    triple_negative:    { os5: 79, os10: 63, dfs5: 71, dfs10: 54 },
  },
  III: {
    luminal_a:         { os5: 73, os10: 58, dfs5: 65, dfs10: 49 },
    luminal_b_her2_neg: { os5: 65, os10: 48, dfs5: 55, dfs10: 38 },
    luminal_b_her2_pos: { os5: 67, os10: 50, dfs5: 57, dfs10: 40 },
    her2_enriched:      { os5: 65, os10: 48, dfs5: 55, dfs10: 38 },
    triple_negative:    { os5: 61, os10: 42, dfs5: 49, dfs10: 30 },
  },
  IV: {
    luminal_a:         { os5: 32, os10: 10, dfs5: 0, dfs10: 0 },
    luminal_b_her2_neg: { os5: 26, os10: 7,  dfs5: 0, dfs10: 0 },
    luminal_b_her2_pos: { os5: 29, os10: 9,  dfs5: 0, dfs10: 0 },
    her2_enriched:      { os5: 27, os10: 8,  dfs5: 0, dfs10: 0 },
    triple_negative:    { os5: 20, os10: 4,  dfs5: 0, dfs10: 0 },
  },
};

export function getPrognosis(stage: ProgStage, subtype: ProgSubtype): PrognosisEntry {
  return TABLE[stage][subtype];
}

export const PROG_STAGE_LABELS: Record<ProgStage, string> = {
  I: 'Stade I',
  II: 'Stade II',
  III: 'Stade III',
  IV: 'Stade IV (Métastatique)',
};

export const PROG_SUBTYPE_LABELS: Record<ProgSubtype, string> = {
  luminal_a: 'Luminal A',
  luminal_b_her2_neg: 'Luminal B (HER2−)',
  luminal_b_her2_pos: 'Luminal B (HER2+)',
  her2_enriched: 'HER2 enrichi',
  triple_negative: 'Triple Négatif',
};

export const PROG_SUBTYPE_COLORS: Record<ProgSubtype, string> = {
  luminal_a: '#22C55E',
  luminal_b_her2_neg: '#F59E0B',
  luminal_b_her2_pos: '#F97316',
  her2_enriched: '#8B5CF6',
  triple_negative: '#EF4444',
};
