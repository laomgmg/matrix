import { useRef, type ComponentRef } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, fonts, radius } from '@/theme';

interface CodeInputProps {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  hasError?: boolean;
}

/**
 * One-time-code input drawn as separate boxes.
 *
 * How it works: there's a single invisible TextInput that holds the real value.
 * The boxes just show its characters. Tapping any box focuses the hidden input,
 * so typing, deleting and pasting a code all behave normally.
 */
export default function CodeInput({ value, onChange, length = 4, hasError = false }: CodeInputProps) {
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const digits = Array.from({ length }, (_, index) => value[index] ?? '');

  return (
    <Pressable
      accessibilityLabel={`Verification code, ${length} digits`}
      onPress={() => inputRef.current?.focus()}
      style={styles.row}
    >
      {digits.map((digit, index) => {
        const isActive = index === Math.min(value.length, length - 1);
        return (
          <View
            key={index}
            style={[styles.box, isActive && styles.activeBox, hasError && styles.errorBox]}
          >
            <Text style={styles.digit}>{digit}</Text>
          </View>
        );
      })}

      <TextInput
        ref={inputRef}
        value={value}
        // Keep digits only and cap the length, so pasting "12 34" still works.
        onChangeText={(text) => onChange(text.replace(/\D/g, '').slice(0, length))}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        autoComplete="one-time-code"
        maxLength={length}
        autoFocus
        caretHidden
        style={styles.hiddenInput}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginVertical: 24,
  },
  box: {
    width: 58,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
  },
  activeBox: {
    borderColor: colors.primary,
    borderWidth: 2,
  },
  errorBox: {
    borderColor: colors.danger,
  },
  digit: {
    fontFamily: fonts.heading,
    fontSize: 26,
    color: colors.textPrimary,
  },
  hiddenInput: {
    position: 'absolute',
    width: 1,
    height: 1,
    opacity: 0,
  },
});
