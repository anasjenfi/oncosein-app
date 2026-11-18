import { calvertDose, creatinineMgDl, parseDecimal, type CreatUnit } from '@/utils/clinicalCalc';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';
import {
  computeBSA,
  computeCrCl,
} from '@/constants/clinical-tools';

const TEAL = '#1A7B6E';

export default function QuickDoseWidget() {
  const colors = useColors();
  const router = useRouter();
  const { t } = useLanguage();

  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [age, setAge] = useState('');
  const [creat, setCreat] = useState('');
  // No default unit: µmol/L, mg/L and mg/dL are all in use, and a wrong guess changes the dose silently.
  const [creatUnit, setCreatUnit] = useState<CreatUnit | null>(null);
  const [sex, setSex] = useState<'female' | 'male'>('female');

  const h = parseDecimal(height);
  const w = parseDecimal(weight);
  const validBSA = !isNaN(h) && !isNaN(w) && h > 50 && h < 250 && w > 20 && w < 300;
  const bsa = validBSA ? computeBSA(h, w) : null;

  const a = parseDecimal(age);
  const c = creatUnit ? creatinineMgDl(parseDecimal(creat), creatUnit) : null;
  const validCrCl = bsa !== null && !isNaN(a) && a > 0 && a < 120 && c !== null;
  const crCl = validCrCl ? computeCrCl(a, w, c, sex === 'female') : undefined;
  const creatHint = creat.trim() === '' ? null : !creatUnit ? t('quickDose.pickCreatUnit') : c === null ? t('quickDose.creatImplausible') : null;
  const auc5 = crCl !== undefined ? Math.round(calvertDose(5, crCl)) : undefined;
  const auc6 = crCl !== undefined ? Math.round(calvertDose(6, crCl)) : undefined;

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={styles.cardHeader}>
        <View style={[styles.iconWrap, { backgroundColor: TEAL + '18' }]}>
          <Ionicons name="speedometer-outline" size={18} color={TEAL} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.cardTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
            {t('quickDose.title')}
          </Text>
          <Text style={[styles.cardSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {t('quickDose.sub')}
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.fullBtn, { backgroundColor: TEAL + '12' }]}
          onPress={() => router.push('/dose-calculator' as any)}
          activeOpacity={0.7}
        >
          <Text style={[styles.fullBtnText, { color: TEAL, fontFamily: 'Inter-SemiBold' }]}>
            {t('quickDose.full')}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.inputGrid}>
        <View style={[styles.inputBox, { backgroundColor: colors.background, borderColor: colors.border }]}>
          <Text style={[styles.inputLabel, { color: colors.mutedForeground }]}>{t('quickDose.height')}</Text>
          <TextInput
            style={[styles.input, { color: colors.text }]}
            value={height}
            onChangeText={setHeight}
            keyboardType="decimal-pad"
            placeholder="cm"
            placeholderTextColor={colors.mutedForeground}
          />
        </View>
        <View style={[styles.inputBox, { backgroundColor: colors.background, borderColor: colors.border }]}>
          <Text style={[styles.inputLabel, { color: colors.mutedForeground }]}>{t('quickDose.weight')}</Text>
          <TextInput
            style={[styles.input, { color: colors.text }]}
            value={weight}
            onChangeText={setWeight}
            keyboardType="decimal-pad"
            placeholder="kg"
            placeholderTextColor={colors.mutedForeground}
          />
        </View>
        <View style={[styles.inputBox, { backgroundColor: colors.background, borderColor: colors.border }]}>
          <Text style={[styles.inputLabel, { color: colors.mutedForeground }]}>{t('quickDose.age')}</Text>
          <TextInput
            style={[styles.input, { color: colors.text }]}
            value={age}
            onChangeText={setAge}
            keyboardType="decimal-pad"
            placeholder={t('quickDose.agePlaceholder')}
            placeholderTextColor={colors.mutedForeground}
          />
        </View>
        <View style={[styles.inputBox, { backgroundColor: colors.background, borderColor: colors.border }]}>
          <Text style={[styles.inputLabel, { color: colors.mutedForeground }]}>{t('quickDose.creat')}</Text>
          <TextInput
            style={[styles.input, { color: colors.text }]}
            value={creat}
            onChangeText={setCreat}
            keyboardType="decimal-pad"
            placeholder={creatUnit ?? ''}
            placeholderTextColor={colors.mutedForeground}
          />
        </View>
      </View>

      <View style={styles.sexRow}>
        {(['mg/dL', 'mg/L', 'µmol/L'] as const).map((u) => (
          <TouchableOpacity
            key={u}
            style={[
              styles.sexChip,
              {
                borderColor: creatUnit === u ? TEAL : colors.border,
                backgroundColor: creatUnit === u ? TEAL + '12' : colors.background,
              },
            ]}
            onPress={() => setCreatUnit(u)}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.sexChipText,
                { color: creatUnit === u ? TEAL : colors.mutedForeground, fontFamily: creatUnit === u ? 'Inter-SemiBold' : 'Inter-Regular' },
              ]}
            >
              {t('quickDose.creat')} {u}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      {creatHint && (
        <Text style={[styles.hint, { fontFamily: 'Inter-Medium' }]}>{creatHint}</Text>
      )}

      <View style={styles.sexRow}>
        {(['female', 'male'] as const).map((s) => (
          <TouchableOpacity
            key={s}
            style={[
              styles.sexChip,
              {
                borderColor: sex === s ? TEAL : colors.border,
                backgroundColor: sex === s ? TEAL + '12' : colors.background,
              },
            ]}
            onPress={() => setSex(s)}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.sexChipText,
                { color: sex === s ? TEAL : colors.mutedForeground, fontFamily: sex === s ? 'Inter-SemiBold' : 'Inter-Regular' },
              ]}
            >
              {s === 'female' ? t('quickDose.female') : t('quickDose.male')}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {(bsa !== null || crCl !== undefined) && (
        <View style={styles.resultsRow}>
          {bsa !== null && (
            <View style={[styles.resultPill, { backgroundColor: TEAL + '12', borderColor: TEAL + '30' }]}>
              <Text style={[styles.resultLabel, { color: colors.mutedForeground }]}>BSA</Text>
              <Text style={[styles.resultValue, { color: TEAL, fontFamily: 'Inter-Bold' }]}>{bsa.toFixed(2)} m²</Text>
            </View>
          )}
          {crCl !== undefined && (
            <View style={[styles.resultPill, { backgroundColor: '#3B82F6' + '12', borderColor: '#3B82F6' + '30' }]}>
              <Text style={[styles.resultLabel, { color: colors.mutedForeground }]}>CrCl</Text>
              <Text style={[styles.resultValue, { color: '#3B82F6', fontFamily: 'Inter-Bold' }]}>{Math.round(crCl)} mL/min</Text>
            </View>
          )}
          {auc5 !== undefined && (
            <View style={[styles.resultPill, { backgroundColor: '#F59E0B' + '12', borderColor: '#F59E0B' + '30' }]}>
              <Text style={[styles.resultLabel, { color: colors.mutedForeground }]}>AUC5</Text>
              <Text style={[styles.resultValue, { color: '#B45309', fontFamily: 'Inter-Bold' }]}>{auc5} mg</Text>
            </View>
          )}
          {auc6 !== undefined && (
            <View style={[styles.resultPill, { backgroundColor: '#F59E0B' + '12', borderColor: '#F59E0B' + '30' }]}>
              <Text style={[styles.resultLabel, { color: colors.mutedForeground }]}>AUC6</Text>
              <Text style={[styles.resultValue, { color: '#B45309', fontFamily: 'Inter-Bold' }]}>{auc6} mg</Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 16, borderWidth: 1, padding: 14, marginBottom: 16 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  iconWrap: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  cardTitle: { fontSize: 14 },
  cardSub: { fontSize: 11, marginTop: 1 },
  fullBtn: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8, marginLeft: 8 },
  fullBtnText: { fontSize: 11 },
  inputGrid: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  inputBox: { flex: 1, borderRadius: 10, borderWidth: 1, paddingHorizontal: 8, paddingVertical: 6 },
  inputLabel: { fontSize: 9, fontFamily: 'Inter-Medium', marginBottom: 2 },
  input: { fontSize: 15, fontFamily: 'Inter-SemiBold', padding: 0 },
  sexRow: { flexDirection: 'row', marginBottom: 10 },
  sexChip: { flex: 1, alignItems: 'center', paddingVertical: 6, borderRadius: 8, borderWidth: 1, marginRight: 8 },
  sexChipText: { fontSize: 12 },
  hint: { fontSize: 11, color: '#B45309', marginBottom: 10 },
  resultsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  resultPill: { flex: 1, minWidth: 70, alignItems: 'center', paddingVertical: 8, paddingHorizontal: 6, borderRadius: 10, borderWidth: 1 },
  resultLabel: { fontSize: 9, fontFamily: 'Inter-Medium', marginBottom: 2, textTransform: 'uppercase' as const },
  resultValue: { fontSize: 14, letterSpacing: -0.3 },
});
