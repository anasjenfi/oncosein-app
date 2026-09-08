import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Stack } from 'expo-router';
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

const TEAL = '#1A7B6E';
const AMBER = '#F59E0B';
const GREEN = '#22C55E';
const RED = '#EF4444';

interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  category: string;
}

const QUESTIONS: QuizQuestion[] = [
  {
    question: "Quel est le traitement de 1ère ligne standard pour un cancer du sein HER2+ métastatique ?",
    options: [
      "Trastuzumab + Pertuzumab + Taxane (CLEOPATRA)",
      "T-DXd seul",
      "T-DM1",
      "Chimiothérapie seule",
    ],
    correct: 0,
    explanation: "CLEOPATRA (NEJM 2012) : pertuzumab + trastuzumab + docétaxel = OS > 57 mois. T-DXd est réservé à la 2ème ligne (DESTINY-Breast03).",
    category: "HER2+ Métastatique",
  },
  {
    question: "Dans quel sous-type peut-on utiliser un CDK4/6 inhibiteur en 1ère ligne métastatique ?",
    options: [
      "HER2+",
      "Triple Négatif",
      "Luminal A ou B (RH+/HER2-)",
      "Tous les sous-types",
    ],
    correct: 2,
    explanation: "PALOMA-2, MONALEESA-2/7, MONARCH-3 : CDK4/6i + IA/Fulvestrant en 1ère ligne pour RH+/HER2- métastatique. Pas d'indication en HER2+ ou TN.",
    category: "Luminal Métastatique",
  },
  {
    question: "Quelle est la valeur seuil du score CPS (PD-L1) pour l'indication du pembrolizumab en 1ère ligne TN ?",
    options: [
      "CPS ≥ 1",
      "CPS ≥ 10",
      "CPS ≥ 50",
      "N'importe quelle valeur",
    ],
    correct: 1,
    explanation: "KEYNOTE-355 (NEJM 2020) : pembrolizumab + chimiothérapie améliore PFS et OS si CPS ≥ 10. Aucun bénéfice si CPS < 10.",
    category: "Triple Négatif",
  },
  {
    question: "Quel est le critère d'éligibilité pour l'olaparib adjuvant (OlympiA) ?",
    options: [
      "gBRCA1/2 muté + stade II-III + HER2-",
      "gBRCA1/2 muté + stade I",
      "Tous les sous-types BRCA+",
      "Uniquement TN métastatique",
    ],
    correct: 0,
    explanation: "OlympiA (NEJM 2021) : gBRCA1/2 muté + HER2- + stade II-III (haut risque) → iDFS HR 0,63. Inclus TN et RH+/HER2-.",
    category: "gBRCA & PARP",
  },
  {
    question: "Quelle est la définition de la pCR (réponse pathologique complète) après chimiothérapie néoadjuvante ?",
    options: [
      "Absence de tumeur résiduelle à l'imagerie",
      "Absence de tumeur invasive + absence de métastases ganglionnaires (ypT0/is ypN0)",
      "Réduction de 50% de la taille tumorale",
      "Absence de tumeur invasive uniquement",
    ],
    correct: 1,
    explanation: "ypT0/is ypN0 = pas de tumeur invasive résiduelle (DCIS autorisé) + pas de métastases ganglionnaires. C'est le critère standard (CTNeoBC).",
    category: "Néoadjuvant",
  },
  {
    question: "Quel médicament doit être administré à une patiente HER2+ non-pCR après chimiothérapie néoadjuvante ?",
    options: [
      "T-DXd",
      "T-DM1 (KATHERINE)",
      "Trastuzumab seul",
      "Pertuzumab seul",
    ],
    correct: 1,
    explanation: "KATHERINE (NEJM 2019) : T-DM1 14 cycles en adjuvant après non-pCR → iDFS HR 0,50 vs trastuzumab seul. Standard de soins.",
    category: "Adjuvant HER2+",
  },
  {
    question: "Quel est le traitement de choix pour le syndrome médullaire compressif oncologique ?",
    options: [
      "Chimiothérapie systémique seule",
      "Dexaméthasone + radiothérapie urgente (à 24h)",
      "Chirurgie systématique",
      "Biphosphonate seul",
    ],
    correct: 1,
    explanation: "SMC : dexaméthasone 10 mg IV 4×/j + RT 20 Gy/5 fr ou 30 Gy/10 fr dans les 24h. Chirurgie seulement si échec RT ou compression unique.",
    category: "Urgences",
  },
  {
    question: "Quelle est la dose de radiothérapie conventionnelle pour le cancer du sein après tumorectomie ?",
    options: [
      "40 Gy en 15 fractions (FAST-Forward)",
      "50 Gy en 25 fractions + boost 10-16 Gy",
      "26 Gy en 5 fractions (FAST-Forward)",
      "Toutes les réponses sont correctes",
    ],
    correct: 3,
    explanation: "50 Gy/25 fr + boost = standard historique. 40 Gy/15 fr (START B) et 26 Gy/5 fr (FAST-Forward) sont également validés (non-infériorité).",
    category: "Radiothérapie",
  },
  {
    question: "Dans quel cas peut-on proposer de l'abemaciclib en adjuvant ?",
    options: [
      "Tout patient RH+/HER2- stade II-III",
      "monarchE : N+ ≥ 4, grade 3, ou T ≥ 5 cm + Ki67 ≥ 20%",
      "Seulement si non-pCR",
      "Uniquement en métastatique",
    ],
    correct: 1,
    explanation: "monarchE (JCO 2021) : abemaciclib 2 ans + endocrine adjuvant si N+ ≥ 4, grade 3, ou T ≥ 5 cm + Ki67 ≥ 20%. iDFS HR 0,70.",
    category: "Adjuvant Luminal",
  },
  {
    question: "Quel est le mécanisme de résistance au tamoxifène lié au CYP2D6 ?",
    options: [
      "Tamoxifène est inactivé par le CYP2D6",
      "Tamoxifène est converti en endoxifène (actif) par le CYP2D6",
      "CYP2D6 augmente la clairance du tamoxifène",
      "Aucun lien entre CYP2D6 et tamoxifène",
    ],
    correct: 1,
    explanation: "Tamoxifène est un prodrug : CYP2D6 le convertit en endoxifène (100x plus puissant). Métaboliseurs lents (PM) = moins d'endoxifène = moins d'efficacité.",
    category: "Pharmacologie",
  },
  {
    question: "Quelle toxicité cardiaque doit être surveillée avec le trastuzumab déruxtecan (T-DXd) ?",
    options: [
      "Hypertension artérielle",
      "Fibrillation auriculaire",
      "Pneumopathie interstitielle (ILD)",
      "Embolie pulmonaire",
    ],
    correct: 2,
    explanation: "T-DXd : ILD/pneumopathie interstitielle dans 10-15% (grade ≥ 3 dans 2-3%). Surveillance radiologique + arrêt si suspicion. Cardiotoxicité moins fréquente qu'avec trastuzumab.",
    category: "Toxicité",
  },
  {
    question: "Quel est le stade AJCC d'un cancer T2 N1 M0 ?",
    options: [
      "Stade IIA",
      "Stade IIB",
      "Stade IIIA",
      "Stade I",
    ],
    correct: 0,
    explanation: "AJCC 8e : T2 N1 M0 = Stade IIA. T2 = 2-5 cm, N1 = 1-3 ganglions axillaires, M0 = pas de métastase à distance.",
    category: "Staging",
  },
  {
    question: "Pourquoi une femme ≥ 65 ans avec cancer du sein doit-elle avoir un score G8 ?",
    options: [
      "Pour évaluer l'éligibilité à la chimiothérapie",
      "Pour détecter la fragilité gériatrique (SIOG Fit/Vulnérable/Fragile)",
      "Pour calculer la dose de chimiothérapie",
      "Pour évaluer le risque cardiaque",
    ],
    correct: 1,
    explanation: "G8 ≤ 14 → EGS complète (SIOG/ESMO). Classifie Fit/Vulnérable/Fragile. Impacte la décision de chimio vs endocrine seule et la tolérance.",
    category: "Oncogériatrie",
  },
  {
    question: "Quel est le traitement de 2ème ligne recommandé dans un TN métastatique BRCA+ ?",
    options: [
      "Sacituzumab govitecan",
      "Olaparib (OlympiAD) — PFS 7,0 mois",
      "Pembrolizumab",
      "Capécitabine",
    ],
    correct: 1,
    explanation: "OlympiAD (NEJM 2017) : olaparib 300 mg × 2/j en TN métastatique BRCA+ → PFS 7,0 mois vs 4,2 mois chimiothérapie (HR 0,58). Alternative : talazoparib.",
    category: "Triple Négatif",
  },
  {
    question: "Quel est l'intervalle de surveillance recommandé après traitement d'un cancer du sein pendant les 2 premières années ?",
    options: [
      "Tous les 3 mois",
      "Tous les 6 mois",
      "Tous les 12 mois",
      "Uniquement si symptômes",
    ],
    correct: 0,
    explanation: "ESMO/NCCN : surveillance clinique + mammographie tous les 3-6 mois les 2 premières années, puis 6 mois années 3-5, puis annuel. Échographie si besoin.",
    category: "Surveillance",
  },
];

