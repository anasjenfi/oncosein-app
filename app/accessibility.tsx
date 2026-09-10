import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useLanguage } from '@/context/LanguageContext';
import { useFontScale } from '@/hooks/useFontScale';
import { usePatient } from '@/context/PatientContext';

export default function AccessibilityScreen() {
  const colors = useColors();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { accessibility, updateAccessibility } = usePatient();
  const { fontSize } = useFontScale();
  const topPad = Platform.OS === 'web' ? 24 : insets.top;

  const fontOptions: { label: string; value: 'normal' | 'large' | 'extraLarge'; icon: string }[] = [
    { label: t('accessibility.fontNormal'), value: 'normal', icon: 'text-outline' },
    { label: t('accessibility.fontLarge'), value: 'large', icon: 'text-outline' },
    { label: t('accessibility.fontExtraLarge'), value: 'extraLarge', icon: 'text-outline' },
  ];

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingTop: topPad + 16, paddingBottom: 100 }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.title, { color: colors.text, fontFamily: 'Inter-Bold', fontSize: fontSize(22) }]}>
          {t('accessibility.title')}
        </Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground, fontFamily: 'Inter-Regular', fontSize: fontSize(13) }]}>
          {t('accessibility.subtitle')}
        </Text>

        {/* Font size section */}
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.text, fontFamily: 'Inter-SemiBold', fontSize: fontSize(14) }]}>
            {t('accessibility.fontSizeTitle')}
          </Text>
          {fontOptions.map((opt) => {
            const active = accessibility.fontScale === opt.value;
            return (
              <TouchableOpacity
                key={opt.value}
                style={[styles.optionRow, active && { backgroundColor: colors.primary + '12' }]}
                onPress={() => updateAccessibility({ fontScale: opt.value })}
                activeOpacity={0.8}
              >
                <Ionicons name={opt.icon as any} size={fontSize(18)} color={active ? colors.primary : colors.mutedForeground} />
                <Text style={[styles.optionLabel, { color: colors.text, fontFamily: active ? 'Inter-SemiBold' : 'Inter-Regular', fontSize: fontSize(14) }]}>
                  {opt.label}
                </Text>
                {active && <Ionicons name="checkmark-circle" size={20} color={colors.primary} />}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* High contrast */}
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.optionRow}>
            <Ionicons name="contrast-outline" size={fontSize(18)} color={colors.mutedForeground} />
            <Text style={[styles.optionLabel, { color: colors.text, fontFamily: 'Inter-Regular', fontSize: fontSize(14) }]}>
              {t('accessibility.highContrast')}
            </Text>
            <Switch
              value={accessibility.highContrast}
              onValueChange={(v) => updateAccessibility({ highContrast: v })}
              trackColor={{ false: colors.muted, true: colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        {/* Preview */}
        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.text, fontFamily: 'Inter-SemiBold', fontSize: fontSize(14) }]}>
            {t('accessibility.previewTitle')}
          </Text>
          <Text style={[styles.previewText, { color: colors.text, fontFamily: 'Inter-Regular', fontSize: fontSize(14) }]}>
            {t('accessibility.previewBody')}
          </Text>
          <Text style={[styles.previewText, { color: colors.primary, fontFamily: 'Inter-SemiBold', fontSize: fontSize(12) }]}>
            {t('accessibility.previewSection')}
          </Text>
          <Text style={[styles.previewText, { color: colors.mutedForeground, fontFamily: 'Inter-Regular', fontSize: fontSize(11) }]}>
            {t('accessibility.previewFootnote')}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { paddingHorizontal: 16 },
  title: { marginBottom: 6 },
  subtitle: { marginBottom: 20 },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: { marginBottom: 12 },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 10,
    paddingHorizontal: 10,
  },
  optionLabel: { flex: 1, marginLeft: 12 },
  previewText: { marginBottom: 8, lineHeight: 22 },
});
