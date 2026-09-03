import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const RED = '#EF4444';
const RED_DARK = '#B91C1C';

interface Props {
  bottomOffset?: number;
}

/**
 * Emergency Floating Action Button
 * Persistent red button for instant access to oncology emergencies.
 * Positioned above the tab bar so it's always visible.
 */
export default function EmergencyFAB({ bottomOffset = 0 }: Props) {
  const router = useRouter();

  if (Platform.OS === 'web') {
    // On web: use a fixed-position banner-style button at top-right instead
    return (
      <TouchableOpacity
        style={[styles.webBanner, { bottom: bottomOffset + 24 }]}
        onPress={() => router.push('/oncology-emergency' as any)}
        activeOpacity={0.8}
      >
        <Ionicons name="medical-outline" size={18} color="#FFF" />
        <Text style={[styles.webBannerText, { fontFamily: 'Inter-SemiBold' }]}>URGENCES</Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={[styles.fab, { bottom: bottomOffset + 24 }]}
      onPress={() => router.push('/oncology-emergency' as any)}
      activeOpacity={0.85}
    >
      <View style={styles.fabInner}>
        <Ionicons name="warning" size={22} color="#FFF" />
      </View>
      <View style={styles.pulseRing} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    zIndex: 100,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },
  fabInner: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: RED,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
    borderWidth: 2,
    borderColor: '#FFF',
  },
  pulseRing: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 28,
    backgroundColor: RED,
    opacity: 0.3,
    zIndex: 1,
    transform: [{ scale: 1.3 }],
  },
  webBanner: {
    position: 'absolute',
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: RED,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    zIndex: 100,
    gap: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
  },
  webBannerText: {
    color: '#FFF',
    fontSize: 12,
    letterSpacing: 0.5,
  },
});
