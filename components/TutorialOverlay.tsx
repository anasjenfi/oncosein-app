import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import React, { useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  type ViewToken,
} from 'react-native';
import { useLanguage } from '@/context/LanguageContext';

const { width: SCREEN_W } = Dimensions.get('window');

const TEAL = '#1A7B6E';
const PINK = '#D64E7B';
const VIOLET = '#8B5CF6';
const AMBER = '#F59E0B';

const SLIDE_META = [
  { id: 'welcome', icon: 'medical-outline', iconColor: TEAL },
  { id: 'assessment', icon: 'clipboard-outline', iconColor: PINK },
  { id: 'tools', icon: 'construct-outline', iconColor: VIOLET },
  { id: 'export', icon: 'share-social-outline', iconColor: AMBER },
  { id: 'validation', icon: 'shield-checkmark-outline', iconColor: '#22C55E' },
] as const;

interface TutorialOverlayProps {
  onComplete: () => void;
  onSkip: () => void;
}

export default function TutorialOverlay({ onComplete, onSkip }: TutorialOverlayProps) {
  const { t, language, setLanguage } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const progressAnim = useRef(SLIDE_META.map(() => new Animated.Value(0))).current;
  const flatListRef = useRef<FlatList>(null);

  const SLIDES = SLIDE_META.map((meta) => ({
    id: meta.id,
    icon: meta.icon,
    iconColor: meta.iconColor,
    title: t(`tutorial.slides.${meta.id}.title`),
    body: t(`tutorial.slides.${meta.id}.body`),
    highlight: t(`tutorial.slides.${meta.id}.highlight`),
  }));

  const animateProgress = (index: number) => {
    Animated.timing(progressAnim[index], {
      toValue: 1,
      duration: 5000,
      useNativeDriver: false,
    }).start(({ finished }) => {
      if (finished && index < SLIDE_META.length - 1) {
        flatListRef.current?.scrollToIndex({ index: index + 1, animated: true });
      } else if (finished && index === SLIDE_META.length - 1) {
        onComplete();
      }
    });
  };

  const resetProgress = (index: number) => {
    progressAnim.forEach((anim, i) => {
      if (i !== index) {
        anim.setValue(0);
        anim.stopAnimation();
      }
    });
    progressAnim[index].setValue(0);
    animateProgress(index);
  };

  const onViewableItemsChanged = useRef(({ viewableItems }: { viewableItems: ViewToken[] }) => {
    if (viewableItems.length > 0) {
      const idx = viewableItems[0].index ?? 0;
      setCurrentIndex(idx);
      resetProgress(idx);
    }
  }).current;

  const renderSlide = ({ item }: { item: typeof SLIDES[0] }) => (
    <View style={styles.slide}>
      <View style={[styles.iconRing, { backgroundColor: item.iconColor + '18', borderColor: item.iconColor + '40' }]}>
        <Ionicons name={item.icon as any} size={48} color={item.iconColor} />
      </View>
      <Text style={[styles.slideTitle, { color: item.iconColor }]}>{item.title}</Text>
      <Text style={styles.slideBody}>{item.body}</Text>
      <View style={[styles.highlightBox, { backgroundColor: item.iconColor + '10', borderColor: item.iconColor + '30' }]}>
        <Ionicons name="sparkles-outline" size={12} color={item.iconColor} style={{ marginRight: 6 }} />
        <Text style={[styles.highlightText, { color: item.iconColor }]}>{item.highlight}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.overlay}>
      <View style={styles.topBar}>
        <View style={styles.langToggleRow}>
          <TouchableOpacity
            style={[styles.langToggleBtn, language === 'fr' && styles.langToggleBtnActive]}
            onPress={() => setLanguage('fr')}
            activeOpacity={0.75}
          >
            <Text style={[styles.langToggleText, language === 'fr' && styles.langToggleTextActive]}>FR</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.langToggleBtn, language === 'en' && styles.langToggleBtnActive]}
            onPress={() => setLanguage('en')}
            activeOpacity={0.75}
          >
            <Text style={[styles.langToggleText, language === 'en' && styles.langToggleTextActive]}>EN</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          style={styles.skipBtn}
          onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); onSkip(); }}
          activeOpacity={0.7}
        >
          <Text style={styles.skipText}>{t('tutorial.skip')}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.progressRow}>
        {SLIDE_META.map((_, i) => (
          <View key={i} style={[styles.progressTrack, { backgroundColor: '#E5E7EB' }]}>
            <Animated.View
              style={[
                styles.progressFill,
                {
                  backgroundColor: TEAL,
                  width: progressAnim[i].interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }),
                },
              ]}
            />
          </View>
        ))}
      </View>

      <FlatList
        ref={flatListRef}
        data={SLIDES}
        renderItem={renderSlide}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
        scrollEnabled
      />

      <View style={styles.bottomBar}>
        {currentIndex > 0 && (
          <TouchableOpacity
            style={styles.navBtn}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              flatListRef.current?.scrollToIndex({ index: currentIndex - 1, animated: true });
            }}
            activeOpacity={0.7}
          >
            <Ionicons name="chevron-back" size={20} color={TEAL} />
            <Text style={[styles.navText, { color: TEAL }]}>{t('tutorial.prev')}</Text>
          </TouchableOpacity>
        )}
        <View style={{ flex: 1 }} />
        {currentIndex < SLIDE_META.length - 1 ? (
          <TouchableOpacity
            style={styles.navBtn}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              flatListRef.current?.scrollToIndex({ index: currentIndex + 1, animated: true });
            }}
            activeOpacity={0.7}
          >
            <Text style={[styles.navText, { color: TEAL }]}>{t('tutorial.next')}</Text>
            <Ionicons name="chevron-forward" size={20} color={TEAL} />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.finishBtn, { backgroundColor: TEAL }]}
            onPress={() => { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); onComplete(); }}
            activeOpacity={0.85}
          >
            <Text style={styles.finishText}>{t('tutorial.start')}</Text>
            <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#FFFFFF',
    zIndex: 999,
    flexDirection: 'column',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 50 : 20,
  },
  langToggleRow: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    padding: 2,
  },
  langToggleBtn: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8,
  },
  langToggleBtnActive: {
    backgroundColor: TEAL,
  },
  langToggleText: {
    fontSize: 12,
    fontFamily: 'Inter-SemiBold',
    color: '#6B7280',
  },
  langToggleTextActive: {
    color: '#FFFFFF',
  },
  skipBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
  },
  skipText: {
    fontSize: 13,
    fontFamily: 'Inter-Medium',
    color: '#6B7280',
  },
  progressRow: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 8,
    gap: 6,
  },
  progressTrack: {
    flex: 1,
    height: 3,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  slide: {
    width: SCREEN_W,
    paddingHorizontal: 32,
    paddingTop: 40,
    alignItems: 'center',
  },
  iconRing: {
    width: 110,
    height: 110,
    borderRadius: 55,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    marginBottom: 28,
  },
  slideTitle: {
    fontSize: 22,
    fontFamily: 'Inter-Bold',
    marginBottom: 14,
    textAlign: 'center',
  },
  slideBody: {
    fontSize: 15,
    fontFamily: 'Inter-Regular',
    color: '#374151',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 24,
  },
  highlightBox: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  highlightText: {
    fontSize: 12,
    fontFamily: 'Inter-SemiBold',
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: Platform.OS === 'ios' ? 40 : 24,
    paddingTop: 16,
  },
  navBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  navText: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    marginHorizontal: 4,
  },
  finishBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 14,
    gap: 8,
  },
  finishText: {
    fontSize: 15,
    fontFamily: 'Inter-SemiBold',
    color: '#FFFFFF',
  },
});
