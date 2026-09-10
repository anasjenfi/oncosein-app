import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useCallback, useMemo, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import {
  Animated,
  Keyboard,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { usePatient } from '@/context/PatientContext';
import {
  getSearchableItems,
  groupByType,
  searchItems,
  SEARCH_TYPE_ICONS,
  SEARCH_TYPE_LABELS,
  type SearchResultType,
  type SearchableItem,
} from '@/constants/search-index';

interface Props {
  visible: boolean;
  onClose: () => void;
}

const TYPE_ORDER: SearchResultType[] = ['emergency', 'drug', 'calculator', 'tool', 'reference'];
const TYPE_COLORS: Record<SearchResultType, string> = {
  emergency: '#EF4444',
  drug: '#0EA5E9',
  calculator: '#8B5CF6',
  tool: '#1A7B6E',
  reference: '#F59E0B',
};

export default function GlobalSearchModal({ visible, onClose }: Props) {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const inputRef = useRef<TextInput>(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  React.useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: 1, duration: 200, useNativeDriver: true }),
        Animated.timing(slideAnim, { toValue: 0, duration: 250, useNativeDriver: true }),
      ]).start();
      setTimeout(() => inputRef.current?.focus(), 150);
    } else {
      fadeAnim.setValue(0);
      slideAnim.setValue(20);
      setQuery('');
    }
  }, [visible]);

  const translatedItems = useMemo(() => getSearchableItems(t), [t]);

  const results = useMemo(() => {
    if (query.trim().length < 2) return null;
    return searchItems(query, translatedItems);
  }, [query, translatedItems]);

  const grouped = useMemo(() => {
    if (!results) return null;
    return groupByType(results);
  }, [results]);

  const { trackRecent } = usePatient();

  const handlePress = useCallback(
    (item: SearchableItem) => {
      Keyboard.dismiss();
      onClose();
      trackRecent(item.route);
      // Small delay so modal closes before navigation
      setTimeout(() => {
        if (item.route.includes('?')) {
          const [path, params] = item.route.split('?');
          const queryParams: Record<string, string> = {};
          params.split('&').forEach((p) => {
            const [k, v] = p.split('=');
            if (k) queryParams[k] = v ?? '';
          });
          router.push({ pathname: path as any, params: queryParams });
        } else {
          router.push(item.route as any);
        }
      }, 100);
    },
    [onClose, router, trackRecent]
  );

  if (!visible) return null;

  const topPad = Platform.OS === 'web' ? 67 : insets.top;

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <Animated.View style={[styles.overlay, { opacity: fadeAnim }]}>
        <View style={[styles.container, { paddingTop: topPad + 12, paddingBottom: insets.bottom + 20 }]}>
          {/* Search bar */}
          <View style={[styles.searchBarWrap, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Ionicons name="search-outline" size={18} color={colors.mutedForeground} />
            <TextInput
              ref={inputRef}
              style={[styles.searchInput, { color: colors.text, fontFamily: 'Inter-Medium' }]}
              placeholder={t('search.placeholder')}
              placeholderTextColor={colors.mutedForeground}
              value={query}
              onChangeText={setQuery}
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="search"
              clearButtonMode="while-editing"
            />
            {query.length > 0 && (
              <TouchableOpacity onPress={() => setQuery('')} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                <Ionicons name="close-circle" size={18} color={colors.mutedForeground} />
              </TouchableOpacity>
            )}
            <TouchableOpacity onPress={onClose} style={{ marginLeft: 8 }}>
              <Text style={[styles.cancelBtn, { color: colors.primary, fontFamily: 'Inter-SemiBold' }]}>{t('search.close')}</Text>
            </TouchableOpacity>
          </View>

          {/* Popular searches when empty */}
          {query.trim().length === 0 && (
            <View style={styles.popularSection}>
              <Text style={[styles.popularLabel, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
                {t('search.quickSearches')}
              </Text>
              <View style={styles.popularGrid}>
                {[
                  t('search.popular.neutropenia'),
                  t('search.popular.tdxd'),
                  t('search.popular.cdk46'),
                  t('search.popular.olaparib'),
                  t('search.popular.cardiotoxicity'),
                  t('search.popular.boneMetastases'),
                  t('search.popular.emergencies'),
                  t('search.popular.doseCalculator'),
                ].map((p) => (
                  <TouchableOpacity
                    key={p}
                    style={[styles.popularChip, { backgroundColor: colors.card, borderColor: colors.border }]}
                    onPress={() => setQuery(p)}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="time-outline" size={12} color={colors.mutedForeground} style={{ marginRight: 4 }} />
                    <Text style={[styles.popularChipText, { color: colors.text, fontFamily: 'Inter-Regular' }]}>{p}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Results */}
          {query.trim().length >= 2 && (
            <ScrollView
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 40 }}
            >
              {!results || results.length === 0 ? (
                <View style={styles.emptyState}>
                  <Ionicons name="search-outline" size={40} color={colors.mutedForeground} style={{ opacity: 0.4 }} />
                  <Text style={[styles.emptyTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]}>
                    {t('search.noResults')}
                  </Text>
                  <Text style={[styles.emptySub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                    {t('search.noResultsSub')}
                  </Text>
                </View>
              ) : (
                <>
                  <Text style={[styles.resultCount, { color: colors.mutedForeground, fontFamily: 'Inter-Medium' }]}>
                    {results.length} {results.length > 1 ? t('search.resultCountPlural') : t('search.resultCount')}
                  </Text>
                  {TYPE_ORDER.map((type) => {
                    const items = grouped?.[type];
                    if (!items || items.length === 0) return null;
                    return (
                      <View key={type} style={styles.typeSection}>
                        <View style={styles.typeHeader}>
                          <View style={[styles.typeDot, { backgroundColor: TYPE_COLORS[type] }]} />
                          <Ionicons
                            name={SEARCH_TYPE_ICONS[type] as any}
                            size={13}
                            color={TYPE_COLORS[type]}
                            style={{ marginRight: 4 }}
                          />
                          <Text style={[styles.typeLabel, { color: TYPE_COLORS[type], fontFamily: 'Inter-SemiBold' }]}>
                            {t(`searchTypes.${type}`)}
                          </Text>
                          <Text style={[styles.typeCount, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]}>
                            ({items.length})
                          </Text>
                        </View>
                        {items.map((item) => (
                          <TouchableOpacity
                            key={item.id}
                            style={[styles.resultCard, { backgroundColor: colors.card, borderColor: colors.border }]}
                            onPress={() => handlePress(item)}
                            activeOpacity={0.75}
                          >
                            <View style={[styles.resultIconWrap, { backgroundColor: item.color + '18' }]}>
                              <Ionicons
                                name={SEARCH_TYPE_ICONS[item.type] as any}
                                size={18}
                                color={item.color}
                              />
                            </View>
                            <View style={{ flex: 1, minWidth: 0 }}>
                              <Text style={[styles.resultTitle, { color: colors.text, fontFamily: 'Inter-SemiBold' }]} numberOfLines={1}>
                                {item.title}
                              </Text>
                              <Text style={[styles.resultSub, { color: colors.mutedForeground, fontFamily: 'Inter-Regular' }]} numberOfLines={2}>
                                {item.subtitle}
                              </Text>
                            </View>
                            <Ionicons name="chevron-forward" size={14} color={colors.mutedForeground} />
                          </TouchableOpacity>
                        ))}
                      </View>
                    );
                  })}
                </>
              )}
            </ScrollView>
          )}
        </View>
      </Animated.View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.45)',
    zIndex: 999,
    justifyContent: 'flex-start',
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  searchBarWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    marginLeft: 8,
    paddingVertical: 2,
  },
  cancelBtn: { fontSize: 14 },
  popularSection: { marginTop: 8 },
  popularLabel: { fontSize: 12, marginBottom: 10, letterSpacing: 0.3 },
  popularGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  popularChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  popularChipText: { fontSize: 12 },
  resultCount: { fontSize: 12, marginBottom: 12, marginTop: 4 },
  typeSection: { marginBottom: 16 },
  typeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    marginTop: 4,
  },
  typeDot: { width: 6, height: 6, borderRadius: 3, marginRight: 6 },
  typeLabel: { fontSize: 12, letterSpacing: 0.3, textTransform: 'uppercase' as const },
  typeCount: { fontSize: 11, marginLeft: 4 },
  resultCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 8,
  },
  resultIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    flexShrink: 0,
  },
  resultTitle: { fontSize: 13, flex: 1 },
  resultSub: { fontSize: 11, lineHeight: 15, marginTop: 2 },
  emptyState: { alignItems: 'center', marginTop: 60 },
  emptyTitle: { fontSize: 16, marginTop: 16 },
  emptySub: { fontSize: 13, marginTop: 6, textAlign: 'center', maxWidth: 260 },
});
