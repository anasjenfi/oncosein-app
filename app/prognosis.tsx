import { Ionicons } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useColors } from '@/hooks/useColors';
import {
  getPrognosis,
  PROG_STAGE_LABELS,
  PROG_SUBTYPE_LABELS,
  PROG_SUBTYPE_COLORS,
  type ProgStage,
  type ProgSubtype,
} from '@/constants/clinical-tools';

const STAGES: ProgStage[] = ['I', 'II', 'III', 'IV'];

const SUBTYPES: ProgSubtype[] = [
  'luminal_a',
  'luminal_b_her2_neg',
  'luminal_b_her2_pos',
  'her2_enriched',
  'triple_negative',
];

function ProgBar({ value, color, size = 'normal' }: { value: number; color: string; size?: 'normal' | 'large' }) {
  const h = size === 'large' ? 12 : 8;
  return (
    <View style={{ width: '100%', height: h, backgroundColor: '#E5E7EB', borderRadius: h / 2, overflow: 'hidden' }}>
      <View
        style={{ width: `${value}%` as any, height: '100%', backgroundColor: color, borderRadius: h / 2 }}
      />
    </View>
  );
}

function MetricCard({
  label,
  sublabel,
  value,
  color,
  colors,
  dim,
}: {
  label: string;
  sublabel: string;
  value: number;
  color: string;
  colors: ReturnType<typeof useColors>;
  dim?: boolean;
}) {
  return (
    <View
      style={[
        p.metricCard,
        {
          backgroundColor: dim ? colors.muted : color + '0D',
          borderColor: dim ? colors.border : color + '30',
        },
      ]}
    >
      <Text style={[p.metricLabel, { color: dim ? colors.mutedForeground : color, fontFamily: 'Inter-SemiBold' }]}>
        {label}
      </Text>
      <Text style={[p.metricSublabel, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
        {sublabel}
      </Text>
      {dim ? (
        <Text style={[p.metricNA, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>N/A</Text>
      ) : (
        <>
          <Text style={[p.metricValue, { color, fontFamily: 'Inter-Bold' }]}>{value}%</Text>
          <ProgBar value={value} color={color} size="large" />
        </>
      )}
    </View>
  );
}

export default function PrognosisScreen() {
  const colors = useColors();
  const [stage, setStage] = useState<ProgStage | null>(null);
  const [subtype, setSubtype] = useState<ProgSubtype | null>(null);

  const prognosis = stage && subtype ? getPrognosis(stage, subtype) : null;
  const subtypeColor = subtype ? PROG_SUBTYPE_COLORS[subtype] : colors.primary;
  const isIV = stage === 'IV';

  const STAGE_COLORS: Record<ProgStage, string> = {
    I: '#22C55E',
    II: '#F59E0B',
    III: '#F97316',
    IV: '#EF4444',
  };

  return (
    <>
      <Stack.Screen options={{ title: 'Estimateur de Pronostic' }} />
      <ScrollView
        style={[p.root, { backgroundColor: colors.background }]}
        contentContainerStyle={p.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={[p.infoBox, { backgroundColor: '#3B82F610', borderColor: '#3B82F630' }]}>
          <Ionicons name="information-circle-outline" size={13} color="#3B82F6" style={{ marginRight: 8, marginTop: 1 }} />
          <Text style={[p.infoText, { color: '#1E40AF', fontFamily: 'Inter-Regular' }]}>
            Estimations basées sur données populationnelles (SEER, EBCTCG) pour des patientes traitées selon standards actuels. À titre informatif — ne remplace pas le jugement clinique individuel.
          </Text>
        </View>

        <Text style={[p.sectionTitle, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
          STADE CLINIQUE
        </Text>
        <View style={p.stageRow}>
          {STAGES.map((st) => {
            const sc = STAGE_COLORS[st];
            const active = stage === st;
            return (
              <TouchableOpacity
                key={st}
                style={[
                  p.stageBtn,
                  {
                    backgroundColor: active ? sc : colors.card,
                    borderColor: active ? sc : colors.border,
                    marginRight: st !== 'IV' ? 8 : 0,
                  },
                ]}
                onPress={() => setStage(active ? null : st)}
                activeOpacity={0.8}
              >
                <Text
                  style={[p.stageBtnLabel, { color: active ? '#FFFFFF' : colors.mutedForeground, fontFamily: 'Inter-Medium' }]}
                >
                  Stade
                </Text>
                <Text
                  style={[p.stageBtnValue, { color: active ? '#FFFFFF' : colors.text, fontFamily: 'Inter-Bold' }]}
                >
                  {st}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={[p.sectionTitle, { color: colors.mutedForeground, fontFamily: 'Inter-Medium', marginTop: 20 }]}>
          SOUS-TYPE MOLÉCULAIRE
        </Text>
        {SUBTYPES.map((st) => {
          const sc = PROG_SUBTYPE_COLORS[st];
          const active = subtype === st;
          return (
            <TouchableOpacity
              key={st}
              style={[
                p.subtypeCard,
                {
                  backgroundColor: active ? sc + '12' : colors.card,
                  borderColor: active ? sc : colors.border,
                  marginBottom: 8,
                },
              ]}
              onPress={() => setSubtype(active ? null : st)}
              activeOpacity={0.8}
            >
              <View style={[p.subtypeDot, { backgroundColor: sc }]} />
              <Text
                style={[p.subtypeLabel, { color: active ? sc : colors.text, fontFamily: active ? 'Inter-SemiBold' : 'Inter-Regular' }]}
              >
                {PROG_SUBTYPE_LABELS[st]}
              </Text>
              {active && <Ionicons name="checkmark-circle-outline" size={16} color={sc} />}
            </TouchableOpacity>
          );
        })}

        {prognosis && (
          <>
            <View style={[p.separator, { backgroundColor: colors.border }]} />

            <View style={[p.resultHeader, { backgroundColor: subtypeColor + '10', borderColor: subtypeColor + '30' }]}>
              <View>
                <Text style={[p.resultTitle, { color: subtypeColor, fontFamily: 'Inter-Bold' }]}>
                  {PROG_SUBTYPE_LABELS[subtype!]}  —  {PROG_STAGE_LABELS[stage!]}
                </Text>
                <Text style={[p.resultSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                  Données populationnelles — patientes traitées selon standards actuels
                </Text>
              </View>
            </View>

            <Text style={[p.metricGroupLabel, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold' }]}>
              SURVIE GLOBALE (SG)
            </Text>
            <View style={p.metricRow}>
              <View style={{ flex: 1, marginRight: 10 }}>
                <MetricCard label="SG à 5 ans" sublabel="Survie globale" value={prognosis.os5} color="#1A7B6E" colors={colors} />
              </View>
              <View style={{ flex: 1 }}>
                <MetricCard label="SG à 10 ans" sublabel="Survie globale" value={prognosis.os10} color="#1A7B6E" colors={colors} />
              </View>
            </View>

            <Text style={[p.metricGroupLabel, { color: colors.mutedForeground, fontFamily: 'Inter-SemiBold', marginTop: 14 }]}>
              SURVIE SANS PROGRESSION (SSP)
            </Text>
            <View style={p.metricRow}>
              <View style={{ flex: 1, marginRight: 10 }}>
                <MetricCard label="SSP à 5 ans" sublabel="Sans récidive" value={prognosis.dfs5} color="#3B82F6" colors={colors} dim={isIV} />
              </View>
              <View style={{ flex: 1 }}>
                <MetricCard label="SSP à 10 ans" sublabel="Sans récidive" value={prognosis.dfs10} color="#3B82F6" colors={colors} dim={isIV} />
              </View>
            </View>
            {isIV && (
              <View style={[p.ivBanner, { backgroundColor: '#1E3A5F18', borderColor: '#1E3A5F30' }]}>
                <Ionicons name="information-circle" size={16} color="#3B82F6" style={{ marginRight: 10, marginTop: 2 }} />
                <View style={{ flex: 1 }}>
                  <Text style={[p.ivBannerTitle, { color: '#1E40AF', fontFamily: 'Inter-SemiBold' }]}>
                    SSP non applicable au stade IV
                  </Text>
                  <Text style={[p.ivBannerText, { color: '#1E40AF', fontFamily: 'Inter-Regular' }]}>
                    La SSP (survie sans progression) mesure l'absence de récidive. Au stade IV, la maladie est présente d'emblée. L'objectif est le contrôle de la maladie et l'allongement de la survie.{'\n'}Les traitements systémiques (chimiothérapie, hormonothérapie, thérapies ciblées) peuvent prolonger la survie de plusieurs années.
                  </Text>
                </View>
              </View>
            )}

            <View style={[p.factorsBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[p.factorsTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
                Facteurs modulateurs du pronostic
              </Text>
              {[
                { icon: 'alert-circle-outline', color: '#EF4444', text: 'Grade SBR III : réduction de survie de 10–20 % vs grade I' },
                { icon: 'alert-circle-outline', color: '#8B5CF6', text: 'BRCA1/2 muté : risque accru de cancer controlatéral ; Olaparib améliore la SSP (HR 0,58)' },
                { icon: 'alert-circle-outline', color: '#F59E0B', text: 'Âge < 40 ans : profil plus agressif, bénéfice OFS (suppression ovarienne) adjuvante' },
                { icon: 'checkmark-circle-outline', color: '#22C55E', text: 'Réponse pathologique complète (pCR) après néoadjuvant : amélioration significative du pronostic' },
                { icon: 'checkmark-circle-outline', color: '#22C55E', text: 'Données basées sur des patientes traitées selon standards actuels (chimio, anti-HER2, hormonothérapie)' },
              ].map((fac, i) => (
                <View key={i} style={[p.factorRow, i > 0 && { marginTop: 8 }]}>
                  <Ionicons name={fac.icon as any} size={13} color={fac.color} style={{ marginRight: 8, marginTop: 2 }} />
                  <Text style={[p.factorText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular', flex: 1 }]}>
                    {fac.text}
                  </Text>
                </View>
              ))}
            </View>
          </>
        )}

        <View style={[p.footer, { borderTopColor: colors.border }]}>
          <Text style={[p.footerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            Sources : SEER Cancer Statistics (NCI, 2022) · EBCTCG Meta-analysis (Lancet, 2019) · AJCC 8th Edition · St. Gallen Consensus 2023.
          </Text>
          <Text style={[p.footerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular', marginTop: 4 }]}>
            ⚠ Ces estimations sont populationnelles. Le pronostic individuel dépend de facteurs supplémentaires non capturés ici.
          </Text>
        </View>
      </ScrollView>
    </>
  );
}

const p = StyleSheet.create({
  root: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 40 },
  infoBox: { flexDirection: 'row', padding: 12, borderRadius: 12, borderWidth: 1, marginBottom: 20 },
  infoText: { flex: 1, fontSize: 11, lineHeight: 16 },
  sectionTitle: { fontSize: 11, letterSpacing: 0.8, marginBottom: 12 },
  separator: { height: 1, marginVertical: 20 },
  stageRow: { flexDirection: 'row' },
  stageBtn: { flex: 1, alignItems: 'center', paddingVertical: 12, borderRadius: 12, borderWidth: 1.5 },
  stageBtnLabel: { fontSize: 10 },
  stageBtnValue: { fontSize: 22, letterSpacing: -0.5 },
  subtypeCard: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 12, borderWidth: 1 },
  subtypeDot: { width: 10, height: 10, borderRadius: 5, marginRight: 10 },
  subtypeLabel: { flex: 1, fontSize: 14 },
  resultHeader: { padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 20 },
  resultTitle: { fontSize: 15 },
  resultSub: { fontSize: 11, marginTop: 3 },
  metricGroupLabel: { fontSize: 11, letterSpacing: 0.5, marginBottom: 10 },
  metricRow: { flexDirection: 'row' },
  metricCard: { borderRadius: 14, borderWidth: 1, padding: 14, marginBottom: 4 },
  metricLabel: { fontSize: 13 },
  metricSublabel: { fontSize: 10, marginTop: 2, marginBottom: 8 },
  metricValue: { fontSize: 32, letterSpacing: -1, marginBottom: 8 },
  metricNA: { fontSize: 22, marginTop: 8, marginBottom: 12 },
  ivNote: { fontSize: 11, lineHeight: 15, marginTop: 4, marginBottom: 8 },
  ivBanner: { flexDirection: 'row', padding: 14, borderRadius: 14, borderWidth: 1, marginTop: 8, marginBottom: 4 },
  ivBannerTitle: { fontSize: 12, marginBottom: 4 },
  ivBannerText: { fontSize: 11, lineHeight: 16 },
  factorsBox: { borderRadius: 14, borderWidth: 1, padding: 14, marginTop: 8 },
  factorsTitle: { fontSize: 13, marginBottom: 10 },
  factorRow: { flexDirection: 'row', alignItems: 'flex-start' },
  factorText: { fontSize: 12, lineHeight: 17 },
  footer: { borderTopWidth: 1, paddingTop: 16, marginTop: 20 },
  footerText: { fontSize: 10, lineHeight: 15 },
});
