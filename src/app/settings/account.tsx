import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import Banner from '@/components/ui/Banner';
import Button from '@/components/ui/Button';
import PageTitle from '@/components/ui/PageTitle';
import Screen from '@/components/ui/Screen';
import StepHeader from '@/components/ui/StepHeader';
import TextField from '@/components/ui/TextField';
import { useAuth } from '@/context/AuthContext';
import { getErrorMessage } from '@/lib/errors';
import { validatePassword } from '@/lib/validation';
import { colors, fonts, radius } from '@/theme';

/** Settings sub-page: view account email/verification, change password, or delete account. */
export default function AccountSettingsScreen() {
  const { account, changePassword, deleteAccount } = useAuth();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleChangePassword = async () => {
    setError(null);
    setSuccess(false);

    if (!currentPassword) {
      setError('Enter your current password.');
      return;
    }
    const nextError = validatePassword(newPassword);
    if (nextError) {
      setError(nextError);
      return;
    }

    setSaving(true);
    try {
      await changePassword(currentPassword, newPassword);
      setCurrentPassword('');
      setNewPassword('');
      setSuccess(true);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete account?',
      'This removes your local account and signs you out.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete account',
          style: 'destructive',
          onPress: () => {
            void deleteAccount();
          },
        },
      ]
    );
  };

  return (
    <Screen>
      <StepHeader />

      <PageTitle
        eyebrow="ACCOUNT"
        title="Account details"
        subtitle="Review your verified student email and update your password."
      />

      <View style={styles.card}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Name</Text>
          <Text style={styles.infoValue}>{account?.fullName ?? 'Student'}</Text>
        </View>
        <View style={[styles.infoRow, styles.divider]}>
          <Text style={styles.infoLabel}>Email</Text>
          <Text style={styles.infoValue}>{account?.email ?? '—'}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Verification</Text>
          <View style={styles.verifiedPill}>
            <Ionicons
              name={account?.emailVerified ? 'checkmark-circle' : 'time-outline'}
              size={14}
              color={colors.mintText}
            />
            <Text style={styles.verifiedText}>
              {account?.emailVerified ? 'Verified' : 'Pending'}
            </Text>
          </View>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Change password</Text>

      {success ? <Banner tone="success" message="Your password has been updated." /> : null}
      {error ? <Banner tone="error" message={error} /> : null}

      <TextField
        label="Current password"
        icon="lock-closed-outline"
        placeholder="Enter current password"
        isPassword
        autoCapitalize="none"
        value={currentPassword}
        onChangeText={setCurrentPassword}
      />

      <TextField
        label="New password"
        icon="lock-closed-outline"
        placeholder="At least 8 characters"
        isPassword
        autoCapitalize="none"
        value={newPassword}
        onChangeText={setNewPassword}
      />

      <Button
        label="Update password"
        loading={saving}
        onPress={handleChangePassword}
        style={styles.updateButton}
      />

      <Button
        label="Delete account"
        variant="danger"
        icon="trash-outline"
        onPress={handleDeleteAccount}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    gap: 12,
  },
  divider: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: colors.divider,
  },
  infoLabel: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 13,
    color: colors.textSecondary,
  },
  infoValue: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 13,
    color: colors.textPrimary,
    flexShrink: 1,
  },
  verifiedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.mint,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  verifiedText: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 11,
    color: colors.mintText,
  },
  sectionTitle: {
    fontFamily: fonts.heading,
    fontSize: 20,
    color: colors.textPrimary,
    marginBottom: 12,
  },
  updateButton: {
    marginBottom: 14,
  },
});
