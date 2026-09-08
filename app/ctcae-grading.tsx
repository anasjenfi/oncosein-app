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

type ToxCategory = 'hemato' | 'digestif' | 'cardio' | 'neuro' | 'cutane' | 'pulmo' | 'immuno' | 'hepato' | 'metabo';

type Grade = {
  desc: string;
  mgmt: string;
};

type ToxEntry = {
  id: string;
  name: string;
  category: ToxCategory;
  icon: string;
  agents: string;
  grades: { g1: Grade; g2: Grade; g3: Grade; g4: Grade };
  doseReductions?: { drug: string; levels: string[] }[];
};

const CAT_COLORS: Record<ToxCategory, string> = {
  hemato: '#DC2626',
  digestif: '#B45309',
  cardio: '#BE185D',
  neuro: '#7C3AED',
  cutane: '#0EA5E9',
  pulmo: '#0891B2',
  immuno: '#D946EF',
  hepato: '#92400E',
  metabo: '#16A34A',
};

const CAT_ICONS: Record<ToxCategory, string> = {
  hemato: 'water-outline',
  digestif: 'medkit-outline',
  cardio: 'heart-outline',
  neuro: 'flash-outline',
  cutane: 'body-outline',
  pulmo: 'cloud-outline',
  immuno: 'shield-outline',
  hepato: 'flask-outline',
  metabo: 'stats-chart-outline',
};

const GRADE_COLORS = ['#16A34A', '#F59E0B', '#EA580C', '#DC2626'];
const GRADE_BG = ['#16A34A18', '#F59E0B18', '#EA580C18', '#DC262618'];
const GRADE_LABELS = ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4'];

