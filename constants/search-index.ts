/**
 * OncoSein — Unified Search Index
 *
 * Combines tools, drugs, emergency conditions, and reference pages into a
 * single searchable corpus so clinicians can find anything in one search bar.
 * All keywords are bilingual (French/English) for maximum coverage.
 */

export type SearchResultType = 'tool' | 'drug' | 'emergency' | 'reference' | 'calculator';

export interface SearchableItem {
  id: string;
  title: string;
  subtitle: string;
  type: SearchResultType;
  route: string;
  color: string;
  /** Keywords for fuzzy matching — include synonyms, English terms, medical abbreviations */
  keywords: string[];
}

const TOOL_ITEMS: SearchableItem[] = [
  {
    id: 'drug-doses',
    title: 'Référence Doses — Hors Ligne',
    subtitle: '37 agents · Chimio · Anti-HER2 · CDK4/6i · PARP · Immuno · HT · Ciblés · Surveillance · Précautions',
    type: 'tool',
    route: '/drug-doses',
    color: '#0F766E',
    keywords: ['dose', 'doses', 'drug', 'médicament', 'chimiothérapie', 'chemotherapy', 'protocole', 'protocol', 'posologie', 'prescription', 'agent', 'molecule'],
  },
  {
    id: 'ctcae-grading',
    title: 'Toxicités NCI-CTCAE v6',
    subtitle: '15 toxicités · Grades 1-4 · CTCAE v6.0 (MedDRA 28.0) · Juillet 2025 · Hors ligne',
    type: 'tool',
    route: '/ctcae-grading',
    color: '#DC2626',
    keywords: ['toxicité', 'toxicity', 'ctcae', 'grade', 'grading', 'nci', 'meddra', 'adverse event', 'effet indésirable', 'neutropénie', 'anémie', 'thrombopénie', 'diarrhée', 'mucite', 'nausea', 'nausée', 'cardio', 'lvef', 'qtc', 'neuropathie', 'hfs', 'rash', 'ild', 'irae', 'hépatique', 'hyperglycémie'],
  },
  {
    id: 'neoadjuvant-response',
    title: 'Évaluation Post-Néoadjuvant',
    subtitle: 'pCR vs Résidu · T-DM1 · Capécitabine · Pembrolizumab · Olaparib · Abemaciclib · KATHERINE · CREATE-X · KEYNOTE-522 · OlympiA',
    type: 'calculator',
    route: '/neoadjuvant-response?caseId=latest',
    color: '#059669',
    keywords: ['néoadjuvant', 'neoadjuvant', 'pCR', 'résidu', 'residual', 'katherine', 'create-x', 'keynote-522', 'olympia', 'tdm1', 'kadcyla', 'capécitabine', 'xeloda', 'pembrolizumab', 'keytruda', 'olaparib', 'lynparza', 'abemaciclib', 'verzenio'],
  },
  {
    id: 'recurrence-decision',
    title: 'Récurrence / Métastatique',
    subtitle: 'Sous-type · Ligne · 1er/2ème/3ème+ · T-DXd · T-DM1 · CDK4/6i · PARP · Pembro · Endocrine · Chemio',
    type: 'calculator',
    route: '/recurrence-decision',
    color: '#B91C1C',
    keywords: ['réccurrence', 'recurrence', 'métastatique', 'metastatic', 'métastase', 'metastasis', 'ligne', 'line', 'tdxd', 'enhertu', 'tdm1', 'cdk4/6', 'parp', 'pembro', 'endocrine', 'hormonothérapie', 'chimio'],
  },
  {
    id: 'dose-calculator',
    title: 'Calculateur de Doses',
    subtitle: '11 protocoles · BSA Mosteller · Calvert (Carboplatine) · T-DM1 · Olaparib',
    type: 'calculator',
    route: '/dose-calculator',
    color: '#1A7B6E',
    keywords: ['calculateur', 'calculator', 'bsa', 'body surface area', 'mosteller', 'calvert', 'carboplatine', 'carboplatin', 'crcl', 'creatinine clearance', 'dose', 'posologie', 'protocole'],
  },
  {
    id: 'cdk46-calculator',
    title: 'CDK4/6 Inhibiteurs Adjuvants',
    subtitle: 'Abemaciclib (monarchE) · Ribociclib (NATALEE) · Éligibilité selon N+, grade, Ki67',
    type: 'calculator',
    route: '/cdk46-calculator',
    color: '#8B5CF6',
    keywords: ['cdk4/6', 'cdk46', 'abemaciclib', 'verzenio', 'ribociclib', 'kisqali', 'monarche', 'natalee', 'adjuvant', 'node positive', 'n+', 'ki67'],
  },
  {
    id: 'cdk46-metastatic-calculator',
    title: 'CDK4/6 Inhibiteurs Métastatique',
    subtitle: 'Palbociclib · Ribociclib · Abemaciclib · OS HR 0,75–0,76 · ESR1 · PIK3CA',
    type: 'calculator',
    route: '/cdk46-metastatic-calculator',
    color: '#F97316',
    keywords: ['cdk4/6', 'palbociclib', 'ibrance', 'ribociclib', 'kisqali', 'abemaciclib', 'verzenio', 'métastatique', 'esr1', 'pik3ca', 'alpelisib', 'piqray'],
  },
  {
    id: 'her2-metastatic-calculator',
    title: 'HER2+/HER2-Low Métastatique',
    subtitle: 'CLEOPATRA · DESTINY-Breast03/04 · HER2CLIMB · Tucatinib · Séquence par ligne',
    type: 'calculator',
    route: '/her2-metastatic-calculator',
    color: '#0EA5E9',
    keywords: ['her2', 'her2-low', 'cleopatra', 'destiny-breast03', 'destiny-breast04', 'her2climb', 'tucatinib', 'tukysa', 'tdxd', 'enhertu', 'trastuzumab', 'herceptin', 'pertuzumab', 'perjeta'],
  },
  {
    id: 'tnbc-hub',
    title: 'Triple Négatif — Hub Thérapeutique',
    subtitle: 'KEYNOTE-522 · CREATE-X · ASCENT · DESTINY-Breast06 · Séquence néo/adj/mét',
    type: 'reference',
    route: '/tnbc-hub',
    color: '#DC2626',
    keywords: ['tnbc', 'triple négatif', 'triple negative', 'keynote-522', 'create-x', 'ascent', 'destiny-breast06', 'sacituzumab', 'trodelvy', 'atezolizumab', 'tecentriq'],
  },
  {
    id: 'g8-calculator',
    title: 'Score G8 — Calculateur Interactif',
    subtitle: '8 items · Score max 17 · ≤ 14 → EGS complète · SIOG/ESMO Grade A · Bellera 2012',
    type: 'calculator',
    route: '/g8-calculator',
    color: '#0D9488',
    keywords: ['g8', 'gériatrie', 'geriatric', 'sio', 'esmo', 'vulnérable', 'fragile', 'fit', 'évaluation gériatrique', 'bellera'],
  },
  {
    id: 'geriatric-breast-cancer',
    title: 'Oncogériatrie — ≥ 60 Ans',
    subtitle: 'G8 · EGS · SIOG Fit/Vulnérable/Fragile · Chimio adaptée · G-CSF · ESMO/NCCN 2024',
    type: 'reference',
    route: '/geriatric-breast-cancer',
    color: '#0D9488',
    keywords: ['gériatrie', 'geriatric', 'oncogériatrie', 'âge', 'age', '60', 'senior', 'g8', 'sio', 'fit', 'fragile'],
  },
  {
    id: 'pregnancy-breast-cancer',
    title: 'Grossesse & Cancer du Sein',
    subtitle: 'Agents sûrs T2-T3 · CI absolues · POSITIVE Trial · GnRH agoniste · Fertilité',
    type: 'reference',
    route: '/pregnancy-breast-cancer',
    color: '#BE185D',
    keywords: ['grossesse', 'pregnancy', 'enceinte', 'fertilité', 'fertility', 'positive trial', 'gnrh', 'ivf', 'contraception'],
  },
  {
    id: 'bone-metastasis',
    title: 'Métastases Osseuses',
    subtitle: 'Mirels · Acide zolédronique · Dénosumab · ONJ · Compression médullaire · Hypercalcémie',
    type: 'reference',
    route: '/bone-metastasis',
    color: '#B45309',
    keywords: ['osseuse', 'bone', 'mirels', 'zolédronique', 'zometa', 'dénosumab', 'prolia', 'xgeva', 'onj', 'ostéonécrose', 'compression médullaire', 'hypercalcémie', 'sre', 'skeletal related event'],
  },
  {
    id: 'brain-metastasis',
    title: 'Métastases Cérébrales',
    subtitle: 'SRS vs WBRT · GPA Breast · Tucatinib HER2+ · T-DXd · LMC · Pénétrance BHE',
    type: 'reference',
    route: '/brain-metastasis',
    color: '#4F46E5',
    keywords: ['cerveau', 'brain', 'métastase cérébrale', 'srs', 'wbrt', 'gpa', 'leptomeningée', 'lmc', 'tucatinib', 'tdxd', 'pénétrance', 'blood brain barrier'],
  },
  {
    id: 'brca-pathway',
    title: 'Voie BRCA — PARP Inhibiteurs',
    subtitle: 'gBRCA1/2 · Olaparib · Talazoparib · Cascade familiale · Risques cumulatifs',
    type: 'reference',
    route: '/brca-pathway',
    color: '#D946EF',
    keywords: ['brca', 'brca1', 'brca2', 'parp', 'olaparib', 'lynparza', 'talazoparib', 'talzenna', 'mutation', 'génétique', 'genetic', 'cascade', 'risque', 'previvor'],
  },
  {
    id: 'olaparib-calculator',
    title: 'Olaparib Adjuvant — OlympiA',
    subtitle: 'Éligibilité iPARP · gBRCA1/2 · TN et RH+/HER2- · pCR · CPS-EG · pT/pN',
    type: 'calculator',
    route: '/olaparib-calculator',
    color: '#E05A8C',
    keywords: ['olaparib', 'lynparza', 'olympia', 'iparp', 'parp', 'gbrca', 'adjuvant', 'cps-eg'],
  },
  {
    id: 'capecitabine-calculator',
    title: 'Capécitabine Post-Néoadjuvant',
    subtitle: 'CREATE-X · CBCSG010 · HER2- non-pCR · Dose BSA + ajustement CrCl',
    type: 'calculator',
    route: '/capecitabine-calculator',
    color: '#0EA8A0',
    keywords: ['capécitabine', 'xeloda', 'create-x', 'cbcsg010', 'post-néoadjuvant', 'non-pcr', 'dose'],
  },
  {
    id: 'tdm1-calculator',
    title: 'T-DM1 Adjuvant — KATHERINE',
    subtitle: 'HER2+ non-pCR · iDFS HR 0,50 · 14 cycles · Surveillance thrombo/hépato',
    type: 'calculator',
    route: '/tdm1-calculator',
    color: '#8B5CF6',
    keywords: ['tdm1', 'kadcyla', 'katherine', 'her2', 'non-pcr', 'idfs', 'trastuzumab emtansine', 't-dm1'],
  },
  {
    id: 'pembrolizumab-calculator',
    title: 'Pembrolizumab — KEYNOTE-522',
    subtitle: 'Triple Négatif stade II–III · pCR 64,8 % · EFS HR 0,63 · OS HR 0,66',
    type: 'calculator',
    route: '/pembrolizumab-calculator',
    color: '#06B6D4',
    keywords: ['pembrolizumab', 'keytruda', 'keynote-522', 'tnbc', 'immunothérapie', 'pd-1', 'pdl1'],
  },
  {
    id: 'cardiotoxicity',
    title: 'Cardiotoxicité — Surveillance',
    subtitle: 'LVEF · QTcF Fridericia · Ribociclib · T-DXd · Anthracyclines · HFA-ICOS · ESC 2022',
    type: 'reference',
    route: '/cardiotoxicity',
    color: '#DC2626',
    keywords: ['cardio', 'cardiotoxicité', 'cardiotoxicity', 'lvef', 'qtc', 'fridericia', 'echocardiogramme', 'echo', 'anthracycline', 'doxorubicine', 'epirubicine', 'trastuzumab', 'hfa-icos'],
  },
  {
    id: 'drug-interactions',
    title: 'Interactions Médicamenteuses',
    subtitle: 'CYP3A4 CDK4/6i · CYP2D6 Tamoxifène · QTc · Antifongiques · Antiépileptiques',
    type: 'reference',
    route: '/drug-interactions',
    color: '#7C3AED',
    keywords: ['interaction', 'drug interaction', 'cyp3a4', 'cyp2d6', 'tamoxifène', 'tamoxifen', 'qt', 'qtc', 'antifongique', 'antiépileptique', 'enzyme', 'metabolism'],
  },
  {
    id: 'radiotherapy',
    title: 'Radiothérapie du Sein',
    subtitle: 'FAST-Forward 26 Gy · START B · PMRT · Post-NAC · Boost · OAR · DIBH',
    type: 'reference',
    route: '/radiotherapy',
    color: '#EA580C',
    keywords: ['radiothérapie', 'radiotherapy', 'rt', 'fast-forward', 'start-b', 'pmrt', 'boost', 'oar', 'dibh', 'fractionnement', 'hypofractionnement'],
  },
  {
    id: 'followup-surveillance',
    title: 'Surveillance Post-Traitement',
    subtitle: 'Calendrier par sous-type · HT prolongée MA.17R/ATLAS · Signaux alarme · Nutrition',
    type: 'reference',
    route: '/followup-surveillance',
    color: '#0369A1',
    keywords: ['surveillance', 'follow-up', 'suivi', 'post-traitement', 'ma.17r', 'atlas', 'alarme', 'recurrence', 'nutrition', 'exercise'],
  },
  {
    id: 'adverse-effects',
    title: 'Effets Indésirables Ciblés',
    subtitle: 'CDK4/6i · HT ostéoporose · T-DXd ILD · Pembro irAE · NCI-CTCAE v6',
    type: 'reference',
    route: '/adverse-effects',
    color: '#B45309',
    keywords: ['effet indésirable', 'adverse effect', 'side effect', 'cdk4/6', 'ht', 'ostéoporose', 'osteoporosis', 'ild', 'irae', 'immunotherapy toxicity'],
  },
  {
    id: 'breast-reconstruction',
    title: 'Reconstruction Mammaire',
    subtitle: 'Immédiate vs différée · Implant vs DIEP/TRAM · Oncoplastie Gr I–IV · RT impact',
    type: 'reference',
    route: '/breast-reconstruction',
    color: '#BE185D',
    keywords: ['reconstruction', 'chirurgie', 'surgery', 'implant', 'diep', 'tram', 'oncoplastie', 'oncoplastic', 'mammoplasty'],
  },
  {
    id: 'toxicity',
    title: 'Suivi de Toxicité',
    subtitle: '9 agents · Schéma de surveillance · NCI-CTCAE · Cardiaque, osseux, hématologique',
    type: 'reference',
    route: '/toxicity',
    color: '#D64E7B',
    keywords: ['suivi', 'toxicité', 'surveillance', 'monitoring', 'cardiaque', 'osseux', 'hématologique', 'hépatique'],
  },
  {
    id: 'stage-calculator',
    title: 'Classificateur de Stade TNM',
    subtitle: 'AJCC 8e éd. · T+N+M → Stade I–IV automatique · Survie 5 ans · NCCN/ESMO',
    type: 'calculator',
    route: '/stage-calculator',
    color: '#1A7B6E',
    keywords: ['stade', 'stage', 'tnm', 'ajcc', 'classificateur', 't', 'n', 'm', 'survie', 'survival', 'nccn', 'esmo'],
  },
  {
    id: 'predict-breast',
    title: 'PREDICT Breast v2.2',
    subtitle: 'Pronostic 5 et 10 ans · Bénéfice thérapeutique · Cambridge BCSP · SG / SSP',
    type: 'calculator',
    route: '/predict-breast',
    color: '#1A7B6E',
    keywords: ['predict', 'pronostic', 'prognosis', 'survie', 'survival', 'cambridge', 'bcsp', 'sg', 'ssp'],
  },
  {
    id: 'prognosis',
    title: 'Estimateur de Pronostic',
    subtitle: 'SG et SSP à 5 et 10 ans selon stade et sous-type moléculaire · Données SEER / EBCTCG',
    type: 'calculator',
    route: '/prognosis',
    color: '#3B82F6',
    keywords: ['pronostic', 'prognosis', 'survie', 'survival', 'seer', 'ebctcg', 'sg', 'ssp'],
  },
  {
    id: 'npi-calculator',
    title: 'NPI — Nottingham Prognostic Index',
    subtitle: 'Taille + Grade + Ganglions · 4 groupes pronostiques · SG à 5 ans',
    type: 'calculator',
    route: '/npi-calculator',
    color: '#6366F1',
    keywords: ['npi', 'nottingham', 'pronostic', 'index', 'taille', 'grade', 'ganglion', 'node'],
  },
  {
    id: 'imaging-guide',
    title: 'Guide d\'Imagerie',
    subtitle: 'BI-RADS · IRM (kinetics, morphologie) · Ganglion sentinelle · Quadrants mammaires',
    type: 'reference',
    route: '/imaging-guide',
    color: '#0D9488',
    keywords: ['imagerie', 'imaging', 'bi-rads', 'birads', 'irm', 'mri', 'mammographie', 'mammography', 'échographie', 'ultrasound', 'sentinelle', 'quadrant'],
  },
  {
    id: 'rt-dose-calculator',
    title: 'RT — Protocoles & Doses OAR',
    subtitle: '6 protocoles · FAST-Forward · START B · PMRT · Dose OAR · BED · Alertes',
    type: 'calculator',
    route: '/rt-dose-calculator',
    color: '#EA580C',
    keywords: ['rt', 'radiothérapie', 'dose', 'oar', 'fast-forward', 'start-b', 'bed', 'dosimétrie', 'dosimetry'],
  },
  {
    id: 'oncology-emergency',
    title: 'Urgences Oncologiques',
    subtitle: 'SMC · Hypercalcémie · Effusion pleurale · TVP · Neutropénie fébrile · Tamponnade',
    type: 'emergency',
    route: '/oncology-emergency',
    color: '#EF4444',
    keywords: ['urgence', 'emergency', 'smc', 'compression médullaire', 'spinal cord compression', 'hypercalcémie', 'hypercalcemia', 'pleurale', 'pleural', 'tvp', 'dvt', 'thrombose', 'neutropénie', 'neutropenia', 'fébrile', 'febrile', 'tamponnade', 'cardiac tamponade', 'septicémie', 'sepsis', 'anaphylaxie', 'anaphylaxis'],
  },
  {
    id: 'export-data',
    title: 'Export & Statistiques',
    subtitle: 'CSV/JSON anonymisé · Stats par stade/sous-type · Export presse-papiers',
    type: 'tool',
    route: '/export-data',
    color: '#1A7B6E',
    keywords: ['export', 'csv', 'json', 'statistiques', 'statistics', 'anonymisé', 'clipboard', 'presse-papiers'],
  },
  {
    id: 'quiz',
    title: 'Quiz Clinique',
    subtitle: '15 questions · Guidelines ESMO/NCCN · Score · Explications détaillées',
    type: 'tool',
    route: '/quiz',
    color: '#8B5CF6',
    keywords: ['quiz', 'qcm', 'formation', 'training', 'esmo', 'nccn', 'question', 'exam', 'concours'],
  },
  {
    id: 'accessibility',
    title: 'Accessibilité',
    subtitle: 'Taille du texte · Contraste élevé · Adaptation visuelle',
    type: 'tool',
    route: '/accessibility',
    color: '#1A7B6E',
    keywords: ['accessibilité', 'accessibility', 'texte', 'font', 'contraste', 'contrast', 'vue', 'vision', 'malvoyant'],
  },
  {
    id: 'staging-tnm',
    title: 'Staging TNM — AJCC 2018',
    subtitle: 'T · N · M · Stade I–IV · Taille · Grade · Ganglions',
    type: 'reference',
    route: '/staging-tnm',
    color: '#1A7B6E',
    keywords: ['staging', 'tnm', 'ajcc', 't', 'n', 'm', 'taille', 'grade', 'ganglion', 'node', 'classification'],
  },
  {
    id: 'sous-types',
    title: 'Sous-types moléculaires',
    subtitle: 'Luminal A · Luminal B · HER2+ · Triple Négatif · RE/RP/HER2/Ki67',
    type: 'reference',
    route: '/sous-types',
    color: '#D64E7B',
    keywords: ['sous-type', 'subtype', 'luminal', 'her2', 'tnbc', 're', 'rp', 'ki67', 'moléculaire', 'molecular'],
  },
  {
    id: 'anatomopathologie',
    title: 'Anatomopathologie',
    subtitle: 'Grade SBR · RE · RP · HER2 · Ki67 · PDL1 · TILs',
    type: 'reference',
    route: '/anatomopathologie',
    color: '#8B5CF6',
    keywords: ['anatomopathologie', 'pathology', 'sbr', 'grade', 're', 'rp', 'her2', 'ki67', 'pdl1', 'tils', 'biomarqueur', 'biomarker'],
  },
  {
    id: 'protocoles',
    title: 'Protocoles thérapeutiques',
    subtitle: 'AC-T · TC · TCH · FEC · TAC · Tamoxifène · AI · Protocoles standards',
    type: 'reference',
    route: '/protocoles',
    color: '#F59E0B',
    keywords: ['protocole', 'protocol', 'ac-t', 'tc', 'tch', 'fec', 'tac', 'tamoxifène', 'tamoxifen', 'ai', 'inhibiteur aromatase', 'aromatase inhibitor', 'chimiothérapie'],
  },
  {
    id: 'trials',
    title: 'Essais Cliniques — Breast Cancer',
    subtitle: 'KEYNOTE-522 · MONARCH · PALOMA · DESTINY-Breast · OLYMPIA · CLEOPATRA',
    type: 'reference',
    route: '/trials',
    color: '#2563EB',
    keywords: ['trial', 'essai', 'keynote', 'monarch', 'paloma', 'monaleesa', 'destiny', 'olympia', 'cleopatra', 'aphinity', 'katherine', 'emilia', 'hera', 'create-x', 'embraca', 'olympiad', 'palbociclib', 'ribociclib', 'abemaciclib', 'olaparib', 'pertuzumab', 'tdxd', 'tdm1', 'immunothérapie', 'immunotherapy', 'cdk46', 'parp', 'brca'],
  },
  {
    id: 'male-breast-cancer',
    title: 'Cancer du Sein Masculin',
    subtitle: 'Particularités · BRCA2 · Tamoxifène · Orchidectomie · Surveillance',
    type: 'reference',
    route: '/male-breast-cancer',
    color: '#2563EB',
    keywords: ['masculin', 'male', 'homme', 'man', 'brca2', 'tamoxifène', 'orchidectomie', 'orchiectomy'],
  },
  {
    id: 'assessment',
    title: 'Nouvelle Évaluation',
    subtitle: 'Paramètres cliniques → plan thérapeutique personnalisé',
    type: 'calculator',
    route: '/assessment',
    color: '#1A7B6E',
    keywords: ['évaluation', 'assessment', 'patiente', 'patient', 'plan', 'traitement', 'treatment', 'nouveau', 'new'],
  },
  {
    id: 'result',
    title: 'Résultat d\'Évaluation',
    subtitle: 'Plan thérapeutique · Suivi · Recommandations personnalisées',
    type: 'calculator',
    route: '/result',
    color: '#1A7B6E',
    keywords: ['résultat', 'result', 'plan', 'traitement', 'treatment', 'recommandation', 'recommendation', 'suivi', 'follow-up'],
  },
];

