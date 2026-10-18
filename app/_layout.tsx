import { Ionicons } from '@expo/vector-icons';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ContentFooter } from '@/components/ContentFooter';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { LanguageProvider, useLanguage } from '@/context/LanguageContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { OfflineProvider } from '@/context/OfflineContext';
import { PatientProvider } from '@/context/PatientContext';
import { useColors } from '@/hooks/useColors';

SplashScreen.preventAutoHideAsync();

function RootLayoutNav() {
  const colors = useColors();
  const { t } = useLanguage();
  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
    <Stack
      screenOptions={{
        headerBackTitle: t('nav.back'),
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.primary,
        headerTitleStyle: { fontFamily: 'Inter-SemiBold', color: colors.text },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="assessment" options={{ headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="result" options={{ headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="neoadjuvant-response" options={{ headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="recurrence-decision" options={{ title: t('nav.recurrence'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="dose-calculator" options={{ title: t('nav.doseCalc'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="toxicity" options={{ title: t('nav.toxicity'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="prognosis" options={{ title: t('nav.prognosis'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="cdk46-calculator" options={{ title: t('nav.cdk46'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="olaparib-calculator" options={{ title: t('nav.olaparib'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="capecitabine-calculator" options={{ title: t('nav.capecitabine'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="tdm1-calculator" options={{ title: t('nav.tdm1'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="pembrolizumab-calculator" options={{ title: t('nav.pembrolizumab'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="cdk46-metastatic-calculator" options={{ title: t('nav.cdk46Metastatic'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="her2-metastatic-calculator" options={{ title: t('nav.her2Metastatic'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="brca-pathway" options={{ title: t('nav.brca'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="male-breast-cancer" options={{ title: t('nav.maleCancer'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="tnbc-hub" options={{ title: t('nav.tnbc'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="geriatric-breast-cancer" options={{ title: t('nav.geriatric'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="pregnancy-breast-cancer" options={{ title: t('nav.pregnancy'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="bone-metastasis" options={{ title: t('nav.bone'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="brain-metastasis" options={{ title: t('nav.brain'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="g8-calculator" options={{ title: t('nav.g8'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="cardiotoxicity" options={{ title: t('nav.cardio'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="drug-interactions" options={{ title: t('nav.interactions'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="radiotherapy" options={{ title: t('nav.radiotherapy'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="followup-surveillance" options={{ title: t('nav.followup'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="adverse-effects" options={{ title: t('nav.adverse'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="breast-reconstruction" options={{ title: t('nav.reconstruction'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="stage-calculator" options={{ title: t('nav.stageCalc'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="predict-breast" options={{ title: t('nav.predict'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="staging-tnm" options={{ title: t('nav.stagingTnm'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="sous-types" options={{ title: t('nav.sousTypes'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="anatomopathologie" options={{ title: t('nav.anapath'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="protocoles" options={{ title: t('nav.protocoles'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="drug-doses" options={{ title: t('nav.drugDoses'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="ctcae-grading" options={{ title: t('nav.ctcae'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="oncology-emergency" options={{ title: t('nav.emergency'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="quiz" options={{ title: t('nav.quiz'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="npi-calculator" options={{ title: t('nav.npi'), headerShown: true, presentation: 'card' }} />
      <Stack.Screen name="rt-dose-calculator" options={{ title: t('nav.rtDose'), headerShown: true, presentation: 'card' }} />
    </Stack>
    <ContentFooter />
    </View>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    'Inter-Regular': require('../assets/fonts/Inter-Regular.ttf'),
    'Inter-Medium': require('../assets/fonts/Inter-Medium.ttf'),
    'Inter-SemiBold': require('../assets/fonts/Inter-SemiBold.ttf'),
    'Inter-Bold': require('../assets/fonts/Inter-Bold.ttf'),
  });

  // Preload Ionicons via its own loadFont() before any icon component mounts.
  // Defense-in-depth: the primary fix is newArchEnabled:false (see app.json),
  // which eliminates the native font-registration race on Android/Fabric.
  const [iconsLoaded, setIconsLoaded] = useState(false);

  useEffect(() => {
    (Ionicons as any).loadFont()
      .then(() => setIconsLoaded(true))
      .catch((err: unknown) => {
        // Fail open so the app never hangs, but surface the error clearly so
        // developers know the Ionicons TTF is missing or mis-pathed.
        console.warn(
          '[OncoSein] Ionicons.ttf failed to load. Icons will render as ' +
          'placeholder glyphs (CJK characters on Android). Check that ' +
          'assets/fonts/Ionicons.ttf exists and the metro.config.js alias ' +
          'is correct.\nOriginal error:', err,
        );
        setIconsLoaded(true);
      });
  }, []);

  useEffect(() => {
    if (fontError) {
      console.warn(
        '[OncoSein] One or more Inter font variants failed to load via ' +
        'useFonts(). Check that all TTF files exist under assets/fonts/.\n' +
        'Error:', fontError,
      );
    }
  }, [fontError]);

  useEffect(() => {
    if ((fontsLoaded || fontError) && iconsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError, iconsLoaded]);

  if ((!fontsLoaded && !fontError) || !iconsLoaded) return null;

  return (
    <SafeAreaProvider>
      <ErrorBoundary>
        <ThemeProvider>
        <LanguageProvider>
          <OfflineProvider>
            <PatientProvider>
              <GestureHandlerRootView style={{ flex: 1 }}>
                <KeyboardProvider>
                  <RootLayoutNav />
                </KeyboardProvider>
              </GestureHandlerRootView>
            </PatientProvider>
          </OfflineProvider>
        </LanguageProvider>
        </ThemeProvider>
      </ErrorBoundary>
    </SafeAreaProvider>
  );
}
