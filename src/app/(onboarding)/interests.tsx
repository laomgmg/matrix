import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Banner from '@/components/ui/Banner';
import Button from '@/components/ui/Button';
import Chip from '@/components/ui/Chip';
import PageTitle from '@/components/ui/PageTitle';
import Screen from '@/components/ui/Screen';
import StepHeader from '@/components/ui/StepHeader';
import { useProfile } from '@/context/ProfileContext';
import { INTERESTS } from '@/data/options';
import { MIN_INTERESTS } from '@/lib/validation';
import { colors, fonts, radius } from '@/theme';

/**
 * Onboarding Step 3: Interests (matches image3.png).
 * Students pick at least 3 interests so shared tags can be highlighted in Discover.
 */
export default function InterestsScreen() {
  const { profile, updateProfile, completeOnboarding } = useProfile();
  const [selected, setSelected] = useState<string[]>(profile.interests);
  const [error, setError] = useState<string | null>(null);

  const toggleInterest = (interest: string) => {
    setError(null);
    setSelected((current) =>
      current.includes(interest)
        ? current.filter((item) => item !== interest)
        : [...current, interest]
    );
  };

  const handleContinue = () => {
    if (selected.length < MIN_INTERESTS) {
      setError(`Pick at least ${MIN_INTERESTS} interests to continue, or tap Skip.`);
      return;
    }

    updateProfile({ interests: selected });
    router.push('/intentions');
  };

  return (
    <Screen
      footer={
        <Button label="Continue" icon="arrow-forward" onPress={handleContinue} />
      }
    >
      <StepHeader progress={0.75} onSkip={() => completeOnboarding()} />

      <PageTitle
        eyebrow="YOUR KIND OF FUN"
        title="What are you into?"
        subtitle={`Pick at least ${MIN_INTERESTS}. Shared interests make easy openers.`}
      />

      {error ? <Banner tone="error" message={error} /> : null}

      <View style={styles.chipGrid}>
        {INTERESTS.map((interest, index) => (
          <Chip
            key={interest}
            label={interest}
            colorIndex={index}
            selected={selected.includes(interest)}
            onPress={() => toggleInterest(interest)}
          />
        ))}
      </View>

      <View style={styles.counterCard}>
        <Text style={styles.counterNumber}>{selected.length}</Text>
        <Text style={styles.counterLabel}>
          {selected.length === 1 ? 'interest selected' : 'interests selected'}
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  chipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 24,
  },
  counterCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 18,
  },
  counterNumber: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 16,
    color: colors.primary,
  },
  counterLabel: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.textSecondary,
  },
});
