import { StyleSheet, Switch, Text, View } from 'react-native';
import Banner from '@/components/ui/Banner';
import PageTitle from '@/components/ui/PageTitle';
import Screen from '@/components/ui/Screen';
import StepHeader from '@/components/ui/StepHeader';
import { useSettings } from '@/context/SettingsContext';
import { colors, fonts, radius } from '@/theme';

/** Settings sub-page: manage profile visibility, online indicator, and read receipts. */
export default function PrivacyControlsScreen() {
  const { settings, updatePrivacy } = useSettings();

  const controls = [
    {
      title: 'Show me on Discover',
      subtitle: 'Let verified students see your card in Discover',
      value: settings.privacy.discoverable,
      onChange: (discoverable: boolean) => updatePrivacy({ discoverable }),
    },
    {
      title: 'Show online status',
      subtitle: 'Display "Active now" when you are using Team Matrix',
      value: settings.privacy.showOnlineStatus,
      onChange: (showOnlineStatus: boolean) => updatePrivacy({ showOnlineStatus }),
    },
    {
      title: 'Show department on profile',
      subtitle: 'Let students see your department and academic level',
      value: settings.privacy.showDepartment,
      onChange: (showDepartment: boolean) => updatePrivacy({ showDepartment }),
    },
    {
      title: 'Read receipts',
      subtitle: 'Let matches know when you have opened a message',
      value: settings.privacy.readReceipts,
      onChange: (readReceipts: boolean) => updatePrivacy({ readReceipts }),
    },
  ];

  return (
    <Screen>
      <StepHeader />

      <PageTitle
        eyebrow="PRIVACY & SAFETY"
        title="Privacy controls"
        subtitle="Decide what other students can see on your profile and in chat."
      />

      <View style={styles.card}>
        {controls.map((item, index) => (
          <View
            key={item.title}
            style={[styles.row, index !== controls.length - 1 && styles.divider]}
          >
            <View style={styles.copy}>
              <Text style={styles.rowTitle}>{item.title}</Text>
              <Text style={styles.rowSubtitle}>{item.subtitle}</Text>
            </View>
            <Switch
              value={item.value}
              onValueChange={item.onChange}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={colors.surface}
            />
          </View>
        ))}
      </View>

      <Banner
        tone="info"
        title="Only mutual likes can chat"
        message="Nobody can message you until you have both liked each other."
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
    marginBottom: 18,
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
