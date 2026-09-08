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
import { useLanguage } from '@/context/LanguageContext';
import { TREATMENT_MONITORS, type TreatmentMonitor } from '@/constants/clinical-tools';

const URGENCY_COLOR: Record<string, string> = {
  routine: '#6B7280',
  important: '#F59E0B',
  critical: '#EF4444',
};
const URGENCY_LABEL: Record<string, string> = {
  routine: 'Routine',
  important: 'Important',
  critical: 'Critique',
};

export default function ToxicityScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const activeMonitors = TREATMENT_MONITORS.filter((m) => selected.has(m.id));

  return (
    <>
      <Stack.Screen options={{ title: t('nav.toxicity') }} />
      <ScrollView
        style={[s.root, { backgroundColor: colors.background }]}
        contentContainerStyle={s.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[s.sectionTitle, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
          {t('toolScreens.toxicityActiveAgents')}
        </Text>
        <Text style={[s.hint, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
          {t('toolScreens.toxicitySelectAgent')}
        </Text>

        <View style={s.chipGrid}>
          {TREATMENT_MONITORS.map((m, i) => {
            const active = selected.has(m.id);
            return (
              <TouchableOpacity
                key={m.id}
                style={[
                  s.chip,
                  {
                    backgroundColor: active ? m.colorHex + '18' : colors.card,
                    borderColor: active ? m.colorHex : colors.border,
                    marginRight: i % 2 === 0 ? 8 : 0,
                    marginBottom: 8,
                  },
                ]}
                onPress={() => toggle(m.id)}
                activeOpacity={0.8}
              >
                <View style={[s.chipDot, { backgroundColor: m.colorHex }]} />
                <Text
                  style={[s.chipText, { color: active ? m.colorHex : colors.text, fontFamily: active ? 'Inter-SemiBold' : 'Inter-Regular' }]}
                  numberOfLines={2}
                >
                  {m.name}
                </Text>
                {active && (
                  <Ionicons name="checkmark-circle-outline" size={14} color={m.colorHex} style={{ marginLeft: 4 }} />
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {selected.size === 0 && (
          <View style={[s.emptyBox, { backgroundColor: colors.muted, borderColor: colors.border }]}>
            <Ionicons name="shield-outline" size={28} color={colors.mutedForeground} style={{ marginBottom: 8 }} />
            <Text style={[s.emptyText, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
              Sélectionnez un traitement ci-dessus
            </Text>
          </View>
        )}

        {activeMonitors.map((monitor) => (
          <View key={monitor.id} style={{ marginBottom: 24 }}>
            <View style={[s.monitorHeader, { backgroundColor: monitor.colorHex + '12', borderColor: monitor.colorHex + '30' }]}>
              <View style={[s.monitorDot, { backgroundColor: monitor.colorHex }]} />
              <View style={{ flex: 1 }}>
                <Text style={[s.monitorName, { color: monitor.colorHex, fontFamily: 'Inter-Bold' }]}>
                  {monitor.name}
                </Text>
                {monitor.maxCumulativeDose && (
                  <Text style={[s.cumDose, { color: '#EF4444', fontFamily: 'Inter-Medium' }]}>
                    ⚠ {monitor.maxCumulativeDose}
                  </Text>
                )}
              </View>
            </View>

            {monitor.schedule.map((period, pi) => (
              <View
                key={pi}
                style={[s.periodCard, { backgroundColor: colors.card, borderColor: colors.border, marginBottom: 8 }]}
              >
                <View style={[s.periodHeader, { borderBottomColor: colors.border }]}>
                  <View style={[s.periodIconWrap, { backgroundColor: monitor.colorHex + '18' }]}>
                    <Ionicons name={period.icon as any} size={14} color={monitor.colorHex} />
                  </View>
                  <Text style={[s.periodTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
                    {period.timing}
                  </Text>
                </View>
                <View style={s.periodBody}>
                  {period.items.map((item, ii) => {
                    const uc = URGENCY_COLOR[item.urgency];
                    return (
                      <View key={ii} style={[s.itemRow, ii < period.items.length - 1 && { marginBottom: 10 }]}>
                        <View style={[s.itemDot, { backgroundColor: uc }]} />
                        <View style={{ flex: 1 }}>
                          <View style={s.itemLabelRow}>
                            <Text style={[s.itemLabel, { color: colors.text, fontFamily: 'Inter-Medium', flex: 1 }]}>
                              {item.label}
                            </Text>
                            <View style={[s.urgencyBadge, { backgroundColor: uc + '18' }]}>
                              <Text style={[s.urgencyText, { color: uc, fontFamily: 'Inter-SemiBold' }]}>
                                {URGENCY_LABEL[item.urgency]}
                              </Text>
                            </View>
                          </View>
                          {item.detail && (
                            <Text style={[s.itemDetail, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                              {item.detail}
                            </Text>
                          )}
                        </View>
                      </View>
                    );
                  })}
                </View>
              </View>
            ))}
          </View>
        ))}

        <View style={[s.footer, { borderTopColor: colors.border }]}>
          <Text style={[s.footerText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
            Gradation des toxicités selon NCI-CTCAE v6.0 (MedDRA 28.0, juillet 2025).  Référentiel National Marocain — ALD39 (2022).
          </Text>
        </View>
      </ScrollView>
    </>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 40 },
  sectionTitle: { fontSize: 11, letterSpacing: 0.8, marginBottom: 6 },
  hint: { fontSize: 12, lineHeight: 17, marginBottom: 16 },
  chipGrid: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 12 },
  chip: { width: '48%', flexDirection: 'row', alignItems: 'center', padding: 10, borderRadius: 12, borderWidth: 1 },
  chipDot: { width: 8, height: 8, borderRadius: 4, marginRight: 8, flexShrink: 0 },
  chipText: { flex: 1, fontSize: 12, lineHeight: 16 },
  emptyBox: { alignItems: 'center', padding: 32, borderRadius: 16, borderWidth: 1, marginTop: 8, marginBottom: 24 },
  emptyText: { fontSize: 14 },
  monitorHeader: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 14, borderWidth: 1, marginBottom: 8 },
  monitorDot: { width: 10, height: 10, borderRadius: 5, marginRight: 10 },
  monitorName: { fontSize: 15 },
  cumDose: { fontSize: 11, marginTop: 3 },
  periodCard: { borderRadius: 12, borderWidth: 1, overflow: 'hidden' },
  periodHeader: { flexDirection: 'row', alignItems: 'center', padding: 10, borderBottomWidth: 1 },
  periodIconWrap: { width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  periodTitle: { fontSize: 13 },
  periodBody: { padding: 12 },
  itemRow: { flexDirection: 'row', alignItems: 'flex-start' },
  itemDot: { width: 5, height: 5, borderRadius: 2.5, marginTop: 6, marginRight: 9, flexShrink: 0 },
  itemLabelRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 2 },
  itemLabel: { fontSize: 13, lineHeight: 18 },
  urgencyBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8, marginLeft: 6, flexShrink: 0 },
  urgencyText: { fontSize: 9 },
  itemDetail: { fontSize: 11, lineHeight: 16 },
  footer: { borderTopWidth: 1, paddingTop: 16, marginTop: 8 },
  footerText: { fontSize: 10, lineHeight: 15 },
});
