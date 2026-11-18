import { Ionicons } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';
import { creatinineMgDl, parseDecimal, type CreatUnit } from '@/utils/clinicalCalc';
import {
  buildPROTOCOLS,
  computeBSA,
  computeCrCl,
  computeProtocolDoses,
  protocolNeedsCrCl,
  type Protocol,
  type ComputedDrug,
} from '@/constants/clinical-tools';

const URGENCY_ICON: Record<string, string> = {
  routine: 'information-circle-outline',
  important: 'alert-circle-outline',
  critical: 'warning-outline',
};

function InputField({
  label,
  value,
  onChange,
  unit,
  placeholder,
  colors,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  unit: string;
  placeholder: string;
  colors: ReturnType<typeof useColors>;
}) {
  return (
    <View style={[f.inputBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Text style={[f.inputLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>{label}</Text>
      <View style={f.inputRow}>
        <TextInput
          style={[f.input, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}
          value={value}
          onChangeText={onChange}
          keyboardType="decimal-pad"
          placeholder={placeholder}
          placeholderTextColor={colors.mutedForeground}
        />
        <Text style={[f.inputUnit, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>{unit}</Text>
      </View>
    </View>
  );
}

function ResultPill({
  label,
  value,
  color,
  colors,
}: {
  label: string;
  value: string;
  color: string;
  colors: ReturnType<typeof useColors>;
}) {
  return (
    <View style={[f.pill, { backgroundColor: color + '15', borderColor: color + '40' }]}>
      <Text style={[f.pillLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>{label}</Text>
      <Text style={[f.pillValue, { color, fontFamily: 'Inter-Bold' }]}>{value}</Text>
    </View>
  );
}

export default function DoseCalculatorScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [age, setAge] = useState('');
  const [creat, setCreat] = useState('');
  // No default unit: µmol/L, mg/L and mg/dL are all in use, and a wrong guess changes the dose silently.
  const [creatUnit, setCreatUnit] = useState<CreatUnit | null>(null);
  const [sex, setSex] = useState<'female' | 'male'>('female');
  const protocols = useMemo(() => buildPROTOCOLS(t), [t]);
  const [selectedProtocolId, setSelectedProtocolId] = useState<string | null>(null);
  const selectedProtocol: Protocol | null = protocols.find((p) => p.id === selectedProtocolId) ?? null;

  const h = parseDecimal(height);
  const w = parseDecimal(weight);
  const validBSA = !isNaN(h) && !isNaN(w) && h > 50 && h < 250 && w > 20 && w < 300;
  const bsa = validBSA ? computeBSA(h, w) : null;

  const a = parseDecimal(age);
  const c = creatUnit ? creatinineMgDl(parseDecimal(creat), creatUnit) : null;
  const validCrCl = bsa !== null && !isNaN(a) && a > 0 && a < 120 && c !== null;
  const crCl = validCrCl ? computeCrCl(a, w, c, sex === 'female') : undefined;
  const creatHint = creat.trim() === '' ? null : !creatUnit ? t('quickDose.pickCreatUnit') : c === null ? t('quickDose.creatImplausible') : null;

  const needsCrCl = selectedProtocol ? protocolNeedsCrCl(selectedProtocol) : false;
  const doses: ComputedDrug[] = bsa && selectedProtocol
    ? computeProtocolDoses(t, selectedProtocol, bsa, w, crCl)
    : [];

  const hasAllForDoses = bsa !== null && selectedProtocol !== null && (!needsCrCl || crCl !== undefined);

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Stack.Screen options={{ title: t('nav.doseCalc') }} />
      <ScrollView
        style={[f.root, { backgroundColor: colors.background }]}
        contentContainerStyle={f.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={[f.sectionTitle, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
          {t('toolScreens.patientParams')}
        </Text>

        <View style={f.inputRow2}>
          <View style={{ flex: 1, marginRight: 10 }}>
            <InputField label={t('quickDose.height')} value={height} onChange={setHeight} unit="cm" placeholder={`${t('toolScreens.exAbbr')} 165`} colors={colors} />
          </View>
          <View style={{ flex: 1 }}>
            <InputField label={t('quickDose.weight')} value={weight} onChange={setWeight} unit="kg" placeholder={`${t('toolScreens.exAbbr')} 62`} colors={colors} />
          </View>
        </View>

        {bsa !== null && (
          <View style={f.pillRow}>
            <ResultPill label={t('toolScreens.bsaLabel')} value={`${bsa.toFixed(2)} m²`} color="#1A7B6E" colors={colors} />
            <Text style={[f.formulaHint, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
              {t('toolScreens.bsaFormula')}
            </Text>
          </View>
        )}

        {needsCrCl && (
          <>
            <View style={[f.separator, { backgroundColor: colors.border }]} />
            <Text style={[f.sectionTitle, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
              {t('toolScreens.calvertSection')}
            </Text>

            <View style={f.inputRow2}>
              <View style={{ flex: 1, marginRight: 10 }}>
                <InputField label={t('quickDose.age')} value={age} onChange={setAge} unit={t('quickDose.agePlaceholder')} placeholder={`${t('toolScreens.exAbbr')} 52`} colors={colors} />
              </View>
              <View style={{ flex: 1 }}>
                <InputField label={t('toolScreens.creatineLabel')} value={creat} onChange={setCreat} unit={creatUnit ?? ''} placeholder={`${t('toolScreens.exAbbr')} ${creatUnit === 'µmol/L' ? '72' : creatUnit === 'mg/L' ? '8.2' : '0.82'}`} colors={colors} />
              </View>
            </View>

            <View style={f.sexRow}>
              {(['mg/dL', 'mg/L', 'µmol/L'] as const).map((u) => (
                <TouchableOpacity
                  key={u}
                  style={[
                    f.sexBtn,
                    { borderColor: creatUnit === u ? colors.primary : colors.border, backgroundColor: creatUnit === u ? colors.primary + '12' : colors.card },
                  ]}
                  onPress={() => setCreatUnit(u)}
                  activeOpacity={0.8}
                >
                  <Text style={[f.sexBtnText, { color: creatUnit === u ? colors.primary : colors.mutedForeground, fontFamily: creatUnit === u ? 'Inter-SemiBold' : 'Inter-Regular' }]}>
                    {u}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            {creatHint && (
              <Text style={[f.creatHint, { fontFamily: 'Inter-Medium' }]}>{creatHint}</Text>
            )}

            <View style={f.sexRow}>
              {(['female', 'male'] as const).map((s) => (
                <TouchableOpacity
                  key={s}
                  style={[
                    f.sexBtn,
                    { borderColor: sex === s ? colors.primary : colors.border, backgroundColor: sex === s ? colors.primary + '12' : colors.card },
                  ]}
                  onPress={() => setSex(s)}
                  activeOpacity={0.8}
                >
                  <Text style={[f.sexBtnText, { color: sex === s ? colors.primary : colors.mutedForeground, fontFamily: sex === s ? 'Inter-SemiBold' : 'Inter-Regular' }]}>
                    {s === 'female' ? t('quickDose.female') : t('quickDose.male')}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {crCl !== undefined && (
              <View style={f.pillRow}>
                <ResultPill label={t('toolScreens.crclLabel')} value={`${Math.round(crCl)} mL/min`} color="#3B82F6" colors={colors} />
                <Text style={[f.formulaHint, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                  {t('toolScreens.carboDoseFormula')}
                </Text>
              </View>
            )}
          </>
        )}

        <View style={[f.separator, { backgroundColor: colors.border }]} />
        <Text style={[f.sectionTitle, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
          {t('toolScreens.protocol')}
        </Text>

        {protocols.map((p) => (
          <TouchableOpacity
            key={p.id}
            style={[
              f.protocolCard,
              {
                backgroundColor: selectedProtocol?.id === p.id ? p.color + '10' : colors.card,
                borderColor: selectedProtocol?.id === p.id ? p.color : colors.border,
                marginBottom: 8,
              },
            ]}
            onPress={() => setSelectedProtocolId(selectedProtocol?.id === p.id ? null : p.id)}
            activeOpacity={0.8}
          >
            <View style={[f.protocolDot, { backgroundColor: p.color }]} />
            <View style={{ flex: 1 }}>
              <Text style={[f.protocolShort, { color: selectedProtocol?.id === p.id ? p.color : colors.text, fontFamily: 'Inter-Bold' }]}>
                {p.shortName}
              </Text>
              <Text style={[f.protocolName, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                {p.indication}
              </Text>
            </View>
            <View style={[f.cycleTag, { backgroundColor: colors.muted }]}>
              <Text style={[f.cycleTagText, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
                {t('toolScreens.cyclesInterval').replace('{0}', String(p.totalCycles)).replace('{1}', String(p.cycleInterval))}
              </Text>
            </View>
          </TouchableOpacity>
        ))}

        {selectedProtocol && !hasAllForDoses && needsCrCl && crCl === undefined && (
          <View style={[f.infoBox, { backgroundColor: '#3B82F610', borderColor: '#3B82F630' }]}>
            <Ionicons name="information-circle-outline" size={14} color="#3B82F6" style={{ marginRight: 8 }} />
            <Text style={[f.infoText, { color: '#3B82F6', fontFamily: 'Inter-Regular' }]}>
              {t('toolScreens.carboInfo')}
            </Text>
          </View>
        )}

        {hasAllForDoses && doses.length > 0 && (
          <>
            <View style={[f.separator, { backgroundColor: colors.border }]} />
            <Text style={[f.sectionTitle, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
              {t('toolScreens.calculatedDoses')} — {selectedProtocol!.shortName}
            </Text>

            <View style={[f.doseTable, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={[f.tableHeader, { backgroundColor: colors.muted, borderBottomColor: colors.border }]}>
                <Text style={[f.thDrug, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>{t('toolScreens.drug')}</Text>
                <Text style={[f.thDose, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>{t('toolScreens.calculatedDose')}</Text>
                <Text style={[f.thRoute, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>{t('toolScreens.route')}</Text>
              </View>
              {doses.map((drug, i) => (
                <View key={drug.name} style={[f.tableRow, i < doses.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border + '60' }]}>
                  <View style={f.thDrug}>
                    <Text style={[f.drugName, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>{drug.name}</Text>
                    <Text style={[f.drugFormula, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{drug.doseFormula}</Text>
                    {drug.notes && (
                      <Text style={[f.drugNote, { color: '#3B82F6', fontFamily: 'Inter-Regular' }]}>{drug.notes}</Text>
                    )}
                  </View>
                  <View style={f.thDose}>
                    {drug.computedMg !== null && !drug.isFixed ? (
                      <Text style={[f.doseValue, { color: selectedProtocol!.color, fontFamily: 'Inter-Bold' }]}>
                        {drug.computedMg} mg
                      </Text>
                    ) : drug.isFixed && drug.computedMg !== null ? (
                      <View>
                        <Text style={[f.doseValue, { color: '#6B7280', fontFamily: 'Inter-Bold' }]}>
                          {drug.computedMg} mg
                        </Text>
                        <Text style={[f.fixedLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{t('toolScreens.fixedShort')}</Text>
                      </View>
                    ) : (
                      <Text style={[f.doseNA, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>—</Text>
                    )}
                    {drug.timing && (
                      <Text style={[f.timing, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>{drug.timing}</Text>
                    )}
                  </View>
                  <View style={f.thRoute}>
                    <View style={[f.routeBadge, { backgroundColor: colors.muted }]}>
                      <Text style={[f.routeText, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>{drug.route}</Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
            <Text style={[f.drugNote, { color: colors.mutedForeground, fontFamily: 'Inter-Regular', marginTop: 8 }]}>
              {t('clinicalTools.dose.obesityNote')}
            </Text>

            {selectedProtocol!.premedication.length > 0 && (
              <View style={[f.premed, { backgroundColor: '#F59E0B10', borderColor: '#F59E0B30' }]}>
                <Text style={[f.premedTitle, { color: '#B45309', fontFamily: 'Inter-SemiBold' }]}>
                  {t('toolScreens.premedications')}
                </Text>
                {selectedProtocol!.premedication.map((m, i) => (
                  <View key={i} style={[f.noteRow, { marginTop: 4 }]}>
                    <View style={[f.noteBullet, { backgroundColor: '#F59E0B' }]} />
                    <Text style={[f.noteText, { color: '#92400E', fontFamily: 'Inter-Regular' }]}>{m}</Text>
                  </View>
                ))}
              </View>
            )}

            {selectedProtocol!.notes.length > 0 && (
              <View style={[f.notesBox, { backgroundColor: '#3B82F610', borderColor: '#3B82F630' }]}>
                <Text style={[f.notesTitle, { color: '#1D4ED8', fontFamily: 'Inter-SemiBold' }]}>
                  {t('toolScreens.importantNotes')}
                </Text>
                {selectedProtocol!.notes.map((n, i) => (
                  <View key={i} style={[f.noteRow, { marginTop: 5 }]}>
                    <Ionicons name="information-circle-outline" size={12} color="#3B82F6" style={{ marginRight: 7, marginTop: 2 }} />
                    <Text style={[f.noteText, { color: '#1E40AF', fontFamily: 'Inter-Regular', flex: 1 }]}>{n}</Text>
                  </View>
                ))}
              </View>
            )}
          </>
        )}

        <View style={[f.footer, { borderTopColor: colors.border }]}>
          <Text style={[f.footerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            {t('toolScreens.bsaFooter')}
          </Text>
          <Text style={[f.footerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular', marginTop: 4 }]}>
            {t('toolScreens.doseWarning')}
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const f = StyleSheet.create({
  root: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 40 },
  sectionTitle: { fontSize: 11, letterSpacing: 0.8, marginBottom: 12 },
  separator: { height: 1, marginVertical: 20 },
  inputRow2: { flexDirection: 'row', marginBottom: 10 },
  inputBox: { borderRadius: 12, borderWidth: 1, padding: 14 },
  inputLabel: { fontSize: 11, marginBottom: 6 },
  inputRow: { flexDirection: 'row', alignItems: 'center' },
  input: { flex: 1, fontSize: 22, letterSpacing: -0.5 },
  inputUnit: { fontSize: 13, marginLeft: 4 },
  pillRow: { marginBottom: 4 },
  pill: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderRadius: 12, borderWidth: 1, padding: 12, marginBottom: 6 },
  pillLabel: { fontSize: 12 },
  pillValue: { fontSize: 20, letterSpacing: -0.5 },
  formulaHint: { fontSize: 10, textAlign: 'right', marginBottom: 4 },
  sexRow: { flexDirection: 'row', marginBottom: 10 },
  sexBtn: { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: 10, borderWidth: 1, marginRight: 8 },
  sexBtnText: { fontSize: 14 },
  creatHint: { fontSize: 12, color: '#B45309', marginBottom: 10 },
  protocolCard: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 12, borderWidth: 1 },
  protocolDot: { width: 10, height: 10, borderRadius: 5, marginRight: 10 },
  protocolShort: { fontSize: 14 },
  protocolName: { fontSize: 11, marginTop: 1, lineHeight: 15 },
  cycleTag: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  cycleTagText: { fontSize: 10 },
  infoBox: { flexDirection: 'row', padding: 12, borderRadius: 12, borderWidth: 1, marginBottom: 8 },
  infoText: { flex: 1, fontSize: 12, lineHeight: 17 },
  doseTable: { borderRadius: 14, borderWidth: 1, overflow: 'hidden', marginBottom: 12 },
  tableHeader: { flexDirection: 'row', padding: 10, borderBottomWidth: 1 },
  tableRow: { flexDirection: 'row', padding: 12 },
  thDrug: { flex: 3 },
  thDose: { flex: 2 },
  thRoute: { flex: 1, alignItems: 'center' },
  drugName: { fontSize: 13 },
  drugFormula: { fontSize: 10, marginTop: 2, lineHeight: 14 },
  drugNote: { fontSize: 10, marginTop: 3, lineHeight: 14 },
  doseValue: { fontSize: 18, letterSpacing: -0.5 },
  fixedLabel: { fontSize: 10, marginTop: 1 },
  doseNA: { fontSize: 14 },
  timing: { fontSize: 10, marginTop: 3 },
  routeBadge: { paddingHorizontal: 7, paddingVertical: 4, borderRadius: 6 },
  routeText: { fontSize: 11 },
  premed: { borderRadius: 12, borderWidth: 1, padding: 12, marginBottom: 10 },
  premedTitle: { fontSize: 12, marginBottom: 4 },
  notesBox: { borderRadius: 12, borderWidth: 1, padding: 12, marginBottom: 16 },
  notesTitle: { fontSize: 12, marginBottom: 2 },
  noteRow: { flexDirection: 'row', alignItems: 'flex-start' },
  noteBullet: { width: 4, height: 4, borderRadius: 2, marginTop: 6, marginRight: 8 },
  noteText: { fontSize: 12, lineHeight: 18 },
  footer: { borderTopWidth: 1, paddingTop: 16, marginTop: 8 },
  footerText: { fontSize: 10, lineHeight: 15 },
});