export default function QuizScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const topPad = Platform.OS === 'web' ? 67 : insets.top;

  const q = QUESTIONS[current];

  const handleSelect = (idx: number) => {
    if (showAnswer) return;
    Haptics.selectionAsync();
    setSelected(idx);
  };

  const handleValidate = () => {
    if (selected === null) return;
    Haptics.notificationAsync(
      selected === q.correct
        ? Haptics.NotificationFeedbackType.Success
        : Haptics.NotificationFeedbackType.Error
    );
    if (selected === q.correct) setScore(s => s + 1);
    setShowAnswer(true);
  };

  const handleNext = () => {
    if (current < QUESTIONS.length - 1) {
      setCurrent(c => c + 1);
      setSelected(null);
      setShowAnswer(false);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrent(0);
    setSelected(null);
    setShowAnswer(false);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    const pct = Math.round((score / QUESTIONS.length) * 100);
    const color = pct >= 80 ? GREEN : pct >= 50 ? AMBER : RED;
    return (
      <View style={[styles.root, { backgroundColor: colors.background }]}>
        <ScrollView
          contentContainerStyle={[styles.scroll, { paddingTop: topPad + 40, paddingBottom: 100 }]}
          showsVerticalScrollIndicator={false}
        >
          <View style={{ alignItems: 'center', marginBottom: 24 }}>
            <View style={[styles.scoreRing, { backgroundColor: color + '18', borderColor: color + '40' }]}>
              <Text style={[styles.scoreValue, { color, fontFamily: 'Inter-Bold' }]}>{pct}%</Text>
              <Text style={[styles.scoreLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                {score} / {QUESTIONS.length}
              </Text>
            </View>
            <Text style={[styles.scoreMsg, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
              {pct >= 80 ? 'Excellent ! Vous maîtrisez les guidelines.' : pct >= 50 ? 'Bon résultat. Quelques révisions nécessaires.' : 'Continuez à vous entraîner. Les guidelines évoluent constamment.'}
            </Text>
          </View>

          <TouchableOpacity
            style={[styles.restartBtn, { backgroundColor: TEAL }]}
            onPress={handleRestart}
            activeOpacity={0.85}
          >
            <Ionicons name="refresh-outline" size={16} color="#FFF" style={{ marginRight: 8 }} />
            <Text style={[styles.restartText, { color: '#FFF', fontFamily: 'Inter-SemiBold' }]}>
              Recommencer
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingTop: topPad + 16, paddingBottom: 100 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Progress */}
        <View style={[styles.progressBar, { backgroundColor: colors.muted }]}>
          <View style={[styles.progressFill, { backgroundColor: TEAL, width: `${((current) / QUESTIONS.length) * 100}%` }]} />
        </View>
        <Text style={[styles.progressText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          Question {current + 1} / {QUESTIONS.length}
        </Text>

        {/* Category */}
        <View style={[styles.catBadge, { backgroundColor: TEAL + '18' }]}>
          <Text style={[styles.catText, { color: TEAL, fontFamily: 'Inter-SemiBold' }]}>{q.category}</Text>
        </View>

        {/* Question */}
        <Text style={[styles.question, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
          {q.question}
        </Text>

        {/* Options */}
        {q.options.map((opt, i) => {
          const isSelected = selected === i;
          const isCorrect = i === q.correct;
          const isWrong = showAnswer && isSelected && !isCorrect;
          const isRevealedCorrect = showAnswer && isCorrect;
          let bg = colors.card;
          let border = colors.border;
          let textCol = colors.text;
          if (isRevealedCorrect) { bg = GREEN + '15'; border = GREEN; textCol = GREEN; }
          else if (isWrong) { bg = RED + '15'; border = RED; textCol = RED; }
          else if (isSelected) { bg = TEAL + '15'; border = TEAL; textCol = TEAL; }

          return (
            <TouchableOpacity
              key={i}
              style={[styles.option, { backgroundColor: bg, borderColor: border }]}
              onPress={() => handleSelect(i)}
              activeOpacity={0.7}
              disabled={showAnswer}
            >
              <View style={[styles.optDot, { borderColor: border }]}>
                {isSelected && <View style={[styles.optDotInner, { backgroundColor: textCol }]} />}
                {isRevealedCorrect && <Ionicons name="checkmark" size={12} color={GREEN} />}
                {isWrong && <Ionicons name="close" size={12} color={RED} />}
              </View>
              <Text style={[styles.optText, { color: textCol, fontFamily: 'Inter-Medium' }]}>
                {opt}
              </Text>
            </TouchableOpacity>
          );
        })}

        {/* Explanation */}
        {showAnswer && (
          <View style={[styles.explanation, { backgroundColor: colors.muted }]}>
            <Text style={[styles.explTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
              <Ionicons name="bulb-outline" size={14} color={AMBER} />  Explication
            </Text>
            <Text style={[styles.explText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>
              {q.explanation}
            </Text>
          </View>
        )}

        {/* Buttons */}
        {!showAnswer ? (
          <TouchableOpacity
            style={[styles.validateBtn, {
              backgroundColor: selected !== null ? TEAL : colors.muted,
            }]}
            onPress={handleValidate}
            disabled={selected === null}
            activeOpacity={0.85}
          >
            <Text style={[styles.validateText, { color: selected !== null ? '#FFF' : colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>
              Valider
            </Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.validateBtn, { backgroundColor: TEAL }]}
            onPress={handleNext}
            activeOpacity={0.85}
          >
            <Text style={[styles.validateText, { color: '#FFF', fontFamily: 'Inter-SemiBold' }]}>
              {current < QUESTIONS.length - 1 ? 'Question suivante' : 'Voir le résultat'}
            </Text>
            <Ionicons name="chevron-forward" size={16} color="#FFF" style={{ marginLeft: 6 }} />
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { paddingHorizontal: 16 },
  progressBar: {
    height: 4,
    borderRadius: 2,
    marginBottom: 8,
    marginTop: 4,
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  progressText: { fontSize: 11, marginBottom: 12 },
  catBadge: {
    alignSelf: 'flex-start',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 12,
  },
  catText: { fontSize: 11 },
  question: {
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 18,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1.5,
    marginBottom: 8,
  },
  optDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  optDotInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  optText: { flex: 1, fontSize: 13, lineHeight: 18 },
  explanation: {
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    marginTop: 6,
  },
  explTitle: { fontSize: 12, marginBottom: 6 },
  explText: { fontSize: 12, lineHeight: 17 },
  validateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
  },
  validateText: { fontSize: 15 },
  scoreRing: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    marginBottom: 12,
  },
  scoreValue: { fontSize: 36 },
  scoreLabel: { fontSize: 14, marginTop: 2 },
  scoreMsg: { fontSize: 14, textAlign: 'center', marginHorizontal: 20 },
  restartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    marginHorizontal: 20,
  },
  restartText: { fontSize: 15 },
});
