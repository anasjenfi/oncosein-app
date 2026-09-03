import { useMemo } from 'react';
import { usePatient } from '@/context/PatientContext';

export interface FontScaleTokens {
  fontSize: (base: number) => number;
  lineHeight: (base: number) => number;
  scale: number;
}

export function useFontScale(): FontScaleTokens {
  const { accessibility } = usePatient();
  const scale = useMemo(() => {
    switch (accessibility.fontScale) {
      case 'large': return 1.15;
      case 'extraLarge': return 1.3;
      default: return 1;
    }
  }, [accessibility.fontScale]);

  return {
    fontSize: (base: number) => Math.round(base * scale),
    lineHeight: (base: number) => Math.round(base * scale),
    scale,
  };
}
