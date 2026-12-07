import { Link } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Banner from '@/components/ui/Banner';
import BrandMark from '@/components/ui/BrandMark';
import Button from '@/components/ui/Button';
import PageTitle from '@/components/ui/PageTitle';
import Screen from '@/components/ui/Screen';
import StepHeader from '@/components/ui/StepHeader';
import TextField from '@/components/ui/TextField';
import { useAuth } from '@/context/AuthContext';
import { getErrorMessage } from '@/lib/errors';
import { validateEmail, validateFullName, validatePassword } from '@/lib/validation';
import { colors, fonts } from '@/theme';

type FieldErrors = Partial<Record<'fullName' | 'email' | 'password', string>>;

/**
 * Create account screen (matches image7.png).
 * Validates inputs inline, creates a local salted-hash account, and hands off
 * to the root navigator which automatically redirects to Verify Email.
 */
export default function CreateAccountScreen() {
  const { signUp } = useAuth();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    const nextErrors: FieldErrors = {
      fullName: validateFullName(fullName),
      email: validateEmail(email),
      password: validatePassword(password),
    };
    setErrors(nextErrors);
    setFormError(null);

    if (nextErrors.fullName || nextErrors.email || nextErrors.password) {
      return;
    }

    setSubmitting(true);
    try {
      await signUp({ fullName, email, password });
    } catch (error) {
      setFormError(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Screen>
      <StepHeader />

      <View style={styles.logoWrap}>
        <BrandMark size={48} />
      </View>

      <PageTitle
        eyebrow="JOIN THE MATRIX"
        title="Let's get you connected."
        subtitle="Use your student email to create your account."
      />

      {formError ? <Banner tone="error" message={formError} /> : null}

      <TextField
        label="Full name"
        icon="person-outline"
        placeholder="Your full name"
        autoCapitalize="words"
        autoComplete="name"
        value={fullName}
        onChangeText={setFullName}
        error={errors.fullName}
      />

      <TextField
        label="Student email"
        icon="mail-outline"
        placeholder="you@student.babcock.edu.ng"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        value={email}
        onChangeText={setEmail}
        error={errors.email}
      />

      <TextField
        label="Password"
        icon="lock-closed-outline"
        placeholder="At least 8 characters"
        isPassword
        autoCapitalize="none"
        autoComplete="new-password"
        value={password}
        onChangeText={setPassword}
        error={errors.password}
      />

      <Button
        label="Create account"
        icon="arrow-forward"
        loading={submitting}
        onPress={handleSubmit}
        style={styles.submitButton}
      />

      <View style={styles.bottomRow}>
        <Text style={styles.bottomText}>Already in? </Text>
        <Link href="/login" style={styles.bottomLink}>
          Log in
        </Link>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  logoWrap: {
    marginBottom: 18,
  },
  submitButton: {
    marginTop: 6,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 18,
  },
  bottomText: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.textSecondary,
  },
  bottomLink: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 13,
    color: colors.primary,
  },
});
