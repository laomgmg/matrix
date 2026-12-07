import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Banner from '@/components/ui/Banner';
import BrandMark from '@/components/ui/BrandMark';
import Button from '@/components/ui/Button';
import CodeInput from '@/components/ui/CodeInput';
import PageTitle from '@/components/ui/PageTitle';
import Screen from '@/components/ui/Screen';
import StepHeader from '@/components/ui/StepHeader';
import TextField from '@/components/ui/TextField';
import * as authService from '@/lib/authService';
import { getErrorMessage } from '@/lib/errors';
import { validateEmail, validatePassword } from '@/lib/validation';

/**
 * Two-step password reset flow:
 *  1. Enter the account email to request a 4-digit reset code.
 *  2. Enter the 4-digit code + a new password to update the account.
 */
export default function ForgotPasswordScreen() {
  const [step, setStep] = useState<'request' | 'reset'>('request');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [demoCode, setDemoCode] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | undefined>();
  const [passwordError, setPasswordError] = useState<string | undefined>();
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleRequestCode = async () => {
    const error = validateEmail(email);
    setEmailError(error);
    setFormError(null);
    if (error) return;

    setSubmitting(true);
    try {
      const issued = await authService.requestPasswordReset(email);
      setDemoCode(issued);
      setStep('reset');
    } catch (err) {
      setFormError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetPassword = async () => {
    const pwdError = validatePassword(newPassword);
    setPasswordError(pwdError);
    setFormError(null);

    if (code.trim().length < 4) {
      setFormError('Enter the 4-digit reset code.');
      return;
    }
    if (pwdError) return;

    setSubmitting(true);
    try {
      await authService.resetPassword(email, code, newPassword);
      router.replace({ pathname: '/login', params: { reset: '1' } });
    } catch (err) {
      setFormError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Screen>
      <StepHeader
        onBack={() => {
          if (step === 'reset') {
            setStep('request');
            setFormError(null);
          } else {
            router.back();
          }
        }}
      />

      <View style={styles.logoWrap}>
        <BrandMark size={48} />
      </View>

      {step === 'request' ? (
        <>
          <PageTitle
            eyebrow="ACCOUNT RECOVERY"
            title="Reset your password."
            subtitle="Enter the email you signed up with and we'll send a 4-digit reset code."
          />

          {formError ? <Banner tone="error" message={formError} /> : null}

          <TextField
            label="Email address"
            icon="mail-outline"
            placeholder="you@student.babcock.edu.ng"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            value={email}
            onChangeText={setEmail}
            error={emailError}
          />

          <Button
            label="Send reset code"
            icon="arrow-forward"
            loading={submitting}
            onPress={handleRequestCode}
          />
        </>
      ) : (
        <>
          <PageTitle
            eyebrow="CHECK YOUR EMAIL"
            title="Enter the reset code."
            subtitle={`We sent a 4-digit code to ${email.trim()}.`}
          />

          {demoCode ? (
            <Banner
              tone="info"
              title="Demo mode"
              message={`Your reset code is ${demoCode}.`}
            />
          ) : (
            <Banner
              tone="info"
              message="If an account exists for that email, enter the code sent to it."
            />
          )}

          {formError ? <Banner tone="error" message={formError} /> : null}

          <CodeInput value={code} onChange={setCode} hasError={Boolean(formError)} />

          <TextField
            label="New password"
            icon="lock-closed-outline"
            placeholder="At least 8 characters"
            isPassword
            autoCapitalize="none"
            value={newPassword}
            onChangeText={setNewPassword}
            error={passwordError}
          />

          <Button
            label="Update password"
            icon="checkmark"
            loading={submitting}
            onPress={handleResetPassword}
          />
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  logoWrap: {
    marginBottom: 18,
  },
});
