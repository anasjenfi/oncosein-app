import { Ionicons } from '@expo/vector-icons';
import React, { useMemo, useState } from 'react';
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';

type DrugClass = 'chimio' | 'anti-her2' | 'cdk46' | 'parp' | 'immuno' | 'ht' | 'cible';

type DrugEntry = {
  id: string;
  name: string;
  brandName: string;
  class: DrugClass;
  route: 'IV' | 'PO' | 'SC' | 'IM';
  dose: string;
  schedule: string;
  indication: string;
  monitoring: string[];
  cautions: string[];
};

const CLASS_COLORS: Record<DrugClass, string> = {
  chimio: '#1A7B6E',
  'anti-her2': '#0EA5E9',
  cdk46: '#8B5CF6',
  parp: '#D946EF',
  immuno: '#DC2626',
  ht: '#D64E7B',
  cible: '#F59E0B',
};

const buildDrugs = (t: (key: string) => string): DrugEntry[] => [
  // ── CHIMIOTHÉRAPIE ──────────────────────────────────────────────────────────
  {
    id: 'doxo',
    name: t('drugDoses.doxo.name'),
    brandName: t('drugDoses.doxo.brandName'),
    class: 'chimio',
    route: 'IV',
    dose: t('drugDoses.doxo.dose'),
    schedule: t('drugDoses.doxo.schedule'),
    indication: t('drugDoses.doxo.indication'),
    monitoring: [
      t('drugDoses.doxo.monitoring.lvef'),
      t('drugDoses.doxo.monitoring.cumDose'),
      t('drugDoses.doxo.monitoring.cbc'),
      t('drugDoses.doxo.monitoring.lfts'),
    ],
    cautions: [
      t('drugDoses.doxo.cautions.cardiotox'),
      t('drugDoses.doxo.cautions.vesicant'),
      t('drugDoses.doxo.cautions.ciLvef'),
      t('drugDoses.doxo.cautions.photo'),
    ],
  },
  {
    id: 'epi',
    name: t('drugDoses.epi.name'),
    brandName: t('drugDoses.epi.brandName'),
    class: 'chimio',
    route: 'IV',
    dose: t('drugDoses.epi.dose'),
    schedule: t('drugDoses.epi.schedule'),
    indication: t('drugDoses.epi.indication'),
    monitoring: [
      t('drugDoses.epi.monitoring.lvef'),
      t('drugDoses.epi.monitoring.cumDose'),
      t('drugDoses.epi.monitoring.cbcLft'),
      t('drugDoses.epi.monitoring.cardiac'),
    ],
    cautions: [
      t('drugDoses.epi.cautions.cardiotox'),
      t('drugDoses.epi.cautions.vesicant'),
      t('drugDoses.epi.cautions.ciHepatic'),
      t('drugDoses.epi.cautions.mucositis'),
    ],
  },
  {
    id: 'cyclo',
    name: t('drugDoses.cyclo.name'),
    brandName: t('drugDoses.cyclo.brandName'),
    class: 'chimio',
    route: 'IV',
    dose: t('drugDoses.cyclo.dose'),
    schedule: t('drugDoses.cyclo.schedule'),
    indication: t('drugDoses.cyclo.indication'),
    monitoring: [
      t('drugDoses.cyclo.monitoring.cbc'),
      t('drugDoses.cyclo.monitoring.nadir'),
      t('drugDoses.cyclo.monitoring.renal'),
      t('drugDoses.cyclo.monitoring.lfts'),
    ],
    cautions: [
      t('drugDoses.cyclo.cautions.cystitis'),
      t('drugDoses.cyclo.cautions.leukemia'),
      t('drugDoses.cyclo.cautions.amenorrhea'),
      t('drugDoses.cyclo.cautions.nausea'),
    ],
  },
  {
    id: 'ptx-heb',
    name: t('drugDoses.ptxHeb.name'),
    brandName: t('drugDoses.ptxHeb.brandName'),
    class: 'chimio',
    route: 'IV',
    dose: t('drugDoses.ptxHeb.dose'),
    schedule: t('drugDoses.ptxHeb.schedule'),
    indication: t('drugDoses.ptxHeb.indication'),
    monitoring: [
      t('drugDoses.ptxHeb.monitoring.neuropathy'),
      t('drugDoses.ptxHeb.monitoring.cbc'),
      t('drugDoses.ptxHeb.monitoring.hypersensitivity'),
    ],
    cautions: [
      t('drugDoses.ptxHeb.cautions.premed'),
      t('drugDoses.ptxHeb.cautions.neuropathy'),
      t('drugDoses.ptxHeb.cautions.alopecia'),
      t('drugDoses.ptxHeb.cautions.arthralgia'),
    ],
  },
  {
    id: 'ptx-q3',
    name: t('drugDoses.ptxQ3.name'),
    brandName: t('drugDoses.ptxQ3.brandName'),
    class: 'chimio',
    route: 'IV',
    dose: t('drugDoses.ptxQ3.dose'),
    schedule: t('drugDoses.ptxQ3.schedule'),
    indication: t('drugDoses.ptxQ3.indication'),
    monitoring: [
      t('drugDoses.ptxQ3.monitoring.neuropathy'),
      t('drugDoses.ptxQ3.monitoring.cbc'),
      t('drugDoses.ptxQ3.monitoring.hypersensitivity'),
    ],
    cautions: [
      t('drugDoses.ptxQ3.cautions.premed'),
      t('drugDoses.ptxQ3.cautions.neuropathy'),
      t('drugDoses.ptxQ3.cautions.alopecia'),
      t('drugDoses.ptxQ3.cautions.myelosuppression'),
    ],
  },
  {
    id: 'doce',
    name: t('drugDoses.doce.name'),
    brandName: t('drugDoses.doce.brandName'),
    class: 'chimio',
    route: 'IV',
    dose: t('drugDoses.doce.dose'),
    schedule: t('drugDoses.doce.schedule'),
    indication: t('drugDoses.doce.indication'),
    monitoring: [
      t('drugDoses.doce.monitoring.cbc'),
      t('drugDoses.doce.monitoring.lvef'),
      t('drugDoses.doce.monitoring.lfts'),
      t('drugDoses.doce.monitoring.fluidRetention'),
    ],
    cautions: [
      t('drugDoses.doce.cautions.premed'),
      t('drugDoses.doce.cautions.fluidRetention'),
      t('drugDoses.doce.cautions.neuropathy'),
      t('drugDoses.doce.cautions.nailChanges'),
    ],
  },
  {
    id: 'cape',
    name: t('drugDoses.cape.name'),
    brandName: t('drugDoses.cape.brandName'),
    class: 'chimio',
    route: 'PO',
    dose: t('drugDoses.cape.dose'),
    schedule: t('drugDoses.cape.schedule'),
    indication: t('drugDoses.cape.indication'),
    monitoring: [
      t('drugDoses.cape.monitoring.handFoot'),
      t('drugDoses.cape.monitoring.crCl'),
      t('drugDoses.cape.monitoring.lfts'),
      t('drugDoses.cape.monitoring.inr'),
    ],
    cautions: [
      t('drugDoses.cape.cautions.handFoot'),
      t('drugDoses.cape.cautions.ciGfr'),
      t('drugDoses.cape.cautions.warfarin'),
      t('drugDoses.cape.cautions.withFood'),
    ],
  },
  {
    id: 'gemci',
    name: t('drugDoses.gemci.name'),
    brandName: t('drugDoses.gemci.brandName'),
    class: 'chimio',
    route: 'IV',
    dose: t('drugDoses.gemci.dose'),
    schedule: t('drugDoses.gemci.schedule'),
    indication: t('drugDoses.gemci.indication'),
    monitoring: [
      t('drugDoses.gemci.monitoring.cbc'),
      t('drugDoses.gemci.monitoring.hepRenal'),
      t('drugDoses.gemci.monitoring.ild'),
    ],
    cautions: [
      t('drugDoses.gemci.cautions.thrombocytopenia'),
      t('drugDoses.gemci.cautions.ild'),
      t('drugDoses.gemci.cautions.flush'),
      t('drugDoses.gemci.cautions.fluLike'),
    ],
  },
  {
    id: 'vino',
    name: t('drugDoses.vino.name'),
    brandName: t('drugDoses.vino.brandName'),
    class: 'chimio',
    route: 'IV',
    dose: t('drugDoses.vino.dose'),
    schedule: t('drugDoses.vino.schedule'),
    indication: t('drugDoses.vino.indication'),
    monitoring: [
      t('drugDoses.vino.monitoring.cbc'),
      t('drugDoses.vino.monitoring.constipation'),
      t('drugDoses.vino.monitoring.neurotoxicity'),
    ],
    cautions: [
      t('drugDoses.vino.cautions.vesicant'),
      t('drugDoses.vino.cautions.constipation'),
      t('drugDoses.vino.cautions.poForm'),
      t('drugDoses.vino.cautions.neutropenia'),
    ],
  },
  {
    id: 'erib',
    name: t('drugDoses.erib.name'),
    brandName: t('drugDoses.erib.brandName'),
    class: 'chimio',
    route: 'IV',
    dose: t('drugDoses.erib.dose'),
    schedule: t('drugDoses.erib.schedule'),
    indication: t('drugDoses.erib.indication'),
    monitoring: [
      t('drugDoses.erib.monitoring.cbc'),
      t('drugDoses.erib.monitoring.ecg'),
      t('drugDoses.erib.monitoring.neuropathy'),
      t('drugDoses.erib.monitoring.lfts'),
    ],
    cautions: [
      t('drugDoses.erib.cautions.qt'),
      t('drugDoses.erib.cautions.neuropathy'),
      t('drugDoses.erib.cautions.neutropenia'),
      t('drugDoses.erib.cautions.doseAdjust'),
    ],
  },
  {
    id: 'carbo',
    name: t('drugDoses.carbo.name'),
    brandName: t('drugDoses.carbo.brandName'),
    class: 'chimio',
    route: 'IV',
    dose: t('drugDoses.carbo.dose'),
    schedule: t('drugDoses.carbo.schedule'),
    indication: t('drugDoses.carbo.indication'),
    monitoring: [
      t('drugDoses.carbo.monitoring.gfr'),
      t('drugDoses.carbo.monitoring.thrombocytopenia'),
      t('drugDoses.carbo.monitoring.audiogram'),
      t('drugDoses.carbo.monitoring.cbc'),
    ],
    cautions: [
      t('drugDoses.carbo.cautions.auc'),
      t('drugDoses.carbo.cautions.thrombocytopenia'),
      t('drugDoses.carbo.cautions.allergy'),
      t('drugDoses.carbo.cautions.ototoxicity'),
    ],
  },
  // ── ANTI-HER2 ───────────────────────────────────────────────────────────────
  {
    id: 'trast',
    name: 'Trastuzumab',
    brandName: 'Herceptin',
    class: 'anti-her2',
    route: 'IV',
    dose: 'Dose de charge 8 mg/kg · Entretien 6 mg/kg q3sem\nou 4 mg/kg · Entretien 2 mg/kg/sem',
    schedule: 'q3sem ou hebdomadaire · 1 an (adjuvant)',
    indication: 'HER2+ adjuvant (1 an) · Néoadjuvant ± Pertuzumab · 1ère ligne MBC (CLEOPATRA)',
    monitoring: ['LVEF à M0, M3, M6, M9, M12 (échocardiographie)', 'Réaction perfusion (1ère dose ++)'],
    cautions: ['CI si LVEF < 50 % ou chute ≥ 10 pts et < LLN', 'Pause si LVEF < 45 % (reprendre si > 50 % à M4)', 'Cardiotoxicité réversible (≠ Anthracyclines)', 'Fièvre/frissons perf — ralentir débit · Prémédication si ATCD'],
  },
  {
    id: 'pertu',
    name: 'Pertuzumab',
    brandName: 'Perjeta',
    class: 'anti-her2',
    route: 'IV',
    dose: 'Charge 840 mg · Entretien 420 mg q3sem',
    schedule: 'En association avec Trastuzumab + Taxane',
    indication: 'HER2+ MBC 1ère ligne (CLEOPATRA) · Néoadjuvant HER2+ (NeoSphere/BERENICE)',
    monitoring: ['LVEF q3 mois (idem Trastuzumab)', 'Diarrhée (traitement symptomatique — Lopéramide)', 'NFS (additivité chimio)'],
    cautions: ['Diarrhée grade 3-4 : réduire ou interrompre', 'Ne pas utiliser en monothérapie', 'CI si LVEF < 50 %', 'Données grossesse insuffisantes — CI'],
  },
  {
    id: 'tdm1',
    name: 'Trastuzumab emtansine (T-DM1)',
    brandName: 'Kadcyla',
    class: 'anti-her2',
    route: 'IV',
    dose: '3.6 mg/kg q3sem',
    schedule: 'q3sem · 14 cycles (adjuvant KATHERINE) · Jusqu\'à progression (MBC)',
    indication: 'Adjuvant HER2+ non-pCR (KATHERINE iDFS HR 0,50) · MBC 2ème ligne (EMILIA)',
    monitoring: ['Thrombopénie (NFS avant chaque cycle — nadir J8)', 'Transaminases/bilirubine (hépatotoxicité — peut être sévère)', 'LVEF q3 mois', 'Neuropathie périphérique'],
    cautions: ['Thrombopénie grade 3-4 : réduire (2.4 mg/kg) ou stopper', 'Hépatotoxicité — NCI-CTCAE grade ≥ 3 → arrêt définitif', 'Ne pas substituer au Trastuzumab (doses différentes)', 'Interstitiopathie pulmonaire (rare mais grave)'],
  },
  {
    id: 'tdxd',
    name: 'Trastuzumab déruxtécan (T-DXd)',
    brandName: 'Enhertu',
    class: 'anti-her2',
    route: 'IV',
    dose: '5.4 mg/kg q3sem',
    schedule: 'q3sem · Jusqu\'à progression ou toxicité inacceptable',
    indication: 'HER2+ MBC 2ème ligne (DESTINY-Breast03) · HER2-Low MBC (DESTINY-Breast04) · TNBC HER2-Ultralow (DB06)',
    monitoring: ['Pneumopathie interstitielle (ILD) — TOMODENSITOMÉTRIE si symptômes respiratoires', 'NFS · Nausées (antiémétiques systématiques)', 'Bilan hépatique'],
    cautions: ['ILD/pneumopathie interstitielle FATALE — diagnostic précoce impératif', 'Grade 1 ILD : pause · Grade ≥ 2 : arrêt définitif + Corticostéroïdes', 'Nausées souvent sévères — antiémétiques 5-HT3 + NK1', 'CI grossesse — contraception efficace obligatoire'],
  },
  {
    id: 'lapatinib',
    name: 'Lapatinib',
    brandName: 'Tykerb',
    class: 'anti-her2',
    route: 'PO',
    dose: '1 250 mg/j + Capécitabine · 1 500 mg/j + Trastuzumab',
    schedule: 'J1-21 continu · À jeun (1h avant ou après repas)',
    indication: 'HER2+ MBC après Trastuzumab (EGF100151) · Métastases cérébrales HER2+',
    monitoring: ['Diarrhée (grade 3-4 : réduire/interrompre)', 'LVEF avant et pendant', 'Allongement QTc — ECG', 'Bilan hépatique (hépatotoxicité)'],
    cautions: ['Diarrhée sévère — lopéramide préventif · Hydratation', 'Allongement QTc — corriger électrolytes', 'Éviter inhibiteurs/inducteurs CYP3A4 forts', 'Rash acnéiforme cutané fréquent'],
  },
  {
    id: 'tucatinib',
    name: 'Tucatinib',
    brandName: 'Tukysa',
    class: 'anti-her2',
    route: 'PO',
    dose: '300 mg 2×/j + Trastuzumab + Capécitabine',
    schedule: 'Continu (cycles de 21j) — HER2CLIMB',
    indication: 'HER2+ MBC ≥ 1 ligne anti-HER2 (HER2CLIMB) · Métastases cérébrales (activité SNC)',
    monitoring: ['Bilan hépatique (hépatotoxicité — AST/ALT ++ avec Capécitabine)', 'Diarrhée grade 3-4', 'Surveillance NFS (Capécitabine)'],
    cautions: ['Hépatotoxicité : AST/ALT grade ≥ 3 → réduire dose', 'Diarrhée ++ sévère : antidiarrhéiques précoces', 'Inhibiteur CYP3A4 — interactions médicamenteuses nombreuses', 'Pénétrance BHE : efficace sur métastases cérébrales actives'],
  },
  {
    id: 'neratinib',
    name: 'Nératinib',
    brandName: 'Nerlynx',
    class: 'anti-her2',
    route: 'PO',
    dose: '240 mg/j × 12 mois',
    schedule: 'Continu × 1 an · Après Trastuzumab adjuvant (ExteNET)',
    indication: 'HER2+ adjuvant étendu après Trastuzumab 1 an (ExteNET iDFS HR 0,73)',
    monitoring: ['Diarrhée (jusqu\'à 40 % grade 3 — prophylaxie OBLIGATOIRE)', 'Bilan hépatique (mensuel les 3 premiers mois)', 'Nausées/vomissements'],
    cautions: ['PROPHYLAXIE DIARRHÉE OBLIGATOIRE : Lopéramide 4 mg J1 puis 2 mg × 2/j × 2 sem puis ajuster', 'Diarrhée profuse — déshydratation à prévenir', 'Réduire dose si diarrhée grade ≥ 3 persistante', 'À prendre avec repas (améliore tolérance digestive)'],
  },
  // ── CDK4/6 INHIBITEURS ───────────────────────────────────────────────────────
  {
    id: 'palbo',
    name: 'Palbociclib',
    brandName: 'Ibrance',
    class: 'cdk46',
    route: 'PO',
    dose: '125 mg/j J1-21',
    schedule: 'J1-21 q4sem (7j pause) + Létrozole ou Fulvestrant',
    indication: 'RH+/HER2- MBC 1ère ligne + AI · 2ème ligne + Fulvestrant (PALOMA-2/3)',
    monitoring: ['NFS J14 cycle 1 (neutropénie dose-limitante)', 'NFS avant chaque cycle (J1)', 'Signes d\'infection'],
    cautions: ['Neutropénie profonde — pas d\'épargne G-CSF mais surveiller grade 3-4', 'Réduire si neutropénie grade 4 récurrente (100 mg → 75 mg)', 'Inhibiteur CYP3A4 fort CI (Kétoconazole etc.)', 'Pas d\'effet cardiotoxique direct'],
  },
  {
    id: 'ribo',
    name: 'Ribociclib',
    brandName: 'Kisqali',
    class: 'cdk46',
    route: 'PO',
    dose: 'MBC : 600 mg/j J1-21 · Adjuvant NATALEE : 400 mg/j J1-21',
    schedule: 'J1-21 q4sem (7j pause) + IA (MBC) ou Létrozole (Adj NATALEE)',
    indication: 'RH+/HER2- MBC 1ère ligne (MONALEESA-2/3/7) · Adjuvant NATALEE (stade II-III)',
    monitoring: ['ECG avant et à J14 cycle 1 et 2 (allongement QTc)', 'NFS (neutropénie)', 'Bilan hépatique (hépatotoxicité)', 'Ionogramme (QTc)'],
    cautions: ['QTc > 500 ms : interrompre · Corriger K+ et Mg2+', 'HÉPATOTOXICITÉ possible — bilirubine + transaminases', 'Inhibiteurs CYP3A4 augmentent exposition', 'Interaction médicaments allongeant QT (liste nombreuse)'],
  },
  {
    id: 'abema',
    name: 'Abemaciclib',
    brandName: 'Verzenios',
    class: 'cdk46',
    route: 'PO',
    dose: 'MBC : 150 mg 2×/j · Adj monarchE : 150 mg 2×/j × 2 ans',
    schedule: 'Continu (sans pause) + IA ou Fulvestrant',
    indication: 'RH+/HER2- MBC (MONARCH-2/3) · Adjuvant N+ HR/Ki67 élevé (monarchE iDFS HR 0,66)',
    monitoring: ['Diarrhée (traitement précoce — Lopéramide)', 'NFS (neutropénie, moins fréquente)', 'Bilan hépatique', 'Thromboembolie veineuse'],
    cautions: ['Diarrhée fréquente grade 1-2 — lopéramide dès les 1ers épisodes liquides', 'Réduire si diarrhée grade 3 persistante (100 mg 2×/j)', 'Risque TVP/EP : surveiller, anticoagulation si ATCD', 'Administration continue sans pause de 7j (≠ Palbo/Ribo)'],
  },
  // ── PARP INHIBITEURS ─────────────────────────────────────────────────────────
  {
    id: 'olap',
    name: 'Olaparib',
    brandName: 'Lynparza',
    class: 'parp',
    route: 'PO',
    dose: '300 mg 2×/j (cp 150 mg × 2)',
    schedule: 'Continu · Adjuvant OlympiA : 1 an · MBC OlympiAD : jusqu\'à progression',
    indication: 'gBRCA1/2+ adj post-chimiothérapie TN ou RH+/HER2- N+ (OlympiA) · MBC gBRCA+ (OlympiAD)',
    monitoring: ['NFS (anémie, neutropénie)', 'Bilan hépatique', 'Symptômes pulmonaires (pneumopathie rare)'],
    cautions: ['Anémie fréquente — NFS avant chaque cycle mensuel', 'Leucémie myéloïde aiguë/myélodysplasie (rare, long terme)', 'CI inhibiteurs/inducteurs CYP3A4 forts', 'CI grossesse — contraception efficace × 6 mois après arrêt'],
  },
  {
    id: 'talaz',
    name: 'Talazoparib',
    brandName: 'Talzenna',
    class: 'parp',
    route: 'PO',
    dose: '1 mg/j · (0,75 mg/j si DFG 30-59 mL/min)',
    schedule: 'Continu jusqu\'à progression',
    indication: 'gBRCA1/2+ MBC HER2- prétraité (EMBRACA PFS HR 0,54)',
    monitoring: ['NFS (anémie grade 3-4 fréquente — peut nécessiter transfusion)', 'Fatigue cumulative', 'Nausées'],
    cautions: ['Anémie sévère : réduire à 0,75 mg ou 0,5 mg selon grade', 'Plus myélosuppresseur qu\'Olaparib (anémie +++)', 'Ajustement rénal (DFG < 60 → 0,75 mg)', 'CI grossesse'],
  },
  // ── IMMUNOTHÉRAPIE ───────────────────────────────────────────────────────────
  {
    id: 'pembro',
    name: 'Pembrolizumab',
    brandName: 'Keytruda',
    class: 'immuno',
    route: 'IV',
    dose: '200 mg q3sem (ou 400 mg q6sem)',
    schedule: 'KEYNOTE-522 : 8 cycles néo + 9 cycles adj · KEYNOTE-355 : MBC 1ère ligne PD-L1+',
    indication: 'TNBC néoadjuvant stade II-III (KEYNOTE-522 pCR+24 %) · TNBC MBC PD-L1 CPS ≥ 10 (K-355)',
    monitoring: ['Symptômes irAE (thyroïde, poumon, foie, côlon, rein, peau, SNC)', 'TSH / T4L (baseline puis q3 mois)', 'Bilan hépatique', 'Glycémie (diabète auto-immun)'],
    cautions: ['irAE : pneumopathie, colite, hépatite, thyroïdite, insuffisance surrénale', 'Tout irAE grade ≥ 2 : pauser + Prednisone 1-2 mg/kg/j', 'Grade ≥ 3 : arrêt définitif + Prednisone forte dose', 'CI maladies auto-immunes actives sévères · Greffés organes solides'],
  },
  // ── HORMONOTHÉRAPIE ──────────────────────────────────────────────────────────
  {
    id: 'tamox',
    name: 'Tamoxifène',
    brandName: 'Nolvadex',
    class: 'ht',
    route: 'PO',
    dose: '20 mg/j',
    schedule: '5 ans (adjuvant standard) · 10 ans (haut risque — ATLAS)',
    indication: 'Adjuvant RH+ préménopause · MBC RH+ · Prévention (BCPT)',
    monitoring: ['Gynécologie annuelle (risque cancer endomètre)', 'Bilan ophtalmologique si symptômes (cataracte/rétinopathie rare)', 'TVP/EP — signes cliniques'],
    cautions: ['Thromboembolie veineuse — CI si ATCD · Antifibrinolytiques CI', 'Cancer de l\'endomètre (x2-3) — signaler tout saignement vaginal', 'Éviter inhibiteurs CYP2D6 forts (Fluoxétine, Paroxétine → réduit efficacité)', 'Bouffées de chaleur — traitement si invalidantes (Véralipride, ISRS autorisés)'],
  },
  {
    id: 'letro',
    name: 'Létrozole',
    brandName: 'Femara',
    class: 'ht',
    route: 'PO',
    dose: '2.5 mg/j',
    schedule: 'Continu · 5 ans (adjuvant standard) · ± Extension jusqu\'à 10 ans',
    indication: 'Adjuvant RH+ postménopause · MBC RH+/HER2- ± CDK4/6i · Néoadjuvant (TEAM)',
    monitoring: ['Ostéodensitométrie (DEXA) baseline puis /2 ans', 'Bilan lipidique annuel', 'Symptômes articulaires/myalgies'],
    cautions: ['Syndrome articulaire (myalgies, arthralgies) — très fréquent', 'Ostéoporose cumulative — supplémenter Ca2+ + Vitamine D · Bisphosphonates si T-score ≤ -2', 'CI si grossesse (tératogène)', 'Sécheresse vaginale — traitement local autorisé'],
  },
  {
    id: 'anast',
    name: 'Anastrozole',
    brandName: 'Arimidex',
    class: 'ht',
    route: 'PO',
    dose: '1 mg/j',
    schedule: 'Continu · 5 ans adjuvant · Postménopause',
    indication: 'Adjuvant RH+ postménopause (ATAC) · MBC RH+/HER2- 1ère ligne',
    monitoring: ['DEXA baseline puis /2 ans', 'Bilan hépatique si symptômes', 'Symptômes articulaires'],
    cautions: ['Profil similaire Létrozole (ATAC vs BIG 1-98)', 'Ostéoporose — supplémentation Ca2+/Vit D systématique', 'Arthralgie fréquente', 'CI si préménopause sans suppression ovarienne'],
  },
  {
    id: 'exemest',
    name: 'Exémestane',
    brandName: 'Aromasine',
    class: 'ht',
    route: 'PO',
    dose: '25 mg/j',
    schedule: 'Continu · Séquentiel après Tamoxifène (2-3 ans → 2-3 ans Exemestane)',
    indication: 'Adjuvant séquentiel post-Tamoxifène (IES) · MBC après NSAI · + Évérolimus (BOLERO-2)',
    monitoring: ['DEXA', 'Glycémie (légère insulinorésistance)', 'Symptômes articulaires'],
    cautions: ['Moins d\'arthralgie que NSAI (anastrozole/létrozole) selon certaines études', 'Stéroïdien (≠ non-stéroïdien) — pas de résistance croisée complète', 'Ostéoporose : supplémenter', 'Association Évérolimus : surveiller mucite, pneumopathie, glycémie'],
  },
  {
    id: 'fulv',
    name: 'Fulvestrant',
    brandName: 'Faslodex',
    class: 'ht',
    route: 'IM',
    dose: '500 mg IM (2 injections de 250 mg dans chaque fessier)',
    schedule: 'J1, J15, J29 puis q4sem',
    indication: 'MBC RH+ postménopause (FALCON, CONFIRM) · + CDK4/6i 2ème ligne · MBC ESR1 muté',
    monitoring: ['Réaction locale injection (fréquente — rotation sites)', 'Bilan hépatique', 'Tolérance osseuse (moins d\'effet sur os vs IA)'],
    cautions: ['Administration IM lente (1-2 min par injection) par professionnel', 'Deux injections en même temps (500 mg total)', 'Contre-indication si coagulopathie/anticoagulants (IM)', 'Pas de forme PO disponible'],
  },
  {
    id: 'leupro',
    name: 'Leuproréline (OFS)',
    brandName: 'Enantone / Eligard',
    class: 'ht',
    route: 'SC',
    dose: '3.75 mg SC q4sem · 11.25 mg SC q3 mois',
    schedule: 'Injections régulières + Tamoxifène ou IA · Durée : 2-5 ans selon risque',
    indication: 'OFS (Ovarian Function Suppression) préménopause RH+ N+ · + Tamoxifène (SOFT) · + IA (SOFT/TEXT)',
    monitoring: ['FSH/LH/E2 (confirmer castration — E2 < 2.72 pg/mL)', 'DEXA (ostéoporose accélérée + IA)', 'Symptômes climatériques'],
    cautions: ['Flare initial (augmentation E2 semaine 1) — éviter si MBC hormonosensible active', 'Bouffées de chaleur très fréquentes et sévères', 'Perte osseuse rapide si associé aux IA — biphosphonates systématiques', 'Confirmer castration biologique (E2 mesuré)'],
  },
  // ── THÉRAPIES CIBLÉES ────────────────────────────────────────────────────────
  {
    id: 'evero',
    name: 'Évérolimus',
    brandName: 'Afinitor',
    class: 'cible',
    route: 'PO',
    dose: '10 mg/j en continu',
    schedule: 'Associé à Exémestane 25 mg/j · Jusqu\'à progression',
    indication: 'RH+/HER2- MBC après récidive sous NSAI (BOLERO-2 — PFS HR 0,43)',
    monitoring: ['Mucite (très fréquente — grade 1-2 : bains de bouche) ', 'Pneumopathie interstitielle non-infectieuse (TDM si toux/dyspnée)', 'Glycémie et HbA1c (diabète fréquent)', 'Bilan lipidique (triglycérides, cholestérol)', 'NFS (cytopénies)'],
    cautions: ['Mucite stomatite grade ≥ 3 : réduire à 5 mg/j', 'Pneumopathie : pause + corticoïdes si confirmée', 'Interactions CYP3A4 nombreuses (inhibiteurs doublent exposition)', 'Risque infectieux accru (immunosuppresseur)', 'Cicatrisation altérée — arrêter avant chirurgie'],
  },
  {
    id: 'alpel',
    name: 'Alpelisib',
    brandName: 'Piqray',
    class: 'cible',
    route: 'PO',
    dose: '300 mg/j + Fulvestrant 500 mg',
    schedule: 'Continu · PIK3CA muté (tissu ou cfDNA)',
    indication: 'RH+/HER2- MBC PIK3CA muté après CDK4/6i (SOLAR-1) · cfDNA BYLieve',
    monitoring: ['Glycémie à jeun (et postprandiale) — TOUTES LES SEMAINES le 1er mois puis mensuel', 'HbA1c baseline', 'Créatinine (SJS/TEN cutané — chercher rash)', 'NFS, bilan hépatique'],
    cautions: ['HYPERGLYCÉMIE SÉVÈRE fréquente — Metformine prophylactique si glycémie normale à baseline', 'Réduire à 250 mg si hyperglycémie grade 3 (> 13,9 mmol/L)', 'Rash cutané (éruption maculopapuleuse) — antihistaminiques', 'SJS/TEN rare mais grave — arrêt immédiat si bulleux', 'Diarrhée, nausées fréquentes'],
  },
  {
    id: 'sacitu',
    name: 'Sacituzumab govitecan',
    brandName: 'Trodelvy',
    class: 'cible',
    route: 'IV',
    dose: '10 mg/kg J1, J8',
    schedule: 'J1, J8 q3sem · Jusqu\'à progression',
    indication: 'TNBC MBC ≥ 2 lignes (ASCENT OS HR 0,48) · RH+/HER2-Low MBC (TROPiCS-02)',
    monitoring: ['NFS (neutropénie grade 3-4 — G-CSF prophylactique recommandé)', 'Diarrhée (grade 3-4 fréquente — Lopéramide précoce)', 'Réactions perfusion', 'Génotypage UGT1A1*28 si disponible'],
    cautions: ['Neutropénie sévère — G-CSF primaire recommandé (filgrastim)', 'Diarrhée précoce : Atropine prophylactique · Tardive : Lopéramide', 'Hypersensibilité perf — prémédication (antihistaminiques, corticoïdes)', 'Réduire si UGT1A1*28 homozygote (métabolisme SN-38 ralenti)'],
  },
  {
    id: 'zol',
    name: 'Acide Zolédronique',
    brandName: 'Zometa',
    class: 'cible',
    route: 'IV',
    dose: '4 mg IV en 15 min',
    schedule: 'MO : q4sem × 12 puis q12 sem · Adjuvant : q6 mois × 3-5 ans',
    indication: 'Métastases osseuses (SRE) · Adjuvant postménopause (AZURE OS HR 0,74)',
    monitoring: ['Créatinine avant chaque injection (CI si DFG < 30 mL/min)', 'Bilan dentaire obligatoire avant traitement et /6 mois (ONJ)', 'Calcémie + Phosphorémie', 'Bilan phosphocalcique (hypocalcémie post-injection)'],
    cautions: ['EXAMEN DENTAIRE OBLIGATOIRE avant traitement · Pas d\'implant, pas de chirurgie dentaire invasive sous traitement', 'ONJ (ostéonécrose de la mâchoire) — urgence dentaire spécialisée', 'Syndrome pseudogrippal J1-3 (fièvre, myalgies) — traitement : Paracétamol · Surtout 1ère injection', 'Hypocalcémie : supplémenter Ca2+ + Vit D avant CHAQUE injection'],
  },
  {
    id: 'denos',
    name: 'Dénosumab',
    brandName: 'Xgeva (MO) / Prolia (ostéoporose)',
    class: 'cible',
    route: 'SC',
    dose: 'Xgeva 120 mg SC q4sem (MO) · Prolia 60 mg SC q6 mois (prévention)',
    schedule: 'Mensuel (Xgeva) · Semestriel (Prolia)',
    indication: 'Métastases osseuses (SRE) supérieur à Zometa (STUDY 20050136) · Prévention ostéoporose sous IA',
    monitoring: ['Calcémie (hypocalcémie fréquente — surveiller ++) · Ca2+ + Mg2+ + Ph', 'Bilan dentaire /6 mois (ONJ)', 'Pas d\'ajustement rénal requis (≠ Zometa)'],
    cautions: ['HYPOCALCÉMIE SÉVÈRE — supplémenter Ca2+ 500-1000 mg/j + Vit D 400-800 UI/j systématiquement', 'ONJ : même risque que Zolédronate — soins dentaires préventifs', 'Rebond après arrêt (SRE accrus) — ne pas arrêter brutalement', 'Pas de CI rénale (contrairement Zometa)'],
  },
];


