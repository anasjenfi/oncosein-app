import * as Haptics from 'expo-haptics';
import React, { useState } from 'react';
import {
  LayoutChangeEvent,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { useColors } from '@/hooks/useColors';

interface Option<T> {
  value: T;
  label: string;
  sublabel?: string;
  color?: string;
}

interface OptionSelectorProps<T> {
  options: Option<T>[];
  value: T | null;
  onChange: (val: T) => void;
  columns?: 1 | 2 | 3;
  label?: string;
  required?: boolean;
  style?: ViewStyle;
}

const COL_GAP = 8;
const ROW_GAP = 8;

export function OptionSelector<T extends string | number>({
  options,
  value,
  onChange,
  columns = 2,
  label,
  required,
  style,
}: OptionSelectorProps<T>) {
  const colors = useColors();
  const [containerWidth, setContainerWidth] = useState(0);

  const handleLayout = (e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    if (w > 0) setContainerWidth(w);
  };

  const handlePress = (val: T) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onChange(val);
  };

  const optionWidth =
    containerWidth > 0
      ? Math.floor((containerWidth - (columns - 1) * COL_GAP) / columns)
      : 0;

  const rows: Option<T>[][] = [];
  for (let i = 0; i < options.length; i += columns) {
    rows.push(options.slice(i, i + columns));
  }

  return (
    <View onLayout={handleLayout} style={style}>
      {label ? (
        <View style={styles.labelRow}>
          <Text
            style={[
              styles.label,
              { color: colors.text, fontFamily: 'Inter-SemiBold' },
            ]}
          >
            {label}
          </Text>
          {required ? (
            <Text style={[styles.required, { color: colors.accent }]}>*</Text>
          ) : null}
        </View>
      ) : null}

      {optionWidth > 0
        ? rows.map((row, ri) => (
            <View
              key={ri}
              style={[
                styles.row,
                ri < rows.length - 1
                  ? { marginBottom: ROW_GAP }
                  : undefined,
              ]}
            >
              {row.map((opt, oi) => {
                const isSelected = opt.value === value;
                const accent = opt.color ?? colors.primary;
                return (
                  <TouchableOpacity
                    key={String(opt.value)}
                    onPress={() => handlePress(opt.value)}
                    activeOpacity={0.7}
                    style={[
                      styles.option,
                      {
                        width: optionWidth,
                        backgroundColor: isSelected ? accent : colors.card,
                        borderColor: isSelected ? accent : colors.border,
                        borderWidth: isSelected ? 2 : 1.5,
                      },
                      oi < row.length - 1
                        ? { marginRight: COL_GAP }
                        : undefined,
                    ]}
                  >
                    <Text
                      style={[
                        styles.optionLabel,
                        {
                          color: isSelected ? '#FFFFFF' : colors.text,
                          fontFamily: isSelected
                            ? 'Inter-SemiBold'
                            : 'Inter-Medium',
                        },
                      ]}
                      numberOfLines={3}
                    >
                      {opt.label}
                    </Text>
                    {opt.sublabel ? (
                      <Text
                        style={[
                          styles.sublabel,
                          {
                            color: isSelected
                              ? 'rgba(255,255,255,0.8)'
                              : colors.mutedForeground,
                          },
                        ]}
                        numberOfLines={2}
                      >
                        {opt.sublabel}
                      </Text>
                    ) : null}
                  </TouchableOpacity>
                );
              })}
              {row.length < columns
                ? Array.from({ length: columns - row.length }).map(
                    (_, ei) => (
                      <View
                        key={`filler-${ei}`}
                        style={{
                          width: optionWidth,
                          marginRight:
                            ei < columns - row.length - 1 ? COL_GAP : 0,
                        }}
                      />
                    ),
                  )
                : null}
            </View>
          ))
        : null}
    </View>
  );
}

const styles = StyleSheet.create({
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  label: {
    fontSize: 14,
  },
  required: {
    fontSize: 16,
    lineHeight: 18,
    marginLeft: 4,
  },
  row: {
    flexDirection: 'row',
  },
  option: {
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 52,
  },
  optionLabel: {
    fontSize: 13,
    textAlign: 'center',
  },
  sublabel: {
    fontSize: 11,
    textAlign: 'center',
    marginTop: 3,
  },
});
