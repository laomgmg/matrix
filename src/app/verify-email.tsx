import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Banner from '@/components/ui/Banner';
import BrandMark from '@/components/ui/BrandMark';
import Button from '@/components/ui/Button';
import CodeInput from '@/components/ui/CodeInput';
import Screen from '@/components/ui/Screen';
import StepHeader from '@/components/ui/StepHeader';
import { useAuth } from '@/context/AuthContext';
import { getErrorMessage } from '@/lib/errors';
import { colors, fonts, radius } from '@/theme';

/**
 * Student email verification screen (matches image6.png).
 * Going back signs out of the unverified session so the user can change their email.
 */
export default function VerifyEmailScreen() {
  const { account, demoVerificationCode, verifyEmail, resendVerificationCode, signOut } = useAuth();
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [resentNote, setResentNote] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleVerify = async () => {
    setError(null);
    setResentNote(false);

    if (code.trim().length < 4) {
      setError('Enter all 4 digits of the verification code.');
      return;
    }

    setSubmitting(true);
    try {
      await verifyEmail(code);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleResend = async () => {
    setError(null);
    await resendVerificationCode();
    setResentNote(true);
  };

  return (
    <Screen>
      <StepHeader onBack={signOut} />

      <BrandMark size={48} />

      <View style={styles.hero}>
        <View style={styles.mailTile}>
          <Ionicons name="mail-outline" size={28} color={colors.primary} />
          <View style={styles.checkDot}>
            <Ionicons name="checkmark" size={12} color={colors.textOnPrimary} />
          </View>
        </View>

        <Text style={styles.eyebrow}>ONE QUICK CHECK</Text>
        <Text style={styles.title}>Verify your student email.</Text>
        <Text style={styles.subtitle}>
          We sent a 4-digit code to{' '}
          <Text style={styles.email}>{account?.email ?? 'your email'}</Text>
        </Text>
      </View>

      {demoVerificationCode ? (
        <Banner
          tone="info"
          title="Demo verification code"
          message={`Enter ${demoVerificationCode} below to verify your account.`}
        />
      ) : null}

      {resentNote ? (
        <Banner tone="success" message="A new 4-digit code has been sent." />
      ) : null}

      {error ? <Banner tone="error" message={error} /> : null}

      <CodeInput value={code} onChange={setCode} hasError={Boolean(error)} />

      <Button label="Verify & continue" loading={submitting} onPress={handleVerify} />

      <View style={styles.resendRow}>
        <Text style={styles.resendText}>Didn&apos;t get it? </Text>
        <Pressable accessibilityRole="button" hitSlop={8} onPress={handleResend}>
          <Text style={styles.resendLink}>Resend code</Text>
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    alignItems: 'center',
    marginTop: 12,
  },
  mailTile: {
    width: 72,
    height: 72,
    borderRadius: radius.xl,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  checkDot: {
    position: 'absolute',
    right: -4,
    bottom: -4,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#86DFC7',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.background,
  },
  eyebrow: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 11,
    letterSpacing: 1.6,
    color: colors.primary,
    marginBottom: 8,
  },
  title: {
    fontFamily: fonts.heading,
    fontSize: 30,
    lineHeight: 36,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  email: {
    fontFamily: fonts.bodyExtraBold,
    color: colors.textPrimary,
  },
  resendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 18,
  },
  resendText: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.textSecondary,
  },
  resendLink: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 13,
    color: colors.primary,
  },
});