function RouteChip({ route }: { route: DrugEntry['route'] }) {
  const bg = route === 'IV' ? '#0EA5E920' : route === 'PO' ? '#16A34A20' : route === 'SC' ? '#F59E0B20' : '#D64E7B20';
  const tc = route === 'IV' ? '#0369A1' : route === 'PO' ? '#16A34A' : route === 'SC' ? '#B45309' : '#BE185D';
  return (
    <View style={[s.routeChip, { backgroundColor: bg }]}>
      <Text style={[s.routeChipTxt, { color: tc, fontFamily: 'Inter-Bold' }]}>{route}</Text>
    </View>
  );
}

function DrugCard({ drug }: { drug: DrugEntry }) {
  const [open, setOpen] = useState(false);
  const colors = useColors();
  const { t } = useLanguage();
  const ac = CLASS_COLORS[drug.class];
  const CLASS_LABELS: Record<DrugClass, string> = {
    chimio: t('toolScreens.classChem'),
    'anti-her2': t('toolScreens.classAntiHer2'),
    cdk46: t('toolScreens.classCdk46'),
    parp: t('toolScreens.classParp'),
    immuno: t('toolScreens.classImmuno'),
    ht: t('toolScreens.classHt'),
    cible: t('toolScreens.classCible'),
  };

  return (
    <TouchableOpacity
      style={[s.card, { backgroundColor: colors.card, borderColor: open ? ac + '60' : colors.border }]}
      onPress={() => setOpen(o => !o)}
      activeOpacity={0.85}
    >
      <View style={s.cardHeader}>
        <View style={[s.classBar, { backgroundColor: ac }]} />
        <View style={{ flex: 1 }}>
          <View style={s.nameRow}>
            <Text style={[s.drugName, { color: colors.text, fontFamily: 'Inter-Bold' }]}>{drug.name}</Text>
            <RouteChip route={drug.route} />
          </View>
          <Text style={[s.brandName, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{drug.brandName}</Text>
          <View style={[s.classTag, { backgroundColor: ac + '18' }]}>
            <Text style={[s.classTagTxt, { color: ac, fontFamily: 'Inter-SemiBold' }]}>{CLASS_LABELS[drug.class]}</Text>
          </View>
        </View>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={16} color={colors.mutedForeground} style={{ marginLeft: 4 }} />
      </View>

      {!open && (
        <Text style={[s.dosePreview, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]} numberOfLines={1}>
          {drug.dose}
        </Text>
      )}

      {open && (
        <View style={[s.detail, { borderTopColor: colors.border }]}>
          <Row label="Dose" value={drug.dose} ac={ac} colors={colors} />
          <Row label="Rythme" value={drug.schedule} ac={ac} colors={colors} />
          <Row label="Indication" value={drug.indication} ac={ac} colors={colors} />

          <View style={s.section}>
            <Text style={[s.sectionLabel, { color: ac, fontFamily: 'Inter-SemiBold' }]}>
              <Ionicons name="eye-outline" size={11} color={ac} /> Surveillance
            </Text>
            {drug.monitoring.map((m, i) => (
              <View key={i} style={s.bullet}>
                <View style={[s.dot, { backgroundColor: ac }]} />
                <Text style={[s.bulletTxt, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{m}</Text>
              </View>
            ))}
          </View>

          <View style={[s.section, s.cautionBox, { backgroundColor: '#EF444410', borderColor: '#EF444430' }]}>
            <Text style={[s.sectionLabel, { color: '#DC2626', fontFamily: 'Inter-SemiBold' }]}>
              <Ionicons name="warning-outline" size={11} color="#DC2626" /> Points clés / Précautions
            </Text>
            {drug.cautions.map((c, i) => (
              <View key={i} style={s.bullet}>
                <View style={[s.dot, { backgroundColor: '#DC2626' }]} />
                <Text style={[s.bulletTxt, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{c}</Text>
              </View>
            ))}
          </View>
        </View>
      )}
    </TouchableOpacity>
  );
}

function Row({ label, value, ac, colors }: { label: string; value: string; ac: string; colors: ReturnType<typeof useColors> }) {
  return (
    <View style={s.row}>
      <Text style={[s.rowLabel, { color: ac, fontFamily: 'Inter-SemiBold' }]}>{label}</Text>
      <Text style={[s.rowValue, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{value}</Text>
    </View>
  );
}

export default function DrugDosesScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<DrugClass | 'all'>('all');

  const DRUGS = useMemo(() => buildDrugs(t), [t]);

  const FILTERS: { key: DrugClass | 'all'; label: string }[] = [
    { key: 'all', label: t('toolScreens.filterAll') },
    { key: 'chimio', label: t('toolScreens.filterChimio') },
    { key: 'anti-her2', label: t('toolScreens.filterAntiHer2') },
    { key: 'cdk46', label: t('toolScreens.filterCdk46') },
    { key: 'parp', label: t('toolScreens.filterParp') },
    { key: 'immuno', label: t('toolScreens.filterImmuno') },
    { key: 'ht', label: t('toolScreens.filterHT') },
    { key: 'cible', label: t('toolScreens.filterCible') },
  ];

  const classLabels: Record<DrugClass, string> = {
    chimio: t('toolScreens.classChem'),
    'anti-her2': t('toolScreens.classAntiHer2'),
    cdk46: t('toolScreens.classCdk46'),
    parp: t('toolScreens.classParp'),
    immuno: t('toolScreens.classImmuno'),
    ht: t('toolScreens.classHt'),
    cible: t('toolScreens.classCible'),
  };

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return DRUGS.filter(d => {
      if (activeFilter !== 'all' && d.class !== activeFilter) return false;
      if (!q) return true;
      return (
        d.name.toLowerCase().includes(q) ||
        d.brandName.toLowerCase().includes(q) ||
        d.indication.toLowerCase().includes(q) ||
        d.dose.toLowerCase().includes(q) ||
        classLabels[d.class].toLowerCase().includes(q)
      );
    });
  }, [query, activeFilter, classLabels, DRUGS]);

  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <View style={[s.topBar, { paddingTop: insets.top + 8, backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        <Text style={[s.title, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
          {t('nav.drugDoses')}
        </Text>
        <Text style={[s.subtitle, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          {DRUGS.length} {t('toolScreens.drugDosesSub')}
        </Text>
        <View style={[s.searchBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Ionicons name="search-outline" size={16} color={colors.mutedForeground} style={{ marginRight: 8 }} />
          <TextInput
            style={[s.searchInput, { color: colors.text, fontFamily: 'Inter-Regular' }]}
            placeholder={t('toolScreens.searchDrugPlaceholder')}
            placeholderTextColor={colors.mutedForeground}
            value={query}
            onChangeText={setQuery}
            returnKeyType="search"
            autoCapitalize="none"
            autoCorrect={false}
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Ionicons name="close-circle" size={16} color={colors.mutedForeground} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={[s.filterBar, { borderBottomColor: colors.border }]}
        contentContainerStyle={{ paddingHorizontal: 14, paddingVertical: 10 }}
      >
        {FILTERS.map(f => {
          const isActive = activeFilter === f.key;
          const ac = f.key === 'all' ? colors.primary : CLASS_COLORS[f.key as DrugClass];
          return (
            <TouchableOpacity
              key={f.key}
              style={[s.filterPill, { backgroundColor: isActive ? ac : ac + '18', borderColor: isActive ? ac : 'transparent' }]}
              onPress={() => setActiveFilter(f.key as DrugClass | 'all')}
            >
              <Text style={[s.filterPillTxt, { color: isActive ? '#fff' : ac, fontFamily: isActive ? 'Inter-SemiBold' : 'Inter-Medium' }]}>
                {f.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={[s.list, { paddingBottom: insets.bottom + 20 }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {filtered.length === 0 ? (
          <View style={s.empty}>
            <Ionicons name="search-outline" size={32} color={colors.mutedForeground} />
            <Text style={[s.emptyTxt, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('toolScreens.noResultsFor')} « {query} »
            </Text>
          </View>
        ) : (
          filtered.map(drug => <DrugCard key={drug.id} drug={drug} />)
        )}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 },
  topBar: {
    paddingHorizontal: 16,
    paddingBottom: 10,
    borderBottomWidth: 1,
  },
  title: { fontSize: 20, marginBottom: 2 },
  subtitle: { fontSize: 11, marginBottom: 10 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: Platform.OS === 'ios' ? 10 : 6,
  },
  searchInput: { flex: 1, fontSize: 14 },
  filterBar: { flexGrow: 0, borderBottomWidth: 1 },
  filterPill: {
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginRight: 8,
    borderWidth: 1.5,
  },
  filterPillTxt: { fontSize: 13 },
  list: { padding: 14 },
  card: {
    borderRadius: 12,
    borderWidth: 1.5,
    marginBottom: 10,
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 12,
  },
  classBar: { width: 4, borderRadius: 2, marginRight: 10, marginTop: 2, alignSelf: 'stretch', minHeight: 36 },
  nameRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 2 },
  drugName: { fontSize: 15, flex: 1, marginRight: 8 },
  brandName: { fontSize: 12, marginBottom: 5 },
  classTag: { borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3, alignSelf: 'flex-start' },
  classTagTxt: { fontSize: 11 },
  routeChip: { borderRadius: 5, paddingHorizontal: 6, paddingVertical: 2 },
  routeChipTxt: { fontSize: 11 },
  dosePreview: { fontSize: 12, paddingHorizontal: 12, paddingBottom: 10, paddingLeft: 26, marginTop: -4 },
  detail: { borderTopWidth: 1, paddingHorizontal: 12, paddingTop: 10, paddingBottom: 12 },
  row: { marginBottom: 8 },
  rowLabel: { fontSize: 11, marginBottom: 2 },
  rowValue: { fontSize: 13, lineHeight: 19 },
  section: { marginTop: 10 },
  sectionLabel: { fontSize: 11, marginBottom: 6 },
  bullet: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 5 },
  dot: { width: 5, height: 5, borderRadius: 3, marginTop: 6, marginRight: 8, flexShrink: 0 },
  bulletTxt: { fontSize: 12.5, lineHeight: 18, flex: 1 },
  cautionBox: { borderRadius: 8, borderWidth: 1, padding: 10 },
  empty: { alignItems: 'center', paddingTop: 60 },
  emptyTxt: { fontSize: 14, marginTop: 12 },
});