const TOXICITIES: ToxEntry[] = [
  // ── HÉMATOLOGIE ─────────────────────────────────────────────────────────────
  {
    id: 'neutro',
    name: 'Neutropénie — Neutrophil count decreased',
    category: 'hemato',
    icon: 'water-outline',
    agents: 'Chimio · T-DM1 · CDK4/6i · Sacituzumab · Olaparib · Talazoparib',
    grades: {
      g1: { desc: 'ANC <1 500 – 1 000/mm³ ; <1,5 – 1,0 × 10⁹/L (CTCAE v6)', mgmt: 'Continuer traitement · Aucune modification · Surveillance NFS' },
      g2: { desc: 'ANC <1 000 – 500/mm³ ; <1,0 – 0,5 × 10⁹/L (CTCAE v6)', mgmt: 'Continuer traitement · Envisager G-CSF secondaire · Surveillance rapprochée NFS' },
      g3: { desc: 'ANC <500 – 100/mm³ ; <0,5 – 0,1 × 10⁹/L (CTCAE v6)', mgmt: 'Différer cycle si PNN < 1 G/L au J1 · G-CSF thérapeutique · Réduire dose si récidive grade 3-4' },
      g4: { desc: 'ANC <100/mm³ ; <0,1 × 10⁹/L (CTCAE v6) — Neutropénie sévère ou fébrile (T° > 38,3°C)', mgmt: 'URGENCE : Hospitalisation si fébrile · Antibiothérapie empirique large spectre · G-CSF immédiat · Réduction dose cycle suivant · Envisager prophylaxie G-CSF primaire' },
    },
    doseReductions: [
      { drug: 'Palbociclib', levels: ['125 mg → 100 mg → 75 mg · Arrêt si grade 4 récidivant'] },
      { drug: 'Ribociclib', levels: ['600 mg → 400 mg → 200 mg · J8 : reporter si PNN < 0,5 G/L'] },
      { drug: 'Abemaciclib', levels: ['150 mg 2×/j → 100 mg 2×/j → 50 mg 2×/j · ≤ 3 réductions'] },
      { drug: 'T-DM1', levels: ['3,6 mg/kg → 3,0 mg/kg → 2,4 mg/kg · Arrêt si grade 4'] },
      { drug: 'Éribuline', levels: ['1,23 mg/m² → 0,97 mg/m² → 0,62 mg/m²'] },
    ],
  },
  {
    id: 'anemie',
    name: 'Anémie — Anemia',
    category: 'hemato',
    icon: 'water-outline',
    agents: 'Olaparib · Talazoparib · Chimio · T-DM1 · Sacituzumab',
    grades: {
      g1: { desc: 'Hgb <LLN – 10,0 g/dL ; <LLN – 6,2 mmol/L ; <LLN – 100 g/L (CTCAE v6)', mgmt: 'Continuer · Surveillance mensuelle · Supplémentation en fer si carence' },
      g2: { desc: 'Hgb <10,0 – 8,0 g/dL ; <6,2 – 4,9 mmol/L ; <100 – 80 g/L (CTCAE v6)', mgmt: 'EPO si éligible · Transfusion si symptômes · Différer si symptomatique important · Bilan étiologique (fer, folates, B12)' },
      g3: { desc: 'Hgb <8,0 g/dL ; <4,9 mmol/L ; <80 g/L ; transfusion indiquée (CTCAE v6)', mgmt: 'Transfusion CGR · Pause traitement jusqu\'à Hb ≥ 8 g/dL · Réduire dose PARP inhibiteur (Olaparib : 300 → 250 mg 2×/j · Talazoparib : 1 → 0,75 mg/j)' },
      g4: { desc: 'Conséquences menaçant le pronostic vital ; intervention urgente indiquée (CTCAE v6)', mgmt: 'Transfusion urgente · Arrêt traitement temporaire · Réduction dose obligatoire à reprise · Avis hématologique' },
    },
    doseReductions: [
      { drug: 'Olaparib', levels: ['300 mg 2×/j → 250 mg 2×/j → 200 mg 2×/j · Arrêt si grade 4 récidivant'] },
      { drug: 'Talazoparib', levels: ['1,0 mg/j → 0,75 mg/j → 0,5 mg/j'] },
    ],
  },
  {
    id: 'thrombo',
    name: 'Thrombopénie — Thrombocytopenia',
    category: 'hemato',
    icon: 'water-outline',
    agents: 'T-DM1 · Gemcitabine · Carboplatine · Éribuline · Chimio',
    grades: {
      g1: { desc: 'Plaquettes <LLN – 75 000/mm³ ; <LLN – 75,0 × 10⁹/L (CTCAE v6)', mgmt: 'Continuer · Éviter AINS et aspirine · Surveillance NFS' },
      g2: { desc: 'Plaquettes <75 000 – 50 000/mm³ ; <75,0 – 50,0 × 10⁹/L (CTCAE v6)', mgmt: 'Continuer sauf si hémorragie · Éviter gestes invasifs · Réduire si T-DM1 (→ 3,0 mg/kg)' },
      g3: { desc: 'Plaquettes <50 000 – 10 000/mm³ ; <50,0 – 10,0 × 10⁹/L ; transfusion indiquée (CTCAE v6)', mgmt: 'Pause traitement · Transfusion si < 20 G/L ou hémorragie · T-DM1 : 3,6 → 3,0 mg/kg à reprise' },
      g4: { desc: 'Plaquettes <10 000/mm³ ; <10,0 × 10⁹/L ; conséquences menaçant le pronostic vital ; intervention urgente indiquée (CTCAE v6)', mgmt: 'Pause obligatoire · Transfusion plaquettaire · T-DM1 : réduire à 2,4 mg/kg (3ème épisode : arrêt)' },
    },
    doseReductions: [
      { drug: 'T-DM1', levels: ['Grade 3 : 3,6 → 3,0 mg/kg · Grade 4 ou récidive gr3 : 3,0 → 2,4 mg/kg · 2ème grade 4 : ARRÊT DÉFINITIF'] },
      { drug: 'Gemcitabine J8', levels: ['Plq 50–100 G/L : 75 % dose · < 50 G/L : reporter'] },
    ],
  },
  // ── DIGESTIF ─────────────────────────────────────────────────────────────────
  {
    id: 'diarrhee',
    name: 'Diarrhée — Diarrhea',
    category: 'digestif',
    icon: 'medkit-outline',
    agents: 'Capécitabine · Lapatinib · Tucatinib · Nératinib · Abemaciclib · Sacituzumab · Alpelisib',
    grades: {
      g1: { desc: 'Changement de consistance ou fréquence des selles (CTCAE v6)', mgmt: 'Régime sans résidu · Hydratation orale ++ · Lopéramide 4 mg dose de charge puis 2 mg après chaque selle molle (max 16 mg/j)' },
      g2: { desc: '+4 à 6 selles/j vs baseline ; augmentation modérée de stomie ; limitant les activités instrumentales (CTCAE v6)', mgmt: 'Lopéramide + Hydratation IV si nécessaire · Réduire dose si persistant > 48h sous traitement · Différer si déshydraté · Bilan ionique' },
      g3: { desc: '≥ 7 selles/j vs baseline ; hospitalisation ; IV requise ; limitant les soins personnels (CTCAE v6)', mgmt: 'Pause traitement · Hospitalisation si déshydratation · Lopéramide + Octréotide si réfractaire · Électrolytes IV · Reprendre à dose réduite après résolution ≤ grade 1' },
      g4: { desc: 'Conséquences menaçant le pronostic vital ; intervention urgente indiquée (CTCAE v6)', mgmt: 'URGENCE — Hospitalisation USC/réanimation · Réhydratation IV intensive · Octréotide 100-150 μg SC/IV 3×/j · Arrêt définitif si Nératinib · Réduction dose majeure ou arrêt selon agent' },
    },
    doseReductions: [
      { drug: 'Capécitabine', levels: ['1 250 mg/m² → 1 000 mg/m² → 825 mg/m² · 3ème grade 3 : ARRÊT'] },
      { drug: 'Nératinib', levels: ['Grade ≥ 3 persistant > 5j : 240 → 200 → 160 mg/j · Grade 4 : ARRÊT'] },
      { drug: 'Abemaciclib', levels: ['150 mg 2×/j → 100 mg → 50 mg 2×/j · Grade 3 résolu < 24h : continuer'] },
      { drug: 'Lapatinib + Cape', levels: ['Lapat : 1 250 → 1 000 mg/j · Cape : voir réduction standard'] },
      { drug: 'Sacituzumab govitecan', levels: ['Diarrhée tardive grade ≥ 3 : 10 → 7,5 → 5 mg/kg'] },
    ],
  },
  {
    id: 'mucite',
    name: 'Mucite / Stomatite — Mucositis oral',
    category: 'digestif',
    icon: 'medkit-outline',
    agents: 'Évérolimus · Capécitabine · Méthotrexate · 5-FU · Doxorubicine',
    grades: {
      g1: { desc: 'Asymptomatique ou symptômes légers ; intervention non indiquée (CTCAE v6)', mgmt: 'Bains de bouche alcalins (bicarbonate 1,4 %) 4-6×/j · Hygiène dentaire douce · Éviter alcool/tabac/aliments épicés' },
      g2: { desc: 'Douleur modérée ou ulcère n\'interférant pas avec l\'ingestion orale ; régime modifié indiqué (CTCAE v6)', mgmt: 'Bains de bouche corticoïdes (Prednisolone, Dexaméthasone) · Antalgiques locaux · Alimentation mixée · Évérolimus : réduire 10 → 5 mg/j' },
      g3: { desc: 'Douleur sévère ; interférant avec l\'ingestion orale (CTCAE v6)', mgmt: 'Pause traitement · Support nutritionnel (entéral/parentéral) · Antalgiques systémiques (palier 2-3) · Traitement antifongique si surinfection Candida · Aciclovir si herpès · Reprendre à dose réduite' },
      g4: { desc: 'Conséquences menaçant le pronostic vital ; nécrose tissulaire (CTCAE v6)', mgmt: 'ARRÊT traitement · Hospitalisation · Nutrition parentérale · Antalgiques IV · Avis spécialisé stomatologie · Évérolimus : ARRÊT DÉFINITIF' },
    },
    doseReductions: [
      { drug: 'Évérolimus', levels: ['Grade 2 : 10 → 5 mg/j · Grade 3 : pause → reprendre 5 mg/j · Grade 4 : ARRÊT'] },
      { drug: 'Capécitabine', levels: ['1 250 mg/m² → 1 000 mg/m² → 825 mg/m² (idem diarrhée)'] },
    ],
  },
  {
    id: 'nausees',
    name: 'Nausées / Vomissements — Nausea & Vomiting',
    category: 'digestif',
    icon: 'medkit-outline',
    agents: 'Chimio hautement émétisante · T-DXd · Olaparib · Talazoparib · Capécitabine',
    grades: {
      g1: { desc: 'Nausée : perte d\'appétit sans modification habitudes ; Vomissement : intervention non indiquée (CTCAE v6)', mgmt: 'Métoclopramide 10 mg 3×/j ou Dompéridone · Repas fractionnés · Alimentation froide ou tiède (moins émétisante)' },
      g2: { desc: 'Nausée : apport oral diminué sans perte de poids significative ; Vomissement : hydratation IV ambulatoire ; intervention médicale (CTCAE v6)', mgmt: 'Ondansétron 8 mg 2×/j ou Granisétron · Métoclopramide · Corticoïdes si Chimio · Envisager Aprépitant (NK1) si réfractaire' },
      g3: { desc: 'Nausée : apport oral insuffisant ; nutrition IV ou sonde ; Vomissement : nutrition entérale/TPN ; hospitalisation (CTCAE v6)', mgmt: 'Pause traitement si persistant · Réhydratation IV · Triple antiémèse : 5-HT3 + NK1 (Aprépitant) + Dexaméthasone · T-DXd : réduire à 4,4 mg/kg si grade 3 récidivant' },
      g4: { desc: 'Conséquences menaçant le pronostic vital ; déshydratation sévère (CTCAE v6)', mgmt: 'Hospitalisation · IV obligatoire · Réévaluer indication thérapeutique · Réduction dose ou arrêt selon agent' },
    },
    doseReductions: [
      { drug: 'T-DXd', levels: ['Grade 3-4 persistant : 5,4 → 4,4 → 3,2 mg/kg · 3ème épisode gr4 : ARRÊT'] },
      { drug: 'Olaparib/Talazoparib', levels: ['Envisager réduction 1 niveau si nausées grade 3 persistantes > 7j'] },
    ],
  },
  // ── CARDIOLOGIE ───────────────────────────────────────────────────────────────
  {
    id: 'lvef',
    name: 'Dysfonction cardiaque (LVEF) — Left ventricular dysfunction / Heart failure',
    category: 'cardio',
    icon: 'heart-outline',
    agents: 'Trastuzumab · Pertuzumab · T-DM1 · T-DXd · Doxorubicine · Épirubicine · Ribociclib',
    grades: {
      g1: { desc: 'LVEF ≥50 % avec déclin relatif GLS >15 % ou nouvelle élévation biomarqueurs cardiaques (CTCAE v6 — LV dysfunction)', mgmt: 'Continuer traitement · Répéter ECHO dans 4-6 semaines · Optimiser facteurs de risque cardiovasculaires' },
      g2: { desc: 'LVEF 40-49 % avec déclin relatif GLS >15 % ou élévation biomarqueurs ; nouvelle baisse ≥10 pts (CTCAE v6)', mgmt: 'PAUSE Trastuzumab/T-DM1 · Référer cardio-oncologue · Traitement cardioprotecteur (IEC/Bêtabloquant) · Répéter ECHO à 4-6 sem · Reprendre si LVEF ≥ 50 % et baisse < 10 pts' },
      g3: { desc: 'Nouvelle LVEF <40 % ; insuffisance cardiaque symptomatique ; hospitalisation (CTCAE v6 — Heart failure G3)', mgmt: 'ARRÊT anti-HER2 · Référer cardiologie urgence · Traitement de l\'IC (IEC + Bêtabloquant + diurétique) · Anthracyclines : ARRÊT DÉFINITIF · Anti-HER2 : reprendre si récupération et discussion RCP' },
      g4: { desc: 'IC réfractaire ; inotropes/support circulatoire/transplantation ; conséquences menaçant le pronostic vital (CTCAE v6)', mgmt: 'ARRÊT DÉFINITIF de tout cardiotoxique · Hospitalisation · Cardiologie urgente · Discuter RCP pour balance bénéfice/risque' },
    },
    doseReductions: [
      { drug: 'Trastuzumab', levels: ['Pause si LVEF < 45 % ou baisse ≥ 10 pts sous LLN · Reprendre si LVEF ≥ 50 % à 4 sem · 3ème épisode : ARRÊT DÉFINITIF'] },
      { drug: 'Anthracyclines (Doxo)', levels: ['Dose cumulative ≤ 360 mg/m² (Doxorubicine) · ARRÊT définitif si LVEF < 45 %'] },
      { drug: 'Anthracyclines (Épirubicine)', levels: ['Dose cumulative ≤ 900 mg/m² · ARRÊT définitif si LVEF < 45 %'] },
    ],
  },
  {
    id: 'qtc',
    name: 'Allongement QTc — Electrocardiogram QT corrected interval prolonged',
    category: 'cardio',
    icon: 'pulse-outline',
    agents: 'Ribociclib · Lapatinib · Éribuline · Ondansétron · Haloperidol (co-prescriptions)',
    grades: {
      g1: { desc: 'QTc moyen 450–480 ms (CTCAE v6)', mgmt: 'Continuer avec surveillance ECG rapprochée (J14 puis J1 cycle 2) · Corriger K+ (> 4,0 mEq/L) et Mg2+ (> 0,85 mmol/L)' },
      g2: { desc: 'QTc moyen 481–500 ms (CTCAE v6)', mgmt: 'PAUSE Ribociclib · Corriger électrolytes · Réviser co-médications allongeant QTc · Répéter ECG · Reprendre à dose réduite si retour ≤ 480 ms' },
      g3: { desc: 'QTc >500 ms ; >60 ms changement vs baseline (CTCAE v6)', mgmt: 'ARRÊT Ribociclib · Corriger électrolytes en urgence · Éliminer torsade de pointes · ECG répété · Si reprise : dose réduite 600→400→200 mg/j seulement si retour ≤ 480 ms' },
      g4: { desc: 'Torsade de pointes ; tachycardie ventriculaire polymorphe ; conséquences menaçant le pronostic vital (CTCAE v6)', mgmt: 'ARRÊT DÉFINITIF · Réanimation si nécessaire (Sulfate de magnésium IV · Défibrillation) · Cardiologue urgence · Ne pas reprendre' },
    },
    doseReductions: [
      { drug: 'Ribociclib', levels: ['QTcF 481-500 ms : pause → reprendre 600 mg · 2ème épisode : 400 mg · 3ème épisode : 200 mg · QTcF > 500 ms : ARRÊT'] },
    ],
  },
  // ── NEUROLOGIE ────────────────────────────────────────────────────────────────
  {
    id: 'neuro-peri',
    name: 'Neuropathie Périphérique — Peripheral sensory / motor neuropathy',
    category: 'neuro',
    icon: 'flash-outline',
    agents: 'Paclitaxel · Docétaxel · Vinorelbine · Éribuline · Capécitabine (modérée)',
    grades: {
      g1: { desc: 'Symptômes légers ; observations cliniques/diagnostiques uniquement ; intervention non indiquée (CTCAE v6)', mgmt: 'Continuer · Surveillance à chaque cycle · Bilan neurologique de référence · Supplémentation B6 et B12 si carence' },
      g2: { desc: 'Symptômes modérés ; limitant les activités instrumentales ; impact modéré sur activité quotidienne (CTCAE v6)', mgmt: 'Réduire dose paclitaxel hebdo (80 → 65 mg/m²) · Duloxétine 30→60 mg/j (douleur neuropathique) · Gabapentine si douleur nocturne · Réévaluer à chaque cycle' },
      g3: { desc: 'Symptômes sévères ; limitant les soins personnels ; impact sévère sur activité quotidienne (CTCAE v6)', mgmt: 'Réduire dose ou différer cycle · Éribuline : réduire 1,23 → 0,97 mg/m² · Paclitaxel hebdo : 65 mg/m² ou arrêt temporaire · Traitement neuropathique : Duloxétine + Gabapentine + Prégabaline' },
      g4: { desc: 'Conséquences menaçant le pronostic vital ; intervention urgente indiquée (CTCAE v6)', mgmt: 'ARRÊT traitement causal · Avis neurologique · Rééducation · Évaluation réversibilité avant toute reprise' },
    },
    doseReductions: [
      { drug: 'Paclitaxel hebdo', levels: ['80 mg/m² → 65 mg/m² → 55 mg/m² · Grade 3 : arrêt temporaire'] },
      { drug: 'Éribuline', levels: ['Grade 3 : 1,23 → 0,97 mg/m² · Grade 3 récidivant : 0,97 → 0,62 mg/m²'] },
      { drug: 'Vinorelbine', levels: ['Grade 3 : 25 → 20 mg/m²/sem · Grade 4 : ARRÊT'] },
    ],
  },
  // ── CUTANÉ ────────────────────────────────────────────────────────────────────
  {
    id: 'hfs',
    name: 'Syndrome Main-Pied (HFS) — Palmar-plantar erythrodysesthesia syndrome',
    category: 'cutane',
    icon: 'body-outline',
    agents: 'Capécitabine · 5-FU · Sacituzumab · Éribuline (rare)',
    grades: {
      g1: { desc: 'Changements cutanés minimaux (érythème, œdème, hyperkératose) sans douleur (CTCAE v6)', mgmt: 'Continuer traitement · Crème émolliente riche (Dexpanthénol, Urée 10-20 %) 2-3×/j · Éviter friction, chaleur, chaussures serrées · Protéger avec chaussettes de coton' },
      g2: { desc: 'Changements cutanés (desquamation, cloques, saignement, fissures, œdème, hyperkératose) avec douleur ; limitant les activités instrumentales (CTCAE v6)', mgmt: 'Réduire dose (Capécitabine → 1 000 mg/m² 2×/j) · Pause si persistant > 7j · Crème kératolytique (Urée 30-40 % zones hyperkératosiques) · Analgésiques (Paracétamol) · Reprendre après résolution ≤ grade 1' },
      g3: { desc: 'Changements cutanés sévères (desquamation, cloques, saignement, fissures, œdème, hyperkératose) avec douleur ; limitant les soins personnels ; impact sévère sur activité quotidienne (CTCAE v6)', mgmt: 'PAUSE obligatoire · Réduire 2 paliers à reprise · Antalgiques palier 2-3 · Pansements gras · Avis dermatologique · 3ème épisode grade 3 : ARRÊT DÉFINITIF Capécitabine' },
      g4: { desc: 'Conséquences menaçant le pronostic vital ; intervention urgente indiquée (CTCAE v6)', mgmt: 'ARRÊT DÉFINITIF · Prise en charge plaie · Antibiothérapie si surinfection · Ne jamais reprendre' },
    },
    doseReductions: [
      { drug: 'Capécitabine', levels: ['1 250 mg/m² → 1 000 mg/m² → 825 mg/m² (grade 2 récidivant = grade 3)'] },
    ],
  },
  {
    id: 'rash',
    name: 'Rash / Éruption cutanée — Rash maculo-papular',
    category: 'cutane',
    icon: 'body-outline',
    agents: 'Alpelisib · CDK4/6i · Lapatinib · Évérolimus · Pembrolizumab (irAE)',
    grades: {
      g1: { desc: 'Asymptomatique (CTCAE v6)', mgmt: 'Continuer traitement · Émollients · Antihistaminiques per os · Éviter exposition solaire (photoprotection SPF50+)' },
      g2: { desc: 'Symptômes légers ; macules/papules ; prurit (CTCAE v6)', mgmt: 'Dermocorticoïdes locaux (classe III-IV) · Antihistaminiques sédatifs (Hydroxyzine) · Continuer si tolérable · Alpelisib : réduire si cutané grade 2 persistant > 2 sem' },
      g3: { desc: 'Macules/papules couvrant >50 % BSA ; symptômes modérés à sévères (CTCAE v6)', mgmt: 'PAUSE traitement · Dermatologue urgence · Corticoïdes systémiques : Prednisone 0,5-1 mg/kg/j · Antihistaminiques · Éliminer SJS/TEN · Alpelisib : ARRÊT si bulleux (SJS suspicion)' },
      g4: { desc: 'Conséquences menaçant le pronostic vital ; intervention urgente indiquée (CTCAE v6)', mgmt: 'ARRÊT DÉFINITIF · Hospitalisation USI/dermatologie · Soins locaux intensifs · Éviter corticoïdes si TEN (controversé) · Immunoglobulines IV pour TEN · Ne jamais réintroduire' },
    },
  },
  // ── PULMONAIRE ────────────────────────────────────────────────────────────────
  {
    id: 'ild',
    name: 'Pneumopathie Interstitielle (ILD) — Pneumonitis',
    category: 'pulmo',
    icon: 'cloud-outline',
    agents: 'T-DXd (FATAL ++) · Évérolimus · Pembrolizumab (irAE) · Sacituzumab',
    grades: {
      g1: { desc: 'Asymptomatique ; observations cliniques/diagnostiques uniquement ; intervention non indiquée (CTCAE v6)', mgmt: 'T-DXd : PAUSE OBLIGATOIRE (même grade 1) · Bilan : TDM thorax, SpO2, EFR, lavage broncho-alvéolaire si doute infectieux · Réévaluer à 3-4 semaines · Reprendre T-DXd uniquement si résolution complète (TDM)' },
      g2: { desc: 'Symptomatique ; intervention médicale indiquée ; limitant les activités instrumentales ; dyspnée d\'effort (CTCAE v6)', mgmt: 'PAUSE traitement · TDM thorax + SpO2 + EFR · Éliminer infection (ECBC, BK, Pneumocystis) · Corticoïdes : Prednisone 1 mg/kg/j × minimum 4 sem puis décroissance progressive · T-DXd : reprise UNIQUEMENT si résolution complète + après discussion RCP' },
      g3: { desc: 'Symptômes sévères ; oxygène indiqué ; limitant les soins personnels (CTCAE v6)', mgmt: 'ARRÊT DÉFINITIF T-DXd (ne jamais reprendre grade 3-4) · Hospitalisation · Corticoïdes haute dose : Méthylprednisolone 1-2 mg/kg/j IV · ECBC + LBA · ATB empirique si doute infectieux · O2 · Avis pneumologie urgence' },
      g4: { desc: 'Compromis respiratoire menaçant le pronostic vital ; intervention urgente (trachéotomie/intubation) (CTCAE v6)', mgmt: 'ARRÊT DÉFINITIF de tous agents responsables · Réanimation · Bolus corticoïdes IV (1 g/j × 3j) · Immunosuppresseurs si réfractaires (Azathioprine, Cyclophosphamide, Rituximab) · Discussion transfert USR/réanimation' },
    },
    doseReductions: [
      { drug: 'T-DXd (CRITIQUE)', levels: ['Grade 1 : PAUSE → reprendre si résolution complète (5,4 mg/kg) · Grade 2 : PAUSE → si résolution : 5,4 → 4,4 mg/kg · Grade 3-4 : ARRÊT DÉFINITIF IRRÉVERSIBLE'] },
      { drug: 'Évérolimus', levels: ['Grade 2 : pause + corticoïdes → reprendre 5 mg/j · Grade 3-4 : ARRÊT DÉFINITIF'] },
    ],
  },
  // ── IMMUNOLOGIE (irAE) ────────────────────────────────────────────────────────
  {
    id: 'irae',
    name: 'Effets Immuno-Médiés (irAE) — Allergic reaction / Infusion related reaction',
    category: 'immuno',
    icon: 'shield-outline',
    agents: 'Pembrolizumab · Atézolizumab (tout ICI)',
    grades: {
      g1: { desc: 'Réaction allergique : intervention systémique non indiquée ; Réaction à perfusion : réaction transitoire légère ; interruption non indiquée (CTCAE v6)', mgmt: 'Continuer immunothérapie · Surveillance renforcée : TSH, T4L, bilan hépatique, glycémie · Traitement symptomatique si nécessaire · Dermocorticoïdes topiques si rash grade 1' },
      g2: { desc: 'Allergique : intervention orale indiquée ; Perfusion : interruption thérapeutique indiquée mais répond à traitement symptomatique ; hospitalisation ≤24h (CTCAE v6)', mgmt: 'PAUSE Pembrolizumab · Prednisone 1-2 mg/kg/j (ou équivalent) jusqu\'à résolution ≤ grade 1 puis décroissance ≥ 4 semaines · Décroissance trop rapide = risque rebond · Reprendre si résolution ≤ grade 1 sous 12 semaines' },
      g3: { desc: 'Allergique : bronchospasme ; hospitalisation pour séquelles cliniques ; IV indiquée ; Perfusion : prolongée non réactive médicamenteusement ; récurrence symptômes ; hospitalisation >24h (CTCAE v6)', mgmt: 'PAUSE Pembrolizumab · Hospitalisation · Méthylprednisolone IV 1-2 mg/kg/j · Avis spécialisé (gastro, pneumo, hépatologie) · Infliximab 5 mg/kg si colite réfractaire corticoïdes (48h) · Mycophénolate mofétil si hépatite réfractaire' },
      g4: { desc: 'Anaphylaxie ; conséquences menaçant le pronostic vital ; intervention urgente indiquée (CTCAE v6)', mgmt: 'ARRÊT DÉFINITIF Pembrolizumab · Hospitalisation USI · Méthylprednisolone IV 500-1000 mg/j × 3-5j · Immunosuppresseurs selon organe atteint · Myocardite : Abatacept ou Rituximab discuté · Encéphalite : IgIV + Mycophénolate' },
    },
    doseReductions: [
      { drug: 'Pembrolizumab', levels: ['Grade 2 : PAUSE – reprendre si résolution ≤ grade 1 sous 12 sem · Grade 3 : PAUSE avec corticoïdes · Grade 4 ou myocardite/encéphalite grade ≥ 3 : ARRÊT DÉFINITIF'] },
    ],
  },
  // ── HÉPATIQUE ────────────────────────────────────────────────────────────────
  {
    id: 'hepato-tox',
    name: 'Hépatotoxicité — AST/ALT increased + Bilirubin increased',
    category: 'hepato',
    icon: 'flask-outline',
    agents: 'T-DM1 · Ribociclib · Alpelisib · Lapatinib · Tucatinib · Nératinib · Pembrolizumab',
    grades: {
      g1: { desc: 'AST/ALT >ULN–3,0×ULN (baseline normal) ; Bilirubine >ULN–1,5×ULN (baseline normal) (CTCAE v6)', mgmt: 'Continuer traitement · Surveillance bilan hépatique dans 2 semaines · Éviter alcool et hépatotoxiques · Rechercher causes alternatives (virus, ischémie)' },
      g2: { desc: 'AST/ALT >3,0–5,0×ULN (baseline normal) ; Bilirubine >1,5–3,0×ULN (baseline normal) (CTCAE v6)', mgmt: 'Maintenir ou réduire dose selon agent · Surveiller /semaine · T-DM1 : continuer si ASAT/ALAT < 5×LLN · Ribociclib : continuer mais surveiller · Tucatinib + Cape : réduire Tucatinib' },
      g3: { desc: 'AST/ALT >5,0–20,0×ULN (baseline normal) ; Bilirubine >3,0–10,0×ULN (baseline normal) (CTCAE v6)', mgmt: 'PAUSE traitement · Contrôle bilan à 48-72h · Bilan hépatique complet + écho · T-DM1 : pause → reprendre si < 5×LLN (2ème grade 3 : réduire) · Ribociclib : pause → reprendre si résolution ≤ grade 1 (2ème : 400 mg → 200 mg)' },
      g4: { desc: 'AST/ALT >20,0×ULN (baseline normal) ; Bilirubine >10,0×ULN (baseline normal) ; conséquences menaçant le pronostic vital ; critère Hy\'s Law (CTCAE v6)', mgmt: 'ARRÊT DÉFINITIF (T-DM1, Ribociclib, Lapatinib, Tucatinib) · Urgence hépatologie · Bilan cause alternative (hépatite virale B/C, auto-immune) · Discuter NAC si insuffisance hépatique aiguë' },
    },
    doseReductions: [
      { drug: 'T-DM1', levels: ['Grade 3 : pause · grade 3 récidivant : 3,6 → 3,0 mg/kg · Grade 4 : ARRÊT'] },
      { drug: 'Ribociclib', levels: ['Grade 3 : pause → 600 mg · 2ème gr3 : 400 mg · 3ème gr3 : 200 mg · Grade 4 : ARRÊT'] },
      { drug: 'Tucatinib', levels: ['Grade 3 : 300 mg → 250 mg · Grade 4 : ARRÊT'] },
    ],
  },
  // ── MÉTABOLIQUE ──────────────────────────────────────────────────────────────
  {
    id: 'hyperglycemie',
    name: 'Hyperglycémie (Alpelisib) — Blood glucose increased',
    category: 'metabo',
    icon: 'stats-chart-outline',
    agents: 'Alpelisib (PRINCIPAL) · Évérolimus · Stéroïdes concomitants',
    grades: {
      g1: { desc: 'Glycémie à jeun 5,6–8,9 mmol/L (1,0–1,6 g/L) ; >ULN–8,9 mmol/L (CTCAE v6)', mgmt: 'Continuer Alpelisib · Régime alimentaire (restriction glucides simples) · Activité physique · Surveiller glycémie /semaine' },
      g2: { desc: 'Glycémie à jeun 8,9–13,9 mmol/L (1,6–2,5 g/L) (CTCAE v6)', mgmt: 'Continuer Alpelisib · DÉMARRER Metformine 500 mg/j → 1 000 mg/j si toléré · Régime strict · Endocrinologue si persistant · Surveiller HbA1c' },
      g3: { desc: 'Glycémie à jeun > 13,9 mmol/L (2,5 g/L) ; > 13,9–27,8 mmol/L ; hospitalisation ; IV indiquée (CTCAE v6)', mgmt: 'PAUSE Alpelisib · Metformine + Insuline basale si > 16,7 mmol/L · Reprise à 250 mg/j après résolution ≤ grade 2 · 2ème épisode grade 3 : réduire 300 → 200 mg/j · Surveillance QUOTIDIENNE glycémie' },
      g4: { desc: 'Glycémie > 27,8 mmol/L (5 g/L) ; conséquences menaçant le pronostic vital ; CAD ou état hyperosmolaire (CTCAE v6)', mgmt: 'ARRÊT DÉFINITIF Alpelisib · Urgence diabétologie/endocrinologie · Insulinothérapie intensive IV · Hydratation IV · Ne jamais reprendre' },
    },
    doseReductions: [
      { drug: 'Alpelisib', levels: ['300 mg/j → 250 mg/j → 200 mg/j · Grade 4 ou grade 3 × 3 épisodes : ARRÊT'] },
    ],
  },
];


