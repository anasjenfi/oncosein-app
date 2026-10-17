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

const buildQuestions = (t: (k: string) => string): QuizQuestion[] =>
  Array.from({ length: 15 }, (_, n) => {
    const i = n + 1;
    return {
      question: t(`quiz.q${i}.q`),
      options: [t(`quiz.q${i}.o1`), t(`quiz.q${i}.o2`), t(`quiz.q${i}.o3`), t(`quiz.q${i}.o4`)],
      correct: QUIZ_CORRECT[n],
      explanation: t(`quiz.q${i}.exp`),
      category: t(`quiz.q${i}.cat`),
    };
  });

// Correct-answer indices are stable data — never derived from translated text.
const QUIZ_CORRECT = [0, 2, 1, 0, 1, 1, 1, 3, 1, 1, 2, 1, 1, 1, 0];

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

  const QUESTIONS = buildQuestions(t);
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
              {pct >= 80 ? t('quiz.msgHigh') : pct >= 50 ? t('quiz.msgMid') : t('quiz.msgLow')}
            </Text>
          </View>

          <TouchableOpacity
            style={[styles.restartBtn, { backgroundColor: TEAL }]}
            onPress={handleRestart}
            activeOpacity={0.85}
          >
            <Ionicons name="refresh-outline" size={16} color="#FFF" style={{ marginRight: 8 }} />
            <Text style={[styles.restartText, { color: '#FFF', fontFamily: 'Inter-SemiBold' }]}>
              {t('quiz.restart')}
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
          {t('quiz.questionWord')} {current + 1} / {QUESTIONS.length}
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
              <Ionicons name="bulb-outline" size={14} color={AMBER} />  {t('quiz.explanation')}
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
              {t('quiz.validate')}
            </Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.validateBtn, { backgroundColor: TEAL }]}
            onPress={handleNext}
            activeOpacity={0.85}
          >
            <Text style={[styles.validateText, { color: '#FFF', fontFamily: 'Inter-SemiBold' }]}>
              {current < QUESTIONS.length - 1 ? t('quiz.nextQuestion') : t('quiz.seeResult')}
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
