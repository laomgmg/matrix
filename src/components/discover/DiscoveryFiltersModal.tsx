import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '@/components/ui/Button';
import Chip from '@/components/ui/Chip';
import OptionPicker from '@/components/ui/OptionPicker';
import {
  DEFAULT_FILTERS,
  type DiscoveryFilters,
} from '@/context/ConnectionsContext';
import { DEPARTMENTS, INTERESTS, LEVELS } from '@/data/options';
import { colors, fonts, radius } from '@/theme';
import type { Intention } from '@/types/user';

interface DiscoveryFiltersModalProps {
  visible: boolean;
  filters: DiscoveryFilters;
  onClose: () => void;
  onApply: (next: DiscoveryFilters) => void;
}

const LEVEL_OPTIONS = ['Any', ...LEVELS];
const DEPARTMENT_OPTIONS = ['All', ...DEPARTMENTS];
const INTENTION_PILLS: { value: Intention | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'friendship', label: 'Friendship' },
  { value: 'relationship', label: 'Meaningful' },
  { value: 'both', label: 'Open to both' },
];

/**
 * Bottom sheet modal for filtering Discover profiles by level, intention,
 * department, and interests (matches image9.png).
 */
export default function DiscoveryFiltersModal({
  visible,
  filters,
  onClose,
  onApply,
}: DiscoveryFiltersModalProps) {
  const [draft, setDraft] = useState<DiscoveryFilters>(filters);

  const toggleInterest = (interest: string) => {
    setDraft((current) => ({
      ...current,
      interests: current.interests.includes(interest)
        ? current.interests.filter((item) => item !== interest)
        : [...current.interests, interest],
    }));
  };

  const handleApply = () => {
    onApply(draft);
    onClose();
  };

  const handleReset = () => {
    setDraft(DEFAULT_FILTERS);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose} />
      <SafeAreaView edges={['bottom']} style={styles.sheet}>
        <View style={styles.handle} />

        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>FINE TUNE</Text>
            <Text style={styles.title}>Discovery filters</Text>
          </View>
          <View style={styles.headerActions}>
            <Pressable accessibilityRole="button" hitSlop={8} onPress={handleReset}>
              <Text style={styles.resetText}>Reset</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Close filters"
              onPress={onClose}
              style={styles.closeButton}
            >
              <Ionicons name="close" size={20} color={colors.textPrimary} />
            </Pressable>
          </View>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.body}>
          <Text style={styles.sectionLabel}>Academic level</Text>
          <View style={styles.pillRow}>
            {LEVEL_OPTIONS.map((level) => {
              const isSelected = draft.level === level;
              const shortLabel = level === 'Any' ? 'Any level' : level.replace(' Level', '');
              return (
                <Pressable
                  key={level}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isSelected }}
                  onPress={() => setDraft((prev) => ({ ...prev, level }))}
                  style={[styles.levelPill, isSelected && styles.darkPill]}
                >
                  <Text style={[styles.levelText, isSelected && styles.darkPillText]}>
                    {shortLabel}
                  </Text>
                  {isSelected ? (
                    <Ionicons name="checkmark" size={14} color={colors.textOnPrimary} />
                  ) : null}
                </Pressable>
              );
            })}
          </View>

          <Text style={styles.sectionLabel}>Connection preference</Text>
          <View style={styles.pillRow}>
            {INTENTION_PILLS.map((pill) => {
              const isSelected = draft.intention === pill.value;
              return (
                <Pressable
                  key={pill.value}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isSelected }}
                  onPress={() => setDraft((prev) => ({ ...prev, intention: pill.value }))}
                  style={[styles.intentionPill, isSelected && styles.darkPill]}
                >
                  <Text style={[styles.intentionText, isSelected && styles.darkPillText]}>
                    {pill.label}
                  </Text>
                  {isSelected ? (
                    <Ionicons name="checkmark" size={14} color={colors.textOnPrimary} />
                  ) : null}
                </Pressable>
              );
            })}
          </View>

          <OptionPicker
            label="Department"
            value={draft.department}
            options={DEPARTMENT_OPTIONS}
            formatOption={(item) => (item === 'All' ? 'All departments' : item)}
            onChange={(department) => setDraft((prev) => ({ ...prev, department }))}
          />

          <Text style={styles.sectionLabel}>Interests</Text>
          <View style={styles.pillRow}>
            {INTERESTS.slice(0, 8).map((interest, index) => (
              <Chip
                key={interest}
                label={interest}
                colorIndex={index}
                selected={draft.interests.includes(interest)}
                onPress={() => toggleInterest(interest)}
              />
            ))}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <Button label="Show people" onPress={handleApply} />
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
  },
  sheet: {
    maxHeight: '82%',
    backgroundColor: colors.background,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 22,
    paddingTop: 10,
  },
  handle: {
    alignSelf: 'center',
    width: 42,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  eyebrow: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 10,
    letterSpacing: 1.5,
    color: colors.primary,
    marginBottom: 2,
  },
  title: {
    fontFamily: fonts.heading,
    fontSize: 24,
    color: colors.textPrimary,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  resetText: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 13,
    color: colors.primary,
  },
  closeButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    paddingBottom: 16,
  },
  sectionLabel: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 13,
    color: colors.textPrimary,
    marginBottom: 10,
    marginTop: 4,
  },
  pillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 18,
  },
  levelPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.primarySoft,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: radius.pill,
  },
  levelText: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 13,
    color: colors.primary,
  },
  intentionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.pink,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: radius.pill,
  },
  intentionText: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 13,
    color: colors.pinkText,
  },
  darkPill: {
    backgroundColor: colors.dark,
  },
  darkPillText: {
    color: colors.textOnPrimary,
  },
  footer: {
    paddingTop: 8,
    paddingBottom: 12,
  },
});
