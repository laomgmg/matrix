import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Banner from '@/components/ui/Banner';
import Button from '@/components/ui/Button';
import PageTitle from '@/components/ui/PageTitle';
import Screen from '@/components/ui/Screen';
import StepHeader from '@/components/ui/StepHeader';
import { useProfile } from '@/context/ProfileContext';
import { INTENTION_OPTIONS } from '@/data/options';
import { colors, fonts, radius } from '@/theme';
import type { Intention } from '@/types/user';

/**
 * Onboarding Step 4: Intentions (matches image2.png).
 * Marks onboarding complete and transitions into the main app.
 */
export default function IntentionsScreen() {
  const { profile, completeOnboarding } = useProfile();
  const [intention, setIntention] = useState<Intention>(profile.intention);

  const handleFinish = () => {
    completeOnboarding({ intention });
  };

  return (
    <Screen
      footer={
        <Button
          label="Enter Team Matrix"
          icon="sparkles-outline"
          onPress={handleFinish}
        />
      }
    >
      <StepHeader progress={1} onSkip={() => completeOnboarding()} />

      <PageTitle
        eyebrow="YOUR INTENTIONS"
        title="What kind of connection feels right?"
        subtitle="There's no wrong answer. You can change this anytime."
      />

      <View style={styles.optionList}>
        {INTENTION_OPTIONS.map((option) => {
          const isSelected = option.value === intention;
          return (
            <Pressable
              key={option.value}
              accessibilityRole="radio"
              accessibilityState={{ selected: isSelected }}
              onPress={() => setIntention(option.value)}
              style={[styles.optionCard, isSelected && styles.selectedCard]}
            >
              <View style={styles.iconTile}>
                <Ionicons name={option.icon} size={22} color={colors.primary} />
              </View>

              <View style={styles.optionCopy}>
                <Text style={styles.optionTitle}>{option.title}</Text>
                <Text style={styles.optionDescription}>{option.description}</Text>
              </View>

              <View style={[styles.radio, isSelected && styles.radioSelected]}>
                {isSelected ? (
                  <Ionicons name="checkmark" size={14} color={colors.textOnPrimary} />
                ) : null}
              </View>
            </Pressable>
          );
        })}
      </View>

      <Banner
        tone="info"
        title="You're always in control."
        message="Only mutual likes can start conversations."
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  optionList: {
    gap: 12,
    marginBottom: 18,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.xl,
    padding: 16,
  },
  selectedCard: {
    borderColor: colors.primary,
  },
  iconTile: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionCopy: {
    flex: 1,
  },
  optionTitle: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 15,
    color: colors.textPrimary,
    marginBottom: 2,
  },
  optionDescription: {
    fontFamily: fonts.body,
    fontSize: 12,
    lineHeight: 17,
    color: colors.textSecondary,
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    backgroundColor: colors.primary,
  },
});
