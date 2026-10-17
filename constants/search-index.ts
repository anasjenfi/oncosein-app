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

/** Static entry; title/subtitle come from the searchIndex.<id> translation keys. */
export type SearchableEntry = Omit<SearchableItem, 'title' | 'subtitle'>;

const TOOL_ITEMS: SearchableEntry[] = [
  {
    id: 'drug-doses',
    type: 'tool',
    route: '/drug-doses',
    color: '#0F766E',
    keywords: ['dose', 'doses', 'drug', 'médicament', 'chimiothérapie', 'chemotherapy', 'protocole', 'protocol', 'posologie', 'prescription', 'agent', 'molecule'],
  },
  {
    id: 'ctcae-grading',
    type: 'tool',
    route: '/ctcae-grading',
    color: '#DC2626',
    keywords: ['toxicité', 'toxicity', 'ctcae', 'grade', 'grading', 'nci', 'meddra', 'adverse event', 'effet indésirable', 'neutropénie', 'anémie', 'thrombopénie', 'diarrhée', 'mucite', 'nausea', 'nausée', 'cardio', 'lvef', 'qtc', 'neuropathie', 'hfs', 'rash', 'ild', 'irae', 'hépatique', 'hyperglycémie'],
  },
  {
    id: 'neoadjuvant-response',
    type: 'calculator',
    route: '/neoadjuvant-response?caseId=latest',
    color: '#059669',
    keywords: ['néoadjuvant', 'neoadjuvant', 'pCR', 'résidu', 'residual', 'katherine', 'create-x', 'keynote-522', 'olympia', 'tdm1', 'kadcyla', 'capécitabine', 'xeloda', 'pembrolizumab', 'keytruda', 'olaparib', 'lynparza', 'abemaciclib', 'verzenio'],
  },
  {
    id: 'recurrence-decision',
    type: 'calculator',
    route: '/recurrence-decision',
    color: '#B91C1C',
    keywords: ['réccurrence', 'recurrence', 'métastatique', 'metastatic', 'métastase', 'metastasis', 'ligne', 'line', 'tdxd', 'enhertu', 'tdm1', 'cdk4/6', 'parp', 'pembro', 'endocrine', 'hormonothérapie', 'chimio'],
  },
  {
    id: 'dose-calculator',
    type: 'calculator',
    route: '/dose-calculator',
    color: '#1A7B6E',
    keywords: ['calculateur', 'calculator', 'bsa', 'body surface area', 'mosteller', 'calvert', 'carboplatine', 'carboplatin', 'crcl', 'creatinine clearance', 'dose', 'posologie', 'protocole'],
  },
  {
    id: 'cdk46-calculator',
    type: 'calculator',
    route: '/cdk46-calculator',
    color: '#8B5CF6',
    keywords: ['cdk4/6', 'cdk46', 'abemaciclib', 'verzenio', 'ribociclib', 'kisqali', 'monarche', 'natalee', 'adjuvant', 'node positive', 'n+', 'ki67'],
  },
  {
    id: 'cdk46-metastatic-calculator',
    type: 'calculator',
    route: '/cdk46-metastatic-calculator',
    color: '#F97316',
    keywords: ['cdk4/6', 'palbociclib', 'ibrance', 'ribociclib', 'kisqali', 'abemaciclib', 'verzenio', 'métastatique', 'esr1', 'pik3ca', 'alpelisib', 'piqray'],
  },
  {
    id: 'her2-metastatic-calculator',
    type: 'calculator',
    route: '/her2-metastatic-calculator',
    color: '#0EA5E9',
    keywords: ['her2', 'her2-low', 'cleopatra', 'destiny-breast03', 'destiny-breast04', 'her2climb', 'tucatinib', 'tukysa', 'tdxd', 'enhertu', 'trastuzumab', 'herceptin', 'pertuzumab', 'perjeta'],
  },
  {
    id: 'tnbc-hub',
    type: 'reference',
    route: '/tnbc-hub',
    color: '#DC2626',
    keywords: ['tnbc', 'triple négatif', 'triple negative', 'keynote-522', 'create-x', 'ascent', 'destiny-breast06', 'sacituzumab', 'trodelvy', 'atezolizumab', 'tecentriq'],
  },
  {
    id: 'g8-calculator',
    type: 'calculator',
    route: '/g8-calculator',
    color: '#0D9488',
    keywords: ['g8', 'gériatrie', 'geriatric', 'sio', 'esmo', 'vulnérable', 'fragile', 'fit', 'évaluation gériatrique', 'bellera'],
  },
  {
    id: 'geriatric-breast-cancer',
    type: 'reference',
    route: '/geriatric-breast-cancer',
    color: '#0D9488',
    keywords: ['gériatrie', 'geriatric', 'oncogériatrie', 'âge', 'age', '60', 'senior', 'g8', 'sio', 'fit', 'fragile'],
  },
  {
    id: 'pregnancy-breast-cancer',
    type: 'reference',
    route: '/pregnancy-breast-cancer',
    color: '#BE185D',
    keywords: ['grossesse', 'pregnancy', 'enceinte', 'fertilité', 'fertility', 'positive trial', 'gnrh', 'ivf', 'contraception'],
  },
  {
    id: 'bone-metastasis',
    type: 'reference',
    route: '/bone-metastasis',
    color: '#B45309',
    keywords: ['osseuse', 'bone', 'mirels', 'zolédronique', 'zometa', 'dénosumab', 'prolia', 'xgeva', 'onj', 'ostéonécrose', 'compression médullaire', 'hypercalcémie', 'sre', 'skeletal related event'],
  },
  {
    id: 'brain-metastasis',
    type: 'reference',
    route: '/brain-metastasis',
    color: '#4F46E5',
    keywords: ['cerveau', 'brain', 'métastase cérébrale', 'srs', 'wbrt', 'gpa', 'leptomeningée', 'lmc', 'tucatinib', 'tdxd', 'pénétrance', 'blood brain barrier'],
  },
  {
    id: 'brca-pathway',
    type: 'reference',
    route: '/brca-pathway',
    color: '#D946EF',
    keywords: ['brca', 'brca1', 'brca2', 'parp', 'olaparib', 'lynparza', 'talazoparib', 'talzenna', 'mutation', 'génétique', 'genetic', 'cascade', 'risque', 'previvor'],
  },
  {
    id: 'olaparib-calculator',
    type: 'calculator',
    route: '/olaparib-calculator',
    color: '#E05A8C',
    keywords: ['olaparib', 'lynparza', 'olympia', 'iparp', 'parp', 'gbrca', 'adjuvant', 'cps-eg'],
  },
  {
    id: 'capecitabine-calculator',
    type: 'calculator',
    route: '/capecitabine-calculator',
    color: '#0EA8A0',
    keywords: ['capécitabine', 'xeloda', 'create-x', 'cbcsg010', 'post-néoadjuvant', 'non-pcr', 'dose'],
  },
  {
    id: 'tdm1-calculator',
    type: 'calculator',
    route: '/tdm1-calculator',
    color: '#8B5CF6',
    keywords: ['tdm1', 'kadcyla', 'katherine', 'her2', 'non-pcr', 'idfs', 'trastuzumab emtansine', 't-dm1'],
  },
  {
    id: 'pembrolizumab-calculator',
    type: 'calculator',
    route: '/pembrolizumab-calculator',
    color: '#06B6D4',
    keywords: ['pembrolizumab', 'keytruda', 'keynote-522', 'tnbc', 'immunothérapie', 'pd-1', 'pdl1'],
  },
  {
    id: 'cardiotoxicity',
    type: 'reference',
    route: '/cardiotoxicity',
    color: '#DC2626',
    keywords: ['cardio', 'cardiotoxicité', 'cardiotoxicity', 'lvef', 'qtc', 'fridericia', 'echocardiogramme', 'echo', 'anthracycline', 'doxorubicine', 'epirubicine', 'trastuzumab', 'hfa-icos'],
  },
  {
    id: 'drug-interactions',
    type: 'reference',
    route: '/drug-interactions',
    color: '#7C3AED',
    keywords: ['interaction', 'drug interaction', 'cyp3a4', 'cyp2d6', 'tamoxifène', 'tamoxifen', 'qt', 'qtc', 'antifongique', 'antiépileptique', 'enzyme', 'metabolism'],
  },
  {
    id: 'radiotherapy',
    type: 'reference',
    route: '/radiotherapy',
    color: '#EA580C',
    keywords: ['radiothérapie', 'radiotherapy', 'rt', 'fast-forward', 'start-b', 'pmrt', 'boost', 'oar', 'dibh', 'fractionnement', 'hypofractionnement'],
  },
  {
    id: 'followup-surveillance',
    type: 'reference',
    route: '/followup-surveillance',
    color: '#0369A1',
    keywords: ['surveillance', 'follow-up', 'suivi', 'post-traitement', 'ma.17r', 'atlas', 'alarme', 'recurrence', 'nutrition', 'exercise'],
  },
  {
    id: 'adverse-effects',
    type: 'reference',
    route: '/adverse-effects',
    color: '#B45309',
    keywords: ['effet indésirable', 'adverse effect', 'side effect', 'cdk4/6', 'ht', 'ostéoporose', 'osteoporosis', 'ild', 'irae', 'immunotherapy toxicity'],
  },
  {
    id: 'breast-reconstruction',
    type: 'reference',
    route: '/breast-reconstruction',
    color: '#BE185D',
    keywords: ['reconstruction', 'chirurgie', 'surgery', 'implant', 'diep', 'tram', 'oncoplastie', 'oncoplastic', 'mammoplasty'],
  },
  {
    id: 'toxicity',
    type: 'reference',
    route: '/toxicity',
    color: '#D64E7B',
    keywords: ['suivi', 'toxicité', 'surveillance', 'monitoring', 'cardiaque', 'osseux', 'hématologique', 'hépatique'],
  },
  {
    id: 'stage-calculator',
    type: 'calculator',
    route: '/stage-calculator',
    color: '#1A7B6E',
    keywords: ['stade', 'stage', 'tnm', 'ajcc', 'classificateur', 't', 'n', 'm', 'survie', 'survival', 'nccn', 'esmo'],
  },
  {
    id: 'predict-breast',
    type: 'calculator',
    route: '/predict-breast',
    color: '#1A7B6E',
    keywords: ['predict', 'pronostic', 'prognosis', 'survie', 'survival', 'cambridge', 'bcsp', 'sg', 'ssp'],
  },
  {
    id: 'prognosis',
    type: 'calculator',
    route: '/prognosis',
    color: '#3B82F6',
    keywords: ['pronostic', 'prognosis', 'survie', 'survival', 'seer', 'ebctcg', 'sg', 'ssp'],
  },
  {
    id: 'npi-calculator',
    type: 'calculator',
    route: '/npi-calculator',
    color: '#6366F1',
    keywords: ['npi', 'nottingham', 'pronostic', 'index', 'taille', 'grade', 'ganglion', 'node'],
  },
  {
    id: 'imaging-guide',
    type: 'reference',
    route: '/imaging-guide',
    color: '#0D9488',
    keywords: ['imagerie', 'imaging', 'bi-rads', 'birads', 'irm', 'mri', 'mammographie', 'mammography', 'échographie', 'ultrasound', 'sentinelle', 'quadrant'],
  },
  {
    id: 'rt-dose-calculator',
    type: 'calculator',
    route: '/rt-dose-calculator',
    color: '#EA580C',
    keywords: ['rt', 'radiothérapie', 'dose', 'oar', 'fast-forward', 'start-b', 'bed', 'dosimétrie', 'dosimetry'],
  },
  {
    id: 'oncology-emergency',
    type: 'emergency',
    route: '/oncology-emergency',
    color: '#EF4444',
    keywords: ['urgence', 'emergency', 'smc', 'compression médullaire', 'spinal cord compression', 'hypercalcémie', 'hypercalcemia', 'pleurale', 'pleural', 'tvp', 'dvt', 'thrombose', 'neutropénie', 'neutropenia', 'fébrile', 'febrile', 'tamponnade', 'cardiac tamponade', 'septicémie', 'sepsis', 'anaphylaxie', 'anaphylaxis'],
  },
  {
    id: 'export-data',
    type: 'tool',
    route: '/export-data',
    color: '#1A7B6E',
    keywords: ['export', 'csv', 'json', 'statistiques', 'statistics', 'anonymisé', 'clipboard', 'presse-papiers'],
  },
  {
    id: 'quiz',
    type: 'tool',
    route: '/quiz',
    color: '#8B5CF6',
    keywords: ['quiz', 'qcm', 'formation', 'training', 'esmo', 'nccn', 'question', 'exam', 'concours'],
  },
  {
    id: 'accessibility',
    type: 'tool',
    route: '/accessibility',
    color: '#1A7B6E',
    keywords: ['accessibilité', 'accessibility', 'texte', 'font', 'contraste', 'contrast', 'vue', 'vision', 'malvoyant'],
  },
  {
    id: 'staging-tnm',
    type: 'reference',
    route: '/staging-tnm',
    color: '#1A7B6E',
    keywords: ['staging', 'tnm', 'ajcc', 't', 'n', 'm', 'taille', 'grade', 'ganglion', 'node', 'classification'],
  },
  {
    id: 'sous-types',
    type: 'reference',
    route: '/sous-types',
    color: '#D64E7B',
    keywords: ['sous-type', 'subtype', 'luminal', 'her2', 'tnbc', 're', 'rp', 'ki67', 'moléculaire', 'molecular'],
  },
  {
    id: 'anatomopathologie',
    type: 'reference',
    route: '/anatomopathologie',
    color: '#8B5CF6',
    keywords: ['anatomopathologie', 'pathology', 'sbr', 'grade', 're', 'rp', 'her2', 'ki67', 'pdl1', 'tils', 'biomarqueur', 'biomarker'],
  },
  {
    id: 'protocoles',
    type: 'reference',
    route: '/protocoles',
    color: '#F59E0B',
    keywords: ['protocole', 'protocol', 'ac-t', 'tc', 'tch', 'fec', 'tac', 'tamoxifène', 'tamoxifen', 'ai', 'inhibiteur aromatase', 'aromatase inhibitor', 'chimiothérapie'],
  },
  {
    id: 'trials',
    type: 'reference',
    route: '/trials',
    color: '#2563EB',
    keywords: ['trial', 'essai', 'keynote', 'monarch', 'paloma', 'monaleesa', 'destiny', 'olympia', 'cleopatra', 'aphinity', 'katherine', 'emilia', 'hera', 'create-x', 'embraca', 'olympiad', 'palbociclib', 'ribociclib', 'abemaciclib', 'olaparib', 'pertuzumab', 'tdxd', 'tdm1', 'immunothérapie', 'immunotherapy', 'cdk46', 'parp', 'brca'],
  },
  {
    id: 'male-breast-cancer',
    type: 'reference',
    route: '/male-breast-cancer',
    color: '#2563EB',
    keywords: ['masculin', 'male', 'homme', 'man', 'brca2', 'tamoxifène', 'orchidectomie', 'orchiectomy'],
  },
  {
    id: 'assessment',
    type: 'calculator',
    route: '/assessment',
    color: '#1A7B6E',
    keywords: ['évaluation', 'assessment', 'patiente', 'patient', 'plan', 'traitement', 'treatment', 'nouveau', 'new'],
  },
  {
    id: 'result',
    type: 'calculator',
    route: '/result',
    color: '#1A7B6E',
    keywords: ['résultat', 'result', 'plan', 'traitement', 'treatment', 'recommandation', 'recommendation', 'suivi', 'follow-up'],
  },
];