const DRUG_ITEMS: SearchableItem[] = [
  { id: 'doxo', title: 'Doxorubicine', subtitle: 'Adriamycin · 60 mg/m² IV · Cardiotoxicité · Vésicant', type: 'drug', route: '/drug-doses', color: '#1A7B6E', keywords: ['doxorubicine', 'adriamycin', 'anthracycline', 'ac', 'fac', 'caf'] },
  { id: 'epi', title: 'Épirubicine', subtitle: 'Farmorubicine · 100 mg/m² IV · FEC · EC', type: 'drug', route: '/drug-doses', color: '#1A7B6E', keywords: ['épirubicine', 'epirubicin', 'farmorubicine', 'anthracycline', 'fec', 'ec'] },
  { id: 'cyclo', title: 'Cyclophosphamide', subtitle: 'Endoxan · 600 mg/m² IV · AC · FEC', type: 'drug', route: '/drug-doses', color: '#1A7B6E', keywords: ['cyclophosphamide', 'endoxan', 'alkylant', 'ac', 'fec'] },
  { id: 'pacli', title: 'Paclitaxel', subtitle: 'Taxol · 80 mg/m² hebdo · Neuropathie · Hypersensibilité', type: 'drug', route: '/drug-doses', color: '#1A7B6E', keywords: ['paclitaxel', 'taxol', 'taxane', 'weekly', 'hebdomadaire', 'neuropathie'] },
  { id: 'doce', title: 'Docétaxel', subtitle: 'Taxotère · 100 mg/m² q3sem · TAC · TC · Fluid rétention', type: 'drug', route: '/drug-doses', color: '#1A7B6E', keywords: ['docétaxel', 'docetaxel', 'taxotere', 'taxane', 'tac', 'tc'] },
  { id: 'carbo', title: 'Carboplatine', subtitle: 'AUC 6 (Calvert) · AUC 5 · Néphrotoxique · Thrombopénie', type: 'drug', route: '/drug-doses', color: '#1A7B6E', keywords: ['carboplatine', 'carboplatin', 'calvert', 'auc', 'platine', 'platinum'] },
  { id: 'capecit', title: 'Capécitabine', subtitle: 'Xeloda · 1 250 mg/m² 2×/j PO · CREATE-X · Hand-foot', type: 'drug', route: '/drug-doses', color: '#1A7B6E', keywords: ['capécitabine', 'capecitabine', 'xeloda', 'fluoropyrimidine', '5-fu', 'oral'] },
  { id: 'gem', title: 'Gemcitabine', subtitle: 'Gemzar · 1 250 mg/m² IV · TPC · Métastatique · Myélosuppresion', type: 'drug', route: '/drug-doses', color: '#1A7B6E', keywords: ['gemcitabine', 'gemzar', 'antimétabolite', 'tpc', 'metastatic'] },
  { id: 'vinor', title: 'Vinorelbine', subtitle: 'Navelbine · 25 mg/m² IV/semaine · Neuropathie · Myélosuppresion', type: 'drug', route: '/drug-doses', color: '#1A7B6E', keywords: ['vinorelbine', 'navelbine', 'vinca', 'neuropathie'] },
  { id: 'erib', title: 'Éribuline', subtitle: 'Halaven · 1,23 mg/m² IV · Métastatique · Neutropénie', type: 'drug', route: '/drug-doses', color: '#1A7B6E', keywords: ['éribuline', 'eribulin', 'halaven', 'microtubule', 'metastatic'] },
  { id: 'trast', title: 'Trastuzumab', subtitle: 'Herceptin · 6 mg/kg IV/SC · HER2+ · Cardiotoxicité · LVEF', type: 'drug', route: '/drug-doses', color: '#0EA5E9', keywords: ['trastuzumab', 'herceptin', 'anti-her2', 'her2', 'cardio', 'lvef'] },
  { id: 'pert', title: 'Pertuzumab', subtitle: 'Perjeta · 840 mg → 420 mg IV · HER2+ · CLEOPATRA · PHEREXA', type: 'drug', route: '/drug-doses', color: '#0EA5E9', keywords: ['pertuzumab', 'perjeta', 'anti-her2', 'her2', 'cleopatra', 'pherexa'] },
  { id: 'tdm1-drug', title: 'T-DM1 (Trastuzumab Emtansine)', subtitle: 'Kadcyla · 3,6 mg/kg IV · HER2+ · KATHERINE · Thrombopénie', type: 'drug', route: '/drug-doses', color: '#0EA5E9', keywords: ['tdm1', 'kadcyla', 'trastuzumab emtansine', 'adc', 'anti-her2', 'her2', 'katherine'] },
  { id: 'tdxd-drug', title: 'T-DXd (Trastuzumab Deruxtecan)', subtitle: 'Enhertu · 5,4 mg/kg IV · HER2+/HER2-low · DESTINY', type: 'drug', route: '/drug-doses', color: '#0EA5E9', keywords: ['tdxd', 'enhertu', 'trastuzumab deruxtecan', 'adc', 'her2', 'destiny'] },
  { id: 'tucat', title: 'Tucatinib', subtitle: 'Tukysa · 300 mg 2×/j PO · HER2CLIMB · Diarrhée · Hépatique', type: 'drug', route: '/drug-doses', color: '#0EA5E9', keywords: ['tucatinib', 'tukysa', 'tki', 'her2', 'her2climb'] },
  { id: 'lapa', title: 'Lapatinib', subtitle: 'Tykerb · 1 250 mg/j PO · HER2+ · Capecitabine · Diarrhée', type: 'drug', route: '/drug-doses', color: '#0EA5E9', keywords: ['lapatinib', 'tykerb', 'tki', 'her2', 'capecitabine'] },
  { id: 'marget', title: 'Margetuximab', subtitle: 'Margenza · 15 mg/kg IV · HER2+ · SOPHIA · FCyRn', type: 'drug', route: '/drug-doses', color: '#0EA5E9', keywords: ['margetuximab', 'margenza', 'anti-her2', 'her2', 'sophia'] },
  { id: 'nerat', title: 'Nératiniib', subtitle: 'Nerlynx · 240 mg/j PO · HER2+ · ExteNET · Diarrhée', type: 'drug', route: '/drug-doses', color: '#0EA5E9', keywords: ['nératiniib', 'neratinib', 'nerlynx', 'tki', 'her2', 'extenet', 'loperamide'] },
  { id: 'palbo', title: 'Palbociclib', subtitle: 'Ibrance · 125 mg/j PO · CDK4/6i · Neutropénie · CYP3A4', type: 'drug', route: '/drug-doses', color: '#8B5CF6', keywords: ['palbociclib', 'ibrance', 'cdk4/6', 'neutropénie', 'cyp3a4', 'rh+'] },
  { id: 'ribo', title: 'Ribociclib', subtitle: 'Kisqali · 600 mg/j PO · CDK4/6i · QTc · NATALEE · MONALEESA', type: 'drug', route: '/drug-doses', color: '#8B5CF6', keywords: ['ribociclib', 'kisqali', 'cdk4/6', 'qtc', 'natalee', 'monaleesa'] },
  { id: 'abema', title: 'Abemaciclib', subtitle: 'Verzenio · 150 mg 2×/j PO · CDK4/6i · Diarrhée · monarchE', type: 'drug', route: '/drug-doses', color: '#8B5CF6', keywords: ['abemaciclib', 'verzenio', 'cdk4/6', 'diarrhée', 'monarche'] },
  { id: 'olapa', title: 'Olaparib', subtitle: 'Lynparza · 300 mg 2×/j PO · PARP · gBRCA · OlympiA · Anémie', type: 'drug', route: '/drug-doses', color: '#D946EF', keywords: ['olaparib', 'lynparza', 'parp', 'gbrca', 'olympia', 'anémie'] },
  { id: 'talazo', title: 'Talazoparib', subtitle: 'Talzenna · 1 mg/j PO · PARP · gBRCA · EMBRACA · Anémie', type: 'drug', route: '/drug-doses', color: '#D946EF', keywords: ['talazoparib', 'talzenna', 'parp', 'gbrca', 'embraca', 'anémie'] },
  { id: 'pembro-drug', title: 'Pembrolizumab', subtitle: 'Keytruda · 400 mg q6sem IV · PD-1 · TNBC · KEYNOTE-522', type: 'drug', route: '/drug-doses', color: '#DC2626', keywords: ['pembrolizumab', 'keytruda', 'pd-1', 'immunothérapie', 'tnbc', 'keynote-522', 'irae'] },
  { id: 'atezo', title: 'Atezolizumab', subtitle: 'Tecentriq · 840 mg IV · PD-L1 · TNBC · IMpassion130', type: 'drug', route: '/drug-doses', color: '#DC2626', keywords: ['atezolizumab', 'tecentriq', 'pd-l1', 'immunothérapie', 'tnbc', 'impassion130'] },
  { id: 'tamox', title: 'Tamoxifène', subtitle: 'Nolvadex · 20 mg/j PO · SERM · CYP2D6 · Thrombose · Endomètre', type: 'drug', route: '/drug-doses', color: '#D64E7B', keywords: ['tamoxifène', 'tamoxifen', 'nolvadex', 'serm', 'cyp2d6', 'thrombose', 'endomètre', 'ht'] },
  { id: 'letro', title: 'Létrozole', subtitle: 'Femara · 2,5 mg/j PO · IA · Ostéoporose · Cholestérol · Arthralgie', type: 'drug', route: '/drug-doses', color: '#D64E7B', keywords: ['létrozole', 'letrozole', 'femara', 'ia', 'inhibiteur aromatase', 'ostéoporose', 'cholestérol'] },
  { id: 'anastro', title: 'Anastrozole', subtitle: 'Arimidex · 1 mg/j PO · IA · Ostéoporose · Arthralgie · ATAC', type: 'drug', route: '/drug-doses', color: '#D64E7B', keywords: ['anastrozole', 'arimidex', 'ia', 'inhibiteur aromatase', 'ostéoporose', 'atac'] },
  { id: 'exem', title: 'Exémestane', subtitle: 'Aromasin · 25 mg/j PO · IA stéroïdien · Ostéoporose · IES', type: 'drug', route: '/drug-doses', color: '#D64E7B', keywords: ['exémestane', 'exemestane', 'aromasin', 'ia', 'inhibiteur aromatase', 'ostéoporose', 'ies'] },
  { id: 'fulve', title: 'Fulvestrant', subtitle: 'Faslodex · 500 mg IM · ER dégradant · FALCON · PADA-1 · ESR1', type: 'drug', route: '/drug-doses', color: '#D64E7B', keywords: ['fulvestrant', 'faslodex', 'serd', 'er', 'falcon', 'pada-1', 'esr1'] },
  { id: 'goser', title: 'Goséréline', subtitle: 'Zoladex · 3,6 mg SC · GnRH · Désactivation ovarienne · Préménopausée', type: 'drug', route: '/drug-doses', color: '#D64E7B', keywords: ['goséréline', 'goserelin', 'zoladex', 'gnrh', 'ovaire', 'ovarian', 'suppression'] },
  { id: 'evero', title: 'Évérolimus', subtitle: 'Afinitor · 10 mg/j PO · mTOR · BOLERO-3 · Mucite · Hyperlipidémie', type: 'drug', route: '/drug-doses', color: '#F59E0B', keywords: ['évérolimus', 'everolimus', 'afinitor', 'mtor', 'bolero-3', 'mucite'] },
  { id: 'alpel', title: 'Alpelisib', subtitle: 'Piqray · 300 mg/j PO · PI3Kα · SOLAR-1 · Hyperglycémie · PIK3CA', type: 'drug', route: '/drug-doses', color: '#F59E0B', keywords: ['alpelisib', 'piqray', 'pi3k', 'solar-1', 'hyperglycémie', 'pik3ca'] },
  { id: 'sacitu', title: 'Sacituzumab Govitecan', subtitle: 'Trodelvy · 10 mg/kg IV · TROP2 · ASCENT · Neutropénie', type: 'drug', route: '/drug-doses', color: '#F59E0B', keywords: ['sacituzumab', 'trodelvy', 'trop2', 'adc', 'ascent', 'neutropénie'] },
  { id: 'bev', title: 'Bevacizumab', subtitle: 'Avastin · 10 mg/kg IV · VEGF · HTA · Protéinurie · Perforation', type: 'drug', route: '/drug-doses', color: '#F59E0B', keywords: ['bevacizumab', 'avastin', 'vegf', 'hta', 'proteinuria', 'perforation'] },
];

