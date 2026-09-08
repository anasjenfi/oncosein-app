import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Stack } from 'expo-router';
import React, { useState } from 'react';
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

const TEAL = '#1A7B6E';
const AMBER = '#F59E0B';
const GREEN = '#22C55E';
const RED = '#EF4444';

function RadioGroup({
  label, value, onChange, options, colors,
}: {
  label: string;
  value: number | null;
  onChange: (v: number) => void;
  options: { value: number; label: string; color?: string }[];
  colors: any;
}) {
  return (
    <View style={{ marginBottom: 14 }}>
      <Text style={{ fontFamily: 'Inter-SemiBold', fontSize: 13, color: colors.text, marginBottom: 8 }}>
        {label}
      </Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        {options.map((o) => {
          const isSel = value === o.value;
          return (
            <TouchableOpacity
              key={o.value}
              activeOpacity={0.7}
              onPress={() => { Haptics.selectionAsync(); onChange(o.value); }}
              style={{
                paddingHorizontal: 12,
                paddingVertical: 8,
                borderRadius: 10,
                borderWidth: 1.5,
                borderColor: isSel ? (o.color || TEAL) : colors.border,
                backgroundColor: isSel ? (o.color || TEAL) + '15' : colors.card,
                marginRight: 8,
                marginBottom: 8,
              }}
            >
              <Text style={{
                fontFamily: isSel ? 'Inter-SemiBold' : 'Inter-Medium',
                fontSize: 12,
                color: isSel ? (o.color || TEAL) : colors.text,
              }}>
                {o.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

export default function NPICalculatorScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === 'web' ? 67 : insets.top;

  const [size, setSize] = useState('');
  const [grade, setGrade] = useState<number | null>(null);
  const [nodes, setNodes] = useState<number | null>(null);
  const [result, setResult] = useState<{ npi: number; group: string; color: string; sg: string } | null>(null);

  const calculate = () => {
    const s = parseFloat(size);
    if (isNaN(s) || grade === null || nodes === null) return;
    const npi = 0.2 * s + grade + nodes;
    let group = '';
    let color = '';
    let sg = '';
    if (npi <= 2.4) { group = 'Excellent pronostic'; color = GREEN; sg = 'SG à 5 ans ~ 95%'; }
    else if (npi <= 3.4) { group = 'Bon pronostic'; color = TEAL; sg = 'SG à 5 ans ~ 85%'; }
    else if (npi <= 5.4) { group = 'Pronostic modéré'; color = AMBER; sg = 'SG à 5 ans ~ 70%'; }
    else { group = 'Mauvais pronostic'; color = RED; sg = 'SG à 5 ans ~ 50%'; }
    setResult({ npi, group, color, sg });
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingTop: topPad + 16, paddingBottom: 100 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.header, { backgroundColor: TEAL + '12', borderColor: TEAL + '30' }]}>
          <Ionicons name="calculator-outline" size={28} color={TEAL} />
          <View style={{ marginLeft: 12, flex: 1 }}>
            <Text style={[styles.headerTitle, { color: TEAL, fontFamily: 'Inter-Bold' }]}>
              NPI — Nottingham Prognostic Index
            </Text>
            <Text style={[styles.headerSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              NPI = 0,2 × Taille (mm) + Grade SBR + Score ganglionnaire
            </Text>
          </View>
        </View>

        {/* Inputs */}
        <View style={[styles.form, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.label, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
            {t('toolScreens.npiTumorSize')}
          </Text>
          <TextInput
            style={[styles.input, { borderColor: colors.border, color: colors.text, fontFamily: 'Inter-Medium' }]}
            value={size}
            onChangeText={setSize}
            keyboardType="numeric"
            placeholder="Ex: 25"
            placeholderTextColor={colors.mutedForeground}
          />

          <RadioGroup
            label={t('toolScreens.npiGrade')}
            value={grade}
            onChange={setGrade}
            colors={colors}
            options={[
              { value: 1, label: 'Grade 1 (bien différencié)', color: GREEN },
              { value: 2, label: 'Grade 2 (modérément)', color: AMBER },
              { value: 3, label: 'Grade 3 (peu différencié)', color: RED },
            ]}
          />

          <RadioGroup
            label={t('toolScreens.npiNodes')}
            value={nodes}
            onChange={setNodes}
            colors={colors}
            options={[
              { value: 1, label: 'N0 (pas de ganglion)', color: GREEN },
              { value: 2, label: 'N1-N3 (1-9 ganglions)', color: AMBER },
              { value: 3, label: 'N>3 (≥ 10 ganglions)', color: RED },
            ]}
          />

          <TouchableOpacity
            style={[styles.calcBtn, { backgroundColor: TEAL }]}
            onPress={calculate}
            activeOpacity={0.85}
          >
            <Ionicons name="calculator-outline" size={16} color="#FFF" style={{ marginRight: 8 }} />
            <Text style={[styles.calcText, { color: '#FFF', fontFamily: 'Inter-SemiBold' }]}>
              {t('toolScreens.npiCalculate')}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Result */}
        {result && (
          <View style={[styles.resultCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.resultLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
              NPI
            </Text>
            <Text style={[styles.resultValue, { color: result.color, fontFamily: 'Inter-Bold' }]}>
              {result.npi.toFixed(1)}
            </Text>
            <Text style={[styles.resultGroup, { color: result.color, fontFamily: 'Inter-SemiBold' }]}>
              {result.group}
            </Text>
            <Text style={[styles.resultSg, { color: colors.text, fontFamily: 'Inter-Regular' }]}>
              {result.sg}
            </Text>

            <View style={[styles.scale, { backgroundColor: colors.muted }]}>
              <Text style={[styles.scaleTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
                {t('toolScreens.npiScale')}
              </Text>
              <View style={styles.scaleRow}>
                <Text style={[styles.scaleRange, { color: GREEN, fontFamily: 'Inter-SemiBold' }]}>≤ 2,4</Text>
                <Text style={[styles.scaleLabel, { color: colors.text, fontFamily: 'Inter-Regular' }]}>Excellent — SG 5 ans ~ 95%</Text>
              </View>
              <View style={styles.scaleRow}>
                <Text style={[styles.scaleRange, { color: TEAL, fontFamily: 'Inter-SemiBold' }]}>2,4 – 3,4</Text>
                <Text style={[styles.scaleLabel, { color: colors.text, fontFamily: 'Inter-Regular' }]}>Bon — SG 5 ans ~ 85%</Text>
              </View>
              <View style={styles.scaleRow}>
                <Text style={[styles.scaleRange, { color: AMBER, fontFamily: 'Inter-SemiBold' }]}>3,4 – 5,4</Text>
                <Text style={[styles.scaleLabel, { color: colors.text, fontFamily: 'Inter-Regular' }]}>Modéré — SG 5 ans ~ 70%</Text>
              </View>
              <View style={styles.scaleRow}>
                <Text style={[styles.scaleRange, { color: RED, fontFamily: 'Inter-SemiBold' }]}>{'>'} 5,4</Text>
                <Text style={[styles.scaleLabel, { color: colors.text, fontFamily: 'Inter-Regular' }]}>Mauvais — SG 5 ans ~ 50%</Text>
              </View>
            </View>
          </View>
        )}

        <View style={[styles.ref, { backgroundColor: colors.muted }]}>
          <Text style={[styles.refText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            Ref: Galea MH et al. Lancet 1992;339(8786):395-8. — NPI validé sur 3 751 patientes
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { paddingHorizontal: 16 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 16,
  },
  headerTitle: { fontSize: 16 },
  headerSub: { fontSize: 12, marginTop: 2 },
  form: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
    marginBottom: 12,
  },
  label: { fontSize: 13, marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    fontSize: 14,
    marginBottom: 14,
  },
  calcBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
  },
  calcText: { fontSize: 15 },
  resultCard: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 18,
    alignItems: 'center',
    marginBottom: 12,
  },
  resultLabel: { fontSize: 12, marginBottom: 4 },
  resultValue: { fontSize: 48 },
  resultGroup: { fontSize: 16, marginTop: 4 },
  resultSg: { fontSize: 13, marginTop: 6 },
  scale: {
    borderRadius: 12,
    padding: 12,
    marginTop: 14,
    width: '100%',
  },
  scaleTitle: { fontSize: 12, marginBottom: 8 },
  scaleRow: { flexDirection: 'row', marginBottom: 5 },
  scaleRange: { fontSize: 12, width: 70 },
  scaleLabel: { fontSize: 12, flex: 1 },
  ref: {
    borderRadius: 10,
    padding: 10,
    marginBottom: 20,
  },
  refText: { fontSize: 10, lineHeight: 15 },
});
