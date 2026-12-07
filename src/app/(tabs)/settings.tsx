import { Ionicons } from '@expo/vector-icons';
import { router, type Href } from 'expo-router';
import { Alert, Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import Button from '@/components/ui/Button';
import Screen from '@/components/ui/Screen';
import { useAuth } from '@/context/AuthContext';
import { useConnections } from '@/context/ConnectionsContext';
import { useSettings } from '@/context/SettingsContext';
import { colors, fonts, radius } from '@/theme';

interface SettingsRowItem {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle: string;
  route: Href;
}

/**
 * Settings screen (matches image16.png).
 * Links to Account details, Discovery preferences, Privacy controls, Blocked accounts,
 * persists notification toggles, and signs out cleanly.
 */
export default function SettingsScreen() {
  const { signOut } = useAuth();
  const { blockedUsers } = useConnections();
  const { settings, updateNotifications } = useSettings();

  const sections: { title: string; items: SettingsRowItem[] }[] = [
    {
      title: 'Account',
      items: [
        {
          icon: 'person-outline',
          title: 'Account details',
          subtitle: 'Email, password and verification',
          route: '/settings/account' as Href,
        },
        {
          icon: 'eye-outline',
          title: 'Discovery preferences',
          subtitle: 'Who you want to meet',
          route: '/settings/discovery' as Href,
        },
      ],
    },
    {
      title: 'Privacy & safety',
      items: [
        {
          icon: 'shield-outline',
          title: 'Privacy controls',
          subtitle: 'Profile visibility and activity',
          route: '/settings/privacy' as Href,
        },
        {
          icon: 'close-outline',
          title: 'Blocked accounts',
          subtitle:
            blockedUsers.length > 0
              ? `${blockedUsers.length} blocked ${blockedUsers.length === 1 ? 'student' : 'students'}`
              : 'Manage blocked students',
          route: '/settings/blocked' as Href,
        },
      ],
    },
  ];

  const notifications: {
    icon: keyof typeof Ionicons.glyphMap;
    title: string;
    subtitle: string;
    value: boolean;
    onChange: (value: boolean) => void;
  }[] = [
    {
      icon: 'heart-outline',
      title: 'New matches',
      subtitle: 'When someone likes you back',
      value: settings.notifications.newMatches,
      onChange: (newMatches) => updateNotifications({ newMatches }),
    },
    {
      icon: 'chatbubble-outline',
      title: 'Messages',
      subtitle: 'New messages and replies',
      value: settings.notifications.messages,
      onChange: (messages) => updateNotifications({ messages }),
    },
    {
      icon: 'sparkles-outline',
      title: 'Discover tips',
      subtitle: 'Helpful connection suggestions',
      value: settings.notifications.discoverTips,
      onChange: (discoverTips) => updateNotifications({ discoverTips }),
    },
  ];

  const handleLogOut = () => {
    Alert.alert('Log out?', 'You can log back in anytime with your student email.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log out',
        style: 'destructive',
        onPress: () => {
          void signOut();
        },
      },
    ]);
  };

  return (
    <Screen edges={['top', 'left', 'right']}>
      <Text style={styles.heading}>Settings</Text>
      <Text style={styles.description}>Make Team Matrix work for you.</Text>

      {sections.map((section) => (
        <View key={section.title} style={styles.section}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          <View style={styles.card}>
            {section.items.map((item, index) => (
              <Pressable
                key={item.title}
                accessibilityRole="button"
                accessibilityLabel={item.title}
                onPress={() => router.push(item.route)}
                style={({ pressed }) => [
                  styles.row,
                  index !== section.items.length - 1 && styles.divider,
                  pressed && styles.pressed,
                ]}
              >
                <View style={styles.iconBox}>
                  <Ionicons name={item.icon} size={20} color={colors.primary} />
                </View>
                <View style={styles.rowText}>
                  <Text style={styles.rowTitle}>{item.title}</Text>
                  <Text style={styles.rowSubtitle}>{item.subtitle}</Text>
                </View>
                <Ionicons name="chevron-forward" size={19} color={colors.textPrimary} />
              </Pressable>
            ))}
          </View>
        </View>
      ))}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notifications</Text>
        <View style={styles.card}>
          {notifications.map((item, index) => (
            <View
              key={item.title}
              style={[
                styles.row,
                index !== notifications.length - 1 && styles.divider,
              ]}
            >
              <View style={styles.iconBox}>
                <Ionicons name={item.icon} size={20} color={colors.primary} />
              </View>
              <View style={styles.rowText}>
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
      </View>

      <Button
        label="Log out"
        variant="danger"
        icon="log-out-outline"
        onPress={handleLogOut}
        style={styles.logoutButton}
      />

      <Text style={styles.version}>Team Matrix · Version 1.0</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  heading: {
    fontFamily: fonts.heading,
    fontSize: 30,
    color: colors.textPrimary,
    marginTop: 6,
  },
  description: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 2,
    marginBottom: 20,
  },
  section: {
    marginBottom: 18,
  },
  sectionTitle: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 8,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 13,
    gap: 12,
  },
  pressed: {
    backgroundColor: '#FAF7FD',
  },
  divider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.divider,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowText: {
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
  logoutButton: {
    marginTop: 4,
  },
  version: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 14,
  },
});
