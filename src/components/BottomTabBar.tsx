import { Ionicons } from '@expo/vector-icons';
import type { BottomTabBarProps } from 'expo-router/tabs';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useChat } from '@/context/ChatContext';
import { colors, fonts, radius } from '@/theme';

interface TabMeta {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
}

const TAB_META: Record<string, TabMeta> = {
  index: { label: 'Discover', icon: 'compass-outline' },
  matches: { label: 'Matches', icon: 'person-add-outline' },
  messages: { label: 'Messages', icon: 'chatbubble-outline' },
  profile: { label: 'Profile', icon: 'person-outline' },
  settings: { label: 'Settings', icon: 'settings-outline' },
};

/**
 * Shared 5-tab bar matching the Figma mockups (Discover, Matches, Messages, Profile, Settings).
 * Passed to Expo Router's `<Tabs tabBar={...} />` so tab state stays synced automatically.
 */
export default function BottomTabBar({
  state,
  emitter,
  navigateToTab,
  insets,
}: BottomTabBarProps) {
  const { totalUnreadCount } = useChat();

  return (
    <View
      accessibilityRole="tablist"
      style={[styles.tabBar, { paddingBottom: Math.max(insets.bottom, 6) }]}
    >
      {state.routes.map((route, index) => {
        const meta = TAB_META[route.name];
        if (!meta) return null;

        const isActive = state.index === index;
        const showUnreadDot = route.name === 'messages' && totalUnreadCount > 0;

        const handlePress = () => {
          const event = emitter.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isActive && !event.defaultPrevented) {
            navigateToTab(route.key);
          }
        };

        return (
          <Pressable
            key={route.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            accessibilityLabel={meta.label}
            onPress={handlePress}
            style={styles.tabItem}
          >
            <View style={[styles.iconWrap, isActive && styles.activeIconWrap]}>
              <Ionicons
                name={meta.icon}
                size={20}
                color={isActive ? colors.primary : colors.textMuted}
              />
              {showUnreadDot ? <View style={styles.unreadDot} /> : null}
            </View>
            <Text style={[styles.label, isActive && styles.activeLabel]}>{meta.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    paddingTop: 8,
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.divider,
  },
  tabItem: {
    minWidth: 58,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  iconWrap: {
    position: 'relative',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeIconWrap: {
    backgroundColor: colors.primarySoft,
  },
  unreadDot: {
    position: 'absolute',
    top: 3,
    right: 8,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.danger,
    borderWidth: 1.5,
    borderColor: colors.surface,
  },
  label: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 10,
    color: colors.textMuted,
  },
  activeLabel: {
    fontFamily: fonts.bodyExtraBold,
    color: colors.primary,
  },
});
