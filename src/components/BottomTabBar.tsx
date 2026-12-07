import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { useChat } from '@/context/ChatContext';
import { CHAT_COLORS } from '@/styles/chatTheme';

export type AppTabName =
  | 'Discover'
  | 'Matches'
  | 'Messages'
  | 'Profile'
  | 'Settings';

interface TabConfig {
  label: AppTabName;
  icon: keyof typeof Ionicons.glyphMap;
  route?: '/' | '/messages' | '/settings';
}

const TABS: TabConfig[] = [
  { label: 'Discover', icon: 'compass-outline' },
  { label: 'Matches', icon: 'person-add-outline' },
  { label: 'Messages', icon: 'chatbubble-outline', route: '/messages' },
  { label: 'Profile', icon: 'person-outline', route: '/' },
  { label: 'Settings', icon: 'settings-outline', route: '/settings' },
];

interface BottomTabBarProps {
  activeTab: AppTabName;
}

/** Shared bottom navigation bar matching the Team Matrix Figma design. */
export default function BottomTabBar({ activeTab }: BottomTabBarProps) {
  const { totalUnreadCount } = useChat();

  const handlePress = (tab: TabConfig) => {
    if (tab.label === activeTab) {
      return;
    }

    if (tab.route) {
      router.replace(tab.route);
      return;
    }

    Alert.alert(
      `${tab.label} coming soon`,
      `The ${tab.label} tab is being built on another feature branch.`
    );
  };

  return (
    <View accessibilityRole="tablist" style={styles.tabBar}>
      {TABS.map((tab) => {
        const isActive = tab.label === activeTab;
        const showUnreadDot = tab.label === 'Messages' && totalUnreadCount > 0;

        return (
          <Pressable
            key={tab.label}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            onPress={() => handlePress(tab)}
            style={styles.tabItem}
          >
            <View style={[styles.iconWrap, isActive && styles.activeIconWrap]}>
              <Ionicons
                name={tab.icon}
                size={20}
                color={isActive ? CHAT_COLORS.primary : CHAT_COLORS.textMuted}
              />
              {showUnreadDot ? <View style={styles.unreadDot} /> : null}
            </View>
            <Text style={[styles.tabLabel, isActive && styles.activeTabLabel]}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    backgroundColor: CHAT_COLORS.surface,
    height: 68,
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: CHAT_COLORS.border,
  },
  tabItem: {
    minWidth: 58,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    paddingVertical: 4,
  },
  iconWrap: {
    position: 'relative',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeIconWrap: {
    backgroundColor: CHAT_COLORS.primarySoft,
  },
  unreadDot: {
    position: 'absolute',
    top: 3,
    right: 8,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: CHAT_COLORS.danger,
    borderWidth: 1.5,
    borderColor: CHAT_COLORS.surface,
  },
  tabLabel: {
    fontSize: 10,
    color: CHAT_COLORS.textMuted,
  },
  activeTabLabel: {
    color: CHAT_COLORS.primary,
    fontWeight: '700',
  },
});
