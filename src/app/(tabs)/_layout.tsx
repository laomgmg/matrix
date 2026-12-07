import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { useChat } from '@/context/ChatContext';
import { useDiscover } from '@/context/DiscoverContext';
import { colors } from '@/theme/tokens';

export default function TabsLayout() {
  const { totalUnreadCount } = useChat();
  const { likedUserIds } = useDiscover();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: 66,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="discover"
        options={{
          title: 'Discover',
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="compass-outline"
              size={size}
              color={focused ? colors.primary : colors.textMuted}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="matches"
        options={{
          title: 'Matches',
          tabBarBadge: likedUserIds.length > 0 ? likedUserIds.length : undefined,
          tabBarBadgeStyle: {
            backgroundColor: colors.primary,
            color: colors.surface,
            fontSize: 11,
          },
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="heart-outline"
              size={size}
              color={focused ? colors.primary : colors.textMuted}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="messages"
        options={{
          title: 'Messages',
          tabBarBadge: totalUnreadCount > 0 ? totalUnreadCount : undefined,
          tabBarBadgeStyle: {
            backgroundColor: colors.danger,
            color: colors.surface,
            fontSize: 11,
          },
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="chatbubble-outline"
              size={size}
              color={focused ? colors.primary : colors.textMuted}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="person-outline"
              size={size}
              color={focused ? colors.primary : colors.textMuted}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="settings-outline"
              size={size}
              color={focused ? colors.primary : colors.textMuted}
            />
          ),
        }}
      />
    </Tabs>
  );
}