function GradeRow({ label, grade, idx }: { label: string; grade: Grade; idx: number }) {
  const colors = useColors();
  const { t } = useLanguage();
  const c = GRADE_COLORS[idx];
  const bg = GRADE_BG[idx];
  return (
    <View style={[s.gradeRow, { borderColor: colors.border }]}>
      <View style={[s.gradeHeader, { backgroundColor: bg }]}>
        <View style={[s.gradeCircle, { backgroundColor: c }]}>
          <Text style={[s.gradeNum, { fontFamily: 'Inter-Bold' }]}>{idx + 1}</Text>
        </View>
        <Text style={[s.gradeLabel, { color: c, fontFamily: 'Inter-SemiBold' }]}>{label}</Text>
      </View>
      <View style={s.gradeParts}>
        <View style={s.gradePart}>
          <Text style={[s.gradePartTitle, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>{t('toolScreens.definition')}</Text>
          <Text style={[s.gradePartTxt, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{grade.desc}</Text>
        </View>
        <View style={[s.gradePart, { borderTopWidth: 1, borderTopColor: colors.border }]}>
          <Text style={[s.gradePartTitle, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>{t('toolScreens.management')}</Text>
          <Text style={[s.gradePartTxt, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{grade.mgmt}</Text>
        </View>
      </View>
    </View>
  );
}

function ToxCard({ entry }: { entry: ToxEntry }) {
  const [open, setOpen] = useState(false);
  const colors = useColors();
  const { t } = useLanguage();
  const ac = CAT_COLORS[entry.category];
  const CAT_LABELS: Record<ToxCategory, string> = {
    hemato: t('toolScreens.catHemato'),
    digestif: t('toolScreens.catDigestif'),
    cardio: t('toolScreens.catCardio'),
    neuro: t('toolScreens.catNeuro'),
    cutane: t('toolScreens.catCutane'),
    pulmo: t('toolScreens.catPulmo'),
    immuno: t('toolScreens.catImmuno'),
    hepato: t('toolScreens.catHepato'),
    metabo: t('toolScreens.catMetabo'),
  };

  return (
    <TouchableOpacity
      style={[s.card, { backgroundColor: colors.card, borderColor: open ? ac + '80' : colors.border }]}
      onPress={() => setOpen(o => !o)}
      activeOpacity={0.85}
    >
      <View style={s.cardHeader}>
        <View style={[s.iconBox, { backgroundColor: ac + '18' }]}>
          <Ionicons name={CAT_ICONS[entry.category] as any} size={17} color={ac} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[s.toxName, { color: colors.text, fontFamily: 'Inter-Bold' }]}>{entry.name}</Text>
          <Text style={[s.toxAgents, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]} numberOfLines={open ? undefined : 1}>
            {entry.agents}
          </Text>
          <View style={[s.catTag, { backgroundColor: ac + '18' }]}>
            <Text style={[s.catTagTxt, { color: ac, fontFamily: 'Inter-SemiBold' }]}>{CAT_LABELS[entry.category]}</Text>
          </View>
        </View>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={16} color={colors.mutedForeground} style={{ marginLeft: 4 }} />
      </View>

      {open && (
        <View style={[s.detail, { borderTopColor: colors.border }]}>
          <GradeRow label="Grade 1" grade={entry.grades.g1} idx={0} />
          <GradeRow label="Grade 2" grade={entry.grades.g2} idx={1} />
          <GradeRow label="Grade 3" grade={entry.grades.g3} idx={2} />
          <GradeRow label="Grade 4" grade={entry.grades.g4} idx={3} />

          {entry.doseReductions && entry.doseReductions.length > 0 && (
            <View style={[s.reductionBox, { backgroundColor: '#7C3AED10', borderColor: '#7C3AED30' }]}>
              <View style={s.reductionHeader}>
                <Ionicons name="git-commit-outline" size={13} color="#7C3AED" />
                <Text style={[s.reductionTitle, { color: '#7C3AED', fontFamily: 'Inter-SemiBold' }]}>
                  {t('toolScreens.doseReductionsLabel')}
                </Text>
              </View>
              {entry.doseReductions.map((dr, i) => (
                <View key={i} style={s.reductionItem}>
                  <Text style={[s.reductionDrug, { color: '#7C3AED', fontFamily: 'Inter-SemiBold' }]}>{dr.drug}</Text>
                  {dr.levels.map((l, j) => (
                    <View key={j} style={s.reductionLevel}>
                      <View style={[s.dot, { backgroundColor: '#7C3AED' }]} />
                      <Text style={[s.reductionLevelTxt, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{l}</Text>
                    </View>
                  ))}
                </View>
              ))}
            </View>
          )}
        </View>
      )}
    </TouchableOpacity>
  );
}

export default function CtcaeGradingScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<ToxCategory | 'all'>('all');

  const FILTERS: { key: ToxCategory | 'all'; label: string }[] = [
    { key: 'all', label: t('toolScreens.filterAll') },
    { key: 'hemato', label: t('toolScreens.catHematoShort') },
    { key: 'digestif', label: t('toolScreens.catDigestifShort') },
    { key: 'cardio', label: t('toolScreens.catCardioShort') },
    { key: 'neuro', label: t('toolScreens.catNeuroShort') },
    { key: 'cutane', label: t('toolScreens.catCutaneShort') },
    { key: 'pulmo', label: t('toolScreens.catPulmoShort') },
    { key: 'immuno', label: t('toolScreens.catImmunoShort') },
    { key: 'hepato', label: t('toolScreens.catHepatoShort') },
    { key: 'metabo', label: t('toolScreens.catMetaboShort') },
  ];

  const catLabels: Record<ToxCategory, string> = {
    hemato: t('toolScreens.catHemato'),
    digestif: t('toolScreens.catDigestif'),
    cardio: t('toolScreens.catCardio'),
    neuro: t('toolScreens.catNeuro'),
    cutane: t('toolScreens.catCutane'),
    pulmo: t('toolScreens.catPulmo'),
    immuno: t('toolScreens.catImmuno'),
    hepato: t('toolScreens.catHepato'),
    metabo: t('toolScreens.catMetabo'),
  };

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return TOXICITIES.filter(tox => {
      if (activeFilter !== 'all' && tox.category !== activeFilter) return false;
      if (!q) return true;
      return (
        tox.name.toLowerCase().includes(q) ||
        tox.agents.toLowerCase().includes(q) ||
        catLabels[tox.category].toLowerCase().includes(q) ||
        tox.grades.g3.mgmt.toLowerCase().includes(q) ||
        tox.grades.g4.mgmt.toLowerCase().includes(q)
      );
    });
  }, [query, activeFilter, catLabels]);

  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <View style={[s.topBar, { paddingTop: insets.top + 8, backgroundColor: colors.background, borderBottomColor: colors.border }]}>
        <Text style={[s.title, { color: colors.text, fontFamily: 'Inter-Bold' }]}>
          {t('nav.ctcae')}
        </Text>
        <Text style={[s.subtitle, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          {TOXICITIES.length} {t('toolScreens.ctcaeSub')}
        </Text>
        <View style={[s.searchBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Ionicons name="search-outline" size={16} color={colors.mutedForeground} style={{ marginRight: 8 }} />
          <TextInput
            style={[s.searchInput, { color: colors.text, fontFamily: 'Inter-Regular' }]}
            placeholder={t('toolScreens.searchToxPlaceholder')}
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
          const ac = f.key === 'all' ? colors.primary : CAT_COLORS[f.key as ToxCategory];
          return (
            <TouchableOpacity
              key={f.key}
              style={[s.filterPill, { backgroundColor: isActive ? ac : ac + '18', borderColor: isActive ? ac : 'transparent' }]}
              onPress={() => setActiveFilter(f.key as ToxCategory | 'all')}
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
        contentContainerStyle={[s.list, { paddingBottom: insets.bottom + 24 }]}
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
          filtered.map(t => <ToxCard key={t.id} entry={t} />)
        )}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 },
  topBar: { paddingHorizontal: 16, paddingBottom: 10, borderBottomWidth: 1 },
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
    paddingHorizontal: 13,
    paddingVertical: 6,
    marginRight: 8,
    borderWidth: 1.5,
  },
  filterPillTxt: { fontSize: 12.5 },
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
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    flexShrink: 0,
  },
  toxName: { fontSize: 15, marginBottom: 2 },
  toxAgents: { fontSize: 11.5, marginBottom: 5, lineHeight: 16 },
  catTag: { borderRadius: 5, paddingHorizontal: 7, paddingVertical: 3, alignSelf: 'flex-start' },
  catTagTxt: { fontSize: 10.5 },
  detail: { borderTopWidth: 1, paddingHorizontal: 10, paddingTop: 8, paddingBottom: 10 },
  gradeRow: {
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 8,
    overflow: 'hidden',
  },
  gradeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  gradeCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  gradeNum: { fontSize: 12, color: '#fff' },
  gradeLabel: { fontSize: 12 },
  gradeParts: {},
  gradePart: { paddingHorizontal: 10, paddingVertical: 8 },
  gradePartTitle: { fontSize: 10, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 3 },
  gradePartTxt: { fontSize: 12.5, lineHeight: 18 },
  reductionBox: { borderRadius: 8, borderWidth: 1, padding: 10, marginTop: 4 },
  reductionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  reductionTitle: { fontSize: 12, marginLeft: 6 },
  reductionItem: { marginBottom: 8 },
  reductionDrug: { fontSize: 12, marginBottom: 4 },
  reductionLevel: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 3 },
  dot: { width: 5, height: 5, borderRadius: 3, marginTop: 6, marginRight: 7, flexShrink: 0 },
  reductionLevelTxt: { fontSize: 12, lineHeight: 17, flex: 1 },
  empty: { alignItems: 'center', paddingTop: 60 },
  emptyTxt: { fontSize: 14, marginTop: 12 },
});
