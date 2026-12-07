import { Link, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Banner from '@/components/ui/Banner';
import BrandMark from '@/components/ui/BrandMark';
import Button from '@/components/ui/Button';
import PageTitle from '@/components/ui/PageTitle';
import Screen from '@/components/ui/Screen';
import StepHeader from '@/components/ui/StepHeader';
import TextField from '@/components/ui/TextField';
import { useAuth } from '@/context/AuthContext';
import { getErrorMessage } from '@/lib/errors';
import { validateEmail } from '@/lib/validation';
import { colors, fonts } from '@/theme';

type FieldErrors = Partial<Record<'email' | 'password', string>>;

/** Log in screen with inline validation and a link to password reset. */
export default function LoginScreen() {
  const { signIn } = useAuth();
  const { reset } = useLocalSearchParams<{ reset?: string }>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleLogin = async () => {
    const nextErrors: FieldErrors = {
      email: validateEmail(email),
      password: password ? undefined : 'Enter your password.',
    };
    setErrors(nextErrors);
    setFormError(null);

    if (nextErrors.email || nextErrors.password) {
      return;
    }

    setSubmitting(true);
    try {
      await signIn(email, password);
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
        eyebrow="WELCOME BACK"
        title="Good to see you again."
        subtitle="Log in to continue connecting on campus."
      />

      {reset === '1' && !formError ? (
        <Banner
          tone="success"
          message="Your password has been updated. Log in with your new password."
        />
      ) : null}

      {formError ? <Banner tone="error" message={formError} /> : null}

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
        placeholder="Enter your password"
        isPassword
        autoCapitalize="none"
        autoComplete="current-password"
        value={password}
        onChangeText={setPassword}
        error={errors.password}
      />

      <Link href="/forgot-password" asChild>
        <Pressable accessibilityRole="link" hitSlop={8} style={styles.forgotLink}>
          <Text style={styles.forgotText}>Forgot password?</Text>
        </Pressable>
      </Link>

      <Button
        label="Log in"
        icon="arrow-forward"
        loading={submitting}
        onPress={handleLogin}
      />

      <View style={styles.bottomRow}>
        <Text style={styles.bottomText}>New here? </Text>
        <Link href="/create-account" style={styles.bottomLink}>
          Create account
        </Link>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  logoWrap: {
    marginBottom: 18,
  },
  forgotLink: {
    alignSelf: 'flex-end',
    marginTop: -6,
    marginBottom: 20,
  },
  forgotText: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 13,
    color: colors.primary,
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