const DRUG_ITEMS: SearchableEntry[] = [
  { id: 'doxo', type: 'drug', route: '/drug-doses', color: '#1A7B6E', keywords: ['doxorubicine', 'adriamycin', 'anthracycline', 'ac', 'fac', 'caf'] },
  { id: 'epi', type: 'drug', route: '/drug-doses', color: '#1A7B6E', keywords: ['épirubicine', 'epirubicin', 'farmorubicine', 'anthracycline', 'fec', 'ec'] },
  { id: 'cyclo', type: 'drug', route: '/drug-doses', color: '#1A7B6E', keywords: ['cyclophosphamide', 'endoxan', 'alkylant', 'ac', 'fec'] },
  { id: 'pacli', type: 'drug', route: '/drug-doses', color: '#1A7B6E', keywords: ['paclitaxel', 'taxol', 'taxane', 'weekly', 'hebdomadaire', 'neuropathie'] },
  { id: 'doce', type: 'drug', route: '/drug-doses', color: '#1A7B6E', keywords: ['docétaxel', 'docetaxel', 'taxotere', 'taxane', 'tac', 'tc'] },
  { id: 'carbo', type: 'drug', route: '/drug-doses', color: '#1A7B6E', keywords: ['carboplatine', 'carboplatin', 'calvert', 'auc', 'platine', 'platinum'] },
  { id: 'capecit', type: 'drug', route: '/drug-doses', color: '#1A7B6E', keywords: ['capécitabine', 'capecitabine', 'xeloda', 'fluoropyrimidine', '5-fu', 'oral'] },
  { id: 'gem', type: 'drug', route: '/drug-doses', color: '#1A7B6E', keywords: ['gemcitabine', 'gemzar', 'antimétabolite', 'tpc', 'metastatic'] },
  { id: 'vinor', type: 'drug', route: '/drug-doses', color: '#1A7B6E', keywords: ['vinorelbine', 'navelbine', 'vinca', 'neuropathie'] },
  { id: 'erib', type: 'drug', route: '/drug-doses', color: '#1A7B6E', keywords: ['éribuline', 'eribulin', 'halaven', 'microtubule', 'metastatic'] },
  { id: 'trast', type: 'drug', route: '/drug-doses', color: '#0EA5E9', keywords: ['trastuzumab', 'herceptin', 'anti-her2', 'her2', 'cardio', 'lvef'] },
  { id: 'pert', type: 'drug', route: '/drug-doses', color: '#0EA5E9', keywords: ['pertuzumab', 'perjeta', 'anti-her2', 'her2', 'cleopatra', 'pherexa'] },
  { id: 'tdm1-drug', type: 'drug', route: '/drug-doses', color: '#0EA5E9', keywords: ['tdm1', 'kadcyla', 'trastuzumab emtansine', 'adc', 'anti-her2', 'her2', 'katherine'] },
  { id: 'tdxd-drug', type: 'drug', route: '/drug-doses', color: '#0EA5E9', keywords: ['tdxd', 'enhertu', 'trastuzumab deruxtecan', 'adc', 'her2', 'destiny'] },
  { id: 'tucat', type: 'drug', route: '/drug-doses', color: '#0EA5E9', keywords: ['tucatinib', 'tukysa', 'tki', 'her2', 'her2climb'] },
  { id: 'lapa', type: 'drug', route: '/drug-doses', color: '#0EA5E9', keywords: ['lapatinib', 'tykerb', 'tki', 'her2', 'capecitabine'] },
  { id: 'marget', type: 'drug', route: '/drug-doses', color: '#0EA5E9', keywords: ['margetuximab', 'margenza', 'anti-her2', 'her2', 'sophia'] },
  { id: 'nerat', type: 'drug', route: '/drug-doses', color: '#0EA5E9', keywords: ['nératiniib', 'neratinib', 'nerlynx', 'tki', 'her2', 'extenet', 'loperamide'] },
  { id: 'palbo', type: 'drug', route: '/drug-doses', color: '#8B5CF6', keywords: ['palbociclib', 'ibrance', 'cdk4/6', 'neutropénie', 'cyp3a4', 'rh+'] },
  { id: 'ribo', type: 'drug', route: '/drug-doses', color: '#8B5CF6', keywords: ['ribociclib', 'kisqali', 'cdk4/6', 'qtc', 'natalee', 'monaleesa'] },
  { id: 'abema', type: 'drug', route: '/drug-doses', color: '#8B5CF6', keywords: ['abemaciclib', 'verzenio', 'cdk4/6', 'diarrhée', 'monarche'] },
  { id: 'olapa', type: 'drug', route: '/drug-doses', color: '#D946EF', keywords: ['olaparib', 'lynparza', 'parp', 'gbrca', 'olympia', 'anémie'] },
  { id: 'talazo', type: 'drug', route: '/drug-doses', color: '#D946EF', keywords: ['talazoparib', 'talzenna', 'parp', 'gbrca', 'embraca', 'anémie'] },
  { id: 'pembro-drug', type: 'drug', route: '/drug-doses', color: '#DC2626', keywords: ['pembrolizumab', 'keytruda', 'pd-1', 'immunothérapie', 'tnbc', 'keynote-522', 'irae'] },
  { id: 'atezo', type: 'drug', route: '/drug-doses', color: '#DC2626', keywords: ['atezolizumab', 'tecentriq', 'pd-l1', 'immunothérapie', 'tnbc', 'impassion130'] },
  { id: 'tamox', type: 'drug', route: '/drug-doses', color: '#D64E7B', keywords: ['tamoxifène', 'tamoxifen', 'nolvadex', 'serm', 'cyp2d6', 'thrombose', 'endomètre', 'ht'] },
  { id: 'letro', type: 'drug', route: '/drug-doses', color: '#D64E7B', keywords: ['létrozole', 'letrozole', 'femara', 'ia', 'inhibiteur aromatase', 'ostéoporose', 'cholestérol'] },
  { id: 'anastro', type: 'drug', route: '/drug-doses', color: '#D64E7B', keywords: ['anastrozole', 'arimidex', 'ia', 'inhibiteur aromatase', 'ostéoporose', 'atac'] },
  { id: 'exem', type: 'drug', route: '/drug-doses', color: '#D64E7B', keywords: ['exémestane', 'exemestane', 'aromasin', 'ia', 'inhibiteur aromatase', 'ostéoporose', 'ies'] },
  { id: 'fulve', type: 'drug', route: '/drug-doses', color: '#D64E7B', keywords: ['fulvestrant', 'faslodex', 'serd', 'er', 'falcon', 'pada-1', 'esr1'] },
  { id: 'goser', type: 'drug', route: '/drug-doses', color: '#D64E7B', keywords: ['goséréline', 'goserelin', 'zoladex', 'gnrh', 'ovaire', 'ovarian', 'suppression'] },
  { id: 'evero', type: 'drug', route: '/drug-doses', color: '#F59E0B', keywords: ['évérolimus', 'everolimus', 'afinitor', 'mtor', 'bolero-3', 'mucite'] },
  { id: 'alpel', type: 'drug', route: '/drug-doses', color: '#F59E0B', keywords: ['alpelisib', 'piqray', 'pi3k', 'solar-1', 'hyperglycémie', 'pik3ca'] },
  { id: 'sacitu', type: 'drug', route: '/drug-doses', color: '#F59E0B', keywords: ['sacituzumab', 'trodelvy', 'trop2', 'adc', 'ascent', 'neutropénie'] },
  { id: 'bev', type: 'drug', route: '/drug-doses', color: '#F59E0B', keywords: ['bevacizumab', 'avastin', 'vegf', 'hta', 'proteinuria', 'perforation'] },
];

export const ALL_SEARCH_ENTRIES: SearchableEntry[] = [...TOOL_ITEMS, ...DRUG_ITEMS];

/**
 * Returns the full searchable item list with titles/subtitles resolved via the
 * provided `t` function (searchIndex.<id>.title / .subtitle).
 */
export function getSearchableItems(t: (key: string) => string): SearchableItem[] {
  return ALL_SEARCH_ENTRIES.map((item) => ({
    ...item,
    title: t(`searchIndex.${item.id}.title`),
    subtitle: t(`searchIndex.${item.id}.subtitle`),
  }));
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
export function searchItems(query: string, items: SearchableItem[]): SearchableItem[] {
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

export const SEARCH_TYPE_ICONS: Record<SearchResultType, string> = {
  tool: 'construct-outline',
  drug: 'flask-outline',
  emergency: 'warning-outline',
  reference: 'book-outline',
  calculator: 'calculator-outline',
};
