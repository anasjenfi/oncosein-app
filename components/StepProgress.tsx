import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useColors } from '@/hooks/useColors';

interface StepProgressProps {
  steps: string[];
  currentStep: number;
}

export function StepProgress({ steps, currentStep }: StepProgressProps) {
  const colors = useColors();

  return (
    <View style={styles.container}>
      {steps.map((label, index) => {
        const isDone = index < currentStep;
        const isActive = index === currentStep;
        return (
          <React.Fragment key={index}>
            <View style={styles.stepWrapper}>
              <View
                style={[
                  styles.circle,
                  {
                    backgroundColor: isDone
                      ? colors.primary
                      : isActive
                      ? colors.primary
                      : colors.muted,
                    borderColor: isDone || isActive ? colors.primary : colors.border,
                    borderWidth: 2,
                  },
                ]}
              >
                {isDone ? (
                  <Text style={[styles.checkmark, { color: colors.primaryForeground }]}>✓</Text>
                ) : (
                  <Text
                    style={[
                      styles.stepNum,
                      { color: isActive ? colors.primaryForeground : colors.mutedForeground },
                    ]}
                  >
                    {index + 1}
                  </Text>
                )}
              </View>
              <Text
                style={[
                  styles.label,
                  {
                    color: isActive ? colors.primary : isDone ? colors.text : colors.mutedForeground,
                    fontFamily: isActive ? 'Inter-SemiBold' : 'Inter-Regular',
                  },
                ]}
                numberOfLines={1}
              >
                {label}
              </Text>
            </View>
            {index < steps.length - 1 && (
              <View
                style={[
                  styles.connector,
                  { backgroundColor: index < currentStep ? colors.primary : colors.border },
                ]}
              />
            )}
          </React.Fragment>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  stepWrapper: {
    alignItems: 'center',
    flex: 1,
    gap: 4,
  },
  circle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    fontSize: 13,
    fontFamily: 'Inter-Bold',
  },
  stepNum: {
    fontSize: 12,
    fontFamily: 'Inter-SemiBold',
  },
  label: {
    fontSize: 10,
    textAlign: 'center',
  },
  connector: {
    height: 2,
    flex: 0.4,
    marginTop: 13,
    borderRadius: 1,
  },
});
