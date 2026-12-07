import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fonts, radius } from '@/theme';

interface OptionPickerProps<T extends string | number> {
  label?: string;
  value: T | undefined;
  options: readonly T[];
  onChange: (value: T) => void;
  placeholder?: string;
  /** Turns an option into display text. Defaults to String(option). */
  formatOption?: (option: T) => string;
  error?: string;
}

/**
 * Dropdown-style field (Department, Level, Age, Gender in the designs).
 * Tapping it opens a bottom sheet listing the options; picking one closes the sheet.
 */
export default function OptionPicker<T extends string | number>({
  label,
  value,
  options,
  onChange,
  placeholder = 'Select',
  formatOption = (option) => String(option),
  error,
}: OptionPickerProps<T>) {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (option: T) => {
    onChange(option);
    setIsOpen(false);
  };

  return (
    <View style={styles.wrapper}>
      {label ? <Text style={styles.label}>{label}</Text> : null}

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label ? `${label}: ${value ?? placeholder}` : undefined}
        onPress={() => setIsOpen(true)}
        style={[styles.field, Boolean(error) && styles.fieldError]}
      >
        <Text style={[styles.value, value === undefined && styles.placeholder]} numberOfLines={1}>
          {value === undefined ? placeholder : formatOption(value)}
        </Text>
        <Ionicons name="chevron-down" size={18} color={colors.textPrimary} />
      </Pressable>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Modal
        visible={isOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setIsOpen(false)}
      >
        <Pressable style={styles.backdrop} onPress={() => setIsOpen(false)} />
        <SafeAreaView edges={['bottom']} style={styles.sheet}>
          <View style={styles.handle} />
          {label ? <Text style={styles.sheetTitle}>{label}</Text> : null}
          <FlatList
            data={options as T[]}
            keyExtractor={(item) => String(item)}
            renderItem={({ item }) => {
              const isSelected = item === value;
              return (
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ selected: isSelected }}
                  onPress={() => handleSelect(item)}
                  style={[styles.option, isSelected && styles.optionSelected]}
                >
                  <Text style={[styles.optionText, isSelected && styles.optionTextSelected]}>
                    {formatOption(item)}
                  </Text>
                  {isSelected ? (
                    <Ionicons name="checkmark-circle" size={20} color={colors.primary} />
                  ) : null}
                </Pressable>
              );
            }}
          />
        </SafeAreaView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  label: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 13,
    color: colors.textPrimary,
    marginBottom: 8,
  },
  field: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    paddingHorizontal: 16,
    gap: 8,
  },
  fieldError: {
    borderColor: colors.danger,
  },
  value: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.textPrimary,
  },
  placeholder: {
    color: colors.textMuted,
  },
  error: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 12,
    color: colors.danger,
    marginTop: 6,
  },
  backdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
  },
  sheet: {
    maxHeight: '60%',
    backgroundColor: colors.background,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 18,
    paddingTop: 10,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
    marginBottom: 12,
  },
  sheetTitle: {
    fontFamily: fonts.heading,
    fontSize: 20,
    color: colors.textPrimary,
    marginBottom: 8,
  },
  option: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    borderRadius: radius.md,
  },
  optionSelected: {
    backgroundColor: colors.primarySoft,
  },
  optionText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 15,
    color: colors.textPrimary,
  },
  optionTextSelected: {
    color: colors.primary,
  },
});
