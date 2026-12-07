import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import IconButton from '@/components/ui/IconButton';
import { colors, fonts } from '@/theme';

interface StepHeaderProps {
  /** Hide the back arrow (e.g. on the first step, where there's nothing to go back to). */
  showBack?: boolean;
  onBack?: () => void;
  onSkip?: () => void;
  /** 0 to 1. When given, draws the purple onboarding progress bar under the header. */
  progress?: number;
}

/** Top bar for auth and onboarding: back arrow on the left, "Skip" on the right, optional progress bar. */
export default function StepHeader({ showBack = true, onBack, onSkip, progress }: StepHeaderProps) {
  const handleBack = () => {
    if (onBack) {
      onBack();
    } else if (router.canGoBack()) {
      router.back();
    }
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        {showBack ? (
          <IconButton
            icon="arrow-back"
            variant="plain"
            accessibilityLabel="Go back"
            onPress={handleBack}
          />
        ) : (
          <View style={styles.placeholder} />
        )}
        {onSkip ? (
          <Pressable accessibilityRole="button" hitSlop={10} onPress={onSkip}>
            <Text style={styles.skip}>Skip</Text>
          </Pressable>
        ) : null}
      </View>

      {progress !== undefined ? (
        <View
          accessibilityRole="progressbar"
          accessibilityValue={{ min: 0, max: 100, now: Math.round(progress * 100) }}
          style={styles.track}
        >
          <View style={[styles.fill, { width: `${Math.min(Math.max(progress, 0), 1) * 100}%` }]} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 18,
  },
  row: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginLeft: -10,
  },
  placeholder: {
    width: 44,
    height: 44,
  },
  skip: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 13,
    color: colors.primary,
  },
  track: {
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.border,
    overflow: 'hidden',
    marginTop: 6,
  },
  fill: {
    height: '100%',
    borderRadius: 3,
    backgroundColor: colors.primary,
  },
});