export const ALL_SEARCHABLE_ITEMS: SearchableItem[] = [...TOOL_ITEMS, ...DRUG_ITEMS];

/**
 * Returns the full searchable item list with titles/subtitles translated via the
 * provided `t` function.  Falls back to the static (French) values for any item
 * whose id is not found in the translation dictionary.
 */
export function getSearchableItems(t: (key: string) => string): SearchableItem[] {
  return ALL_SEARCHABLE_ITEMS.map((item) => {
    const titleKey = `searchIndex.${item.id}.title`;
    const subtitleKey = `searchIndex.${item.id}.subtitle`;
    const translatedTitle = t(titleKey);
    const translatedSubtitle = t(subtitleKey);
    return {
      ...item,
      title: translatedTitle !== titleKey ? translatedTitle : item.title,
      subtitle: translatedSubtitle !== subtitleKey ? translatedSubtitle : item.subtitle,
    };
  });
}

/**
 * Normalize a string for search: lowercase, remove accents, trim.
 */
function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

/**
 * Score how well an item matches the query. Higher = better match.
 */
export function searchItems(query: string, items: SearchableItem[] = ALL_SEARCHABLE_ITEMS): SearchableItem[] {
  if (!query || query.trim().length === 0) return [];
  const q = normalize(query);
  const terms = q.split(/\s+/).filter(Boolean);

  const scored = items.map((item) => {
    let score = 0;
    const haystack = normalize([item.title, item.subtitle, ...item.keywords].join(' '));

    for (const term of terms) {
      // Title match (highest weight)
      if (normalize(item.title).includes(term)) score += 100;
      // Keyword exact match
      if (item.keywords.some((k) => normalize(k).includes(term))) score += 50;
      // Subtitle match
      if (normalize(item.subtitle).includes(term)) score += 30;
      // General haystack match
      if (haystack.includes(term)) score += 10;
      // Prefix match (e.g., "carbo" matches "carboplatine")
      if (item.keywords.some((k) => normalize(k).startsWith(term))) score += 20;
    }

    return { item, score };
  });

  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((s) => s.item);
}

/** Group results by type for UI rendering. */
export function groupByType(items: SearchableItem[]): Record<SearchResultType, SearchableItem[]> {
  const groups: Record<SearchResultType, SearchableItem[]> = {
    tool: [],
    drug: [],
    emergency: [],
    reference: [],
    calculator: [],
  };
  for (const item of items) {
    groups[item.type].push(item);
  }
  return groups;
}

export const SEARCH_TYPE_LABELS: Record<SearchResultType, string> = {
  tool: 'Outils',
  drug: 'Médicaments',
  emergency: 'Urgences',
  reference: 'Références',
  calculator: 'Calculateurs',
};

export const SEARCH_TYPE_ICONS: Record<SearchResultType, string> = {
  tool: 'construct-outline',
  drug: 'flask-outline',
  emergency: 'warning-outline',
  reference: 'book-outline',
  calculator: 'calculator-outline',
};
