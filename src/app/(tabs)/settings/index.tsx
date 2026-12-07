import { Ionicons } from '@expo/vector-icons';
import { router, type Href } from 'expo-router';
import { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSession } from '@/context/SessionContext';
import { colors } from '@/theme/tokens';

export default function SettingsScreen() {
  const { signOut } = useSession();
  const [newMatches, setNewMatches] = useState(true);
  const [messages, setMessages] = useState(true);
  const [discoverTips, setDiscoverTips] = useState(false);

  const sections = [
    {
      title: 'Account',
      items: [
        {
          icon: 'person-outline' as const,
          title: 'Account details',
          subtitle: 'Email, password and verification',
          route: '/(tabs)/settings/account',
        },
        {
          icon: 'eye-outline' as const,
          title: 'Discovery preferences',
          subtitle: 'Who you want to meet',
          route: '/(tabs)/settings/discovery',
        },
      ],
    },
    {
      title: 'Privacy & safety',
      items: [
        {
          icon: 'shield-outline' as const,
          title: 'Privacy controls',
          subtitle: 'Profile visibility and activity',
          route: '/(tabs)/settings/privacy',
        },
        {
          icon: 'close-outline' as const,
          title: 'Blocked accounts',
          subtitle: 'Manage blocked students',
          route: '/(tabs)/settings/blocked',
        },
      ],
    },
  ];

  const notifications = [
    {
      icon: 'heart-outline' as const,
      title: 'New matches',
      subtitle: 'When someone likes you back',
      value: newMatches,
      setter: setNewMatches,
    },
    {
      icon: 'chatbubble-outline' as const,
      title: 'Messages',
      subtitle: 'New messages and replies',
      value: messages,
      setter: setMessages,
    },
    {
      icon: 'sparkles-outline' as const,
      title: 'Discover tips',
      subtitle: 'Helpful connection suggestions',
      value: discoverTips,
      setter: setDiscoverTips,
    },
  ];

  return (
    <SafeAreaView edges={['top', 'right', 'left']} style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.heading}>Settings</Text>
        <Text style={styles.description}>Make Matrix work for you.</Text>

        {sections.map((section) => (
          <View key={section.title}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.card}>
              {section.items.map((item, index) => (
                <TouchableOpacity
                  key={item.title}
                  accessibilityRole="button"
                  onPress={() => router.push(item.route as Href)}
                  style={[
                    styles.row,
                    index !== section.items.length - 1 && styles.border,
                  ]}
                >
                  <View style={styles.iconBox}>
                    <Ionicons
                      name={item.icon}
                      size={21}
                      color={colors.primary}
                    />
                  </View>

                  <View style={styles.rowText}>
                    <Text style={styles.rowTitle}>{item.title}</Text>
                    <Text style={styles.subtitle}>{item.subtitle}</Text>
                  </View>

                  <Ionicons
                    name="chevron-forward"
                    size={19}
                    color={colors.textPrimary}
                  />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        <Text style={styles.sectionTitle}>Notifications</Text>
        <View style={styles.card}>
          {notifications.map((item, index) => (
            <View
              key={item.title}
              style={[
                styles.row,
                index !== notifications.length - 1 && styles.border,
              ]}
            >
              <View style={styles.iconBox}>
                <Ionicons name={item.icon} size={21} color={colors.primary} />
              </View>

              <View style={styles.rowText}>
                <Text style={styles.rowTitle}>{item.title}</Text>
                <Text style={styles.subtitle}>{item.subtitle}</Text>
              </View>

              <Switch
                value={item.value}
                onValueChange={item.setter}
                trackColor={{ false: '#DAD5DF', true: colors.primary }}
                thumbColor={colors.surface}
              />
            </View>
          ))}
        </View>

        <TouchableOpacity
          accessibilityRole="button"
          onPress={signOut}
          style={styles.logout}
        >
          <Ionicons name="log-out-outline" size={21} color={colors.danger} />
          <Text style={styles.logoutText}>Log out</Text>
        </TouchableOpacity>

        <Text style={styles.version}>Matrix · Version 1.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 28,
  },
  heading: {
    fontSize: 27,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  description: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 3,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textSecondary,
    marginBottom: 9,
    marginTop: 5,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 17,
    marginBottom: 17,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    minHeight: 64,
  },
  border: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  rowText: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 3,
  },
  logout: {
    backgroundColor: colors.dangerSoft,
    height: 48,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 4,
  },
  logoutText: {
    color: colors.danger,
    fontWeight: '700',
    fontSize: 14,
  },
  version: {
    textAlign: 'center',
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 16,
  },
});
