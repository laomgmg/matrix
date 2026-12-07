import { Alert, StyleSheet, Switch, Text, View } from 'react-native';
import Button from '@/components/ui/Button';
import OptionPicker from '@/components/ui/OptionPicker';
import PageTitle from '@/components/ui/PageTitle';
import Screen from '@/components/ui/Screen';
import StepHeader from '@/components/ui/StepHeader';
import { useConnections } from '@/context/ConnectionsContext';
import { useProfile } from '@/context/ProfileContext';
import { useSettings } from '@/context/SettingsContext';
import { GENDERS, INTENTION_OPTIONS } from '@/data/options';
import { colors, fonts, radius } from '@/theme';
import type { Gender, Intention } from '@/types/user';

const PREFERRED_GENDERS: (Gender | 'Everyone')[] = ['Everyone', ...GENDERS];

/** Settings sub-page: configure who appears in Discover and reset passes. */
export default function DiscoveryPreferencesScreen() {
  const { profile, updateProfile } = useProfile();
  const { resetPasses } = useConnections();
  const { settings, updateDiscovery } = useSettings();

  const handleResetPasses = () => {
    resetPasses();
    Alert.alert('Passes cleared', 'Previously passed profiles can now appear in Discover again.');
  };

  return (
    <Screen>
      <StepHeader />

      <PageTitle
        eyebrow="DISCOVERY"
        title="Discovery preferences"
        subtitle="Fine-tune who you want to meet around campus."
      />

      <OptionPicker
        label="Show me"
        value={settings.discovery.preferredGender}
        options={PREFERRED_GENDERS}
        onChange={(preferredGender) => updateDiscovery({ preferredGender })}
      />

      <OptionPicker<Intention>
        label="Connection intention"
        value={profile.intention}
        options={INTENTION_OPTIONS.map((item) => item.value)}
        formatOption={(val) =>
          INTENTION_OPTIONS.find((item) => item.value === val)?.title ?? val
        }
        onChange={(intention) => updateProfile({ intention })}
      />

      <View style={styles.card}>
        <View style={[styles.row, styles.divider]}>
          <View style={styles.copy}>
            <Text style={styles.rowTitle}>Same department priority</Text>
            <Text style={styles.rowSubtitle}>Show students from your department sooner</Text>
          </View>
          <Switch
            value={settings.discovery.sameDepartmentFirst}
            onValueChange={(sameDepartmentFirst) => updateDiscovery({ sameDepartmentFirst })}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor={colors.surface}
          />
        </View>

        <View style={styles.row}>
          <View style={styles.copy}>
            <Text style={styles.rowTitle}>On-campus students only</Text>
            <Text style={styles.rowSubtitle}>Prioritize active campus students</Text>
          </View>
          <Switch
            value={settings.discovery.onCampusOnly}
            onValueChange={(onCampusOnly) => updateDiscovery({ onCampusOnly })}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor={colors.surface}
          />
        </View>
      </View>

      <Button
        label="Reset passed profiles"
        variant="secondary"
        icon="refresh-outline"
        onPress={handleResetPasses}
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
    marginBottom: 20,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  divider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.divider,
  },
  copy: {
    flex: 1,
  },
  rowTitle: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 14,
    color: colors.textPrimary,
  },
  rowSubtitle: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
});
