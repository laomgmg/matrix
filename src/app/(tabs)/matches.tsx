import { Ionicons } from '@expo/vector-icons';
import { router, type Href } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Avatar from '@/components/ui/Avatar';
import IconButton from '@/components/ui/IconButton';
import Screen from '@/components/ui/Screen';
import { useChat } from '@/context/ChatContext';
import { countSharedInterests, useConnections } from '@/context/ConnectionsContext';
import { useProfile } from '@/context/ProfileContext';
import { colors, fonts, radius } from '@/theme';
import type { UserProfile } from '@/types/user';

/**
 * Matches / Connections screen (matches image11.png).
 * Shows people who already like you ("New matches") and your mutual matches
 * ("Your connections") with quick links to view their profile or start chatting.
 */
export default function MatchesScreen() {
  const { profile } = useProfile();
  const { matches, newMatches } = useConnections();
  const { startConversation } = useChat();
  const [showAll, setShowAll] = useState(false);

  const visibleConnections = showAll ? matches : matches.slice(0, 4);

  const openProfile = (userId: string) => {
    router.push({
      pathname: '/profile/[id]',
      params: { id: userId },
    } as unknown as Href);
  };

  const openChat = (user: UserProfile) => {
    const conversationId = startConversation(user);
    router.push({
      pathname: '/chat/[id]',
      params: { id: conversationId },
    } as unknown as Href);
  };

  return (
    <Screen edges={['top', 'left', 'right']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerCopy}>
          <Text style={styles.title}>Connections</Text>
          <Text style={styles.subtitle}>Your people are finding you.</Text>
        </View>
        <IconButton
          icon="compass-outline"
          accessibilityLabel="Back to Discover"
          onPress={() => router.replace('/' as Href)}
        />
      </View>

      {/* New Matches (admirers waiting for your like) */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>New matches</Text>
        {newMatches.length > 0 ? (
          <Text style={styles.sectionAction}>{newMatches.length} new</Text>
        ) : null}
      </View>

      {newMatches.length > 0 ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.newMatchesRow}
        >
          {newMatches.map((user) => (
            <Pressable
              key={user.id}
              accessibilityRole="button"
              accessibilityLabel={`View ${user.name}'s profile`}
              onPress={() => openProfile(user.id)}
              style={styles.newMatchItem}
            >
              <View style={styles.newMatchRing}>
                <Avatar name={user.name} uri={user.photos[0]} size={76} rounded={24} />
                <View style={styles.newPill}>
                  <Text style={styles.newPillText}>NEW</Text>
                </View>
              </View>
              <Text numberOfLines={1} style={styles.newMatchName}>
                {user.name.split(' ')[0]}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      ) : (
        <View style={styles.emptySmallCard}>
          <Text style={styles.emptySmallText}>
            You&apos;ve checked all new likes for now. Keep swiping in Discover!
          </Text>
        </View>
      )}

      {/* Mutual Connections */}
      <View style={[styles.sectionHeader, styles.connectionsHeader]}>
        <Text style={styles.sectionTitle}>Your connections</Text>
        {matches.length > 4 ? (
          <Pressable accessibilityRole="button" onPress={() => setShowAll((prev) => !prev)}>
            <Text style={styles.sectionAction}>{showAll ? 'Show less' : 'See all'}</Text>
          </Pressable>
        ) : null}
      </View>

      {visibleConnections.length > 0 ? (
        <View style={styles.connectionsList}>
          {visibleConnections.map((user) => {
            const shared = countSharedInterests(profile.interests, user.interests);
            const subtitle =
              shared > 0
                ? `${shared} shared ${shared === 1 ? 'interest' : 'interests'}`
                : `${user.department} · ${user.level}`;

            return (
              <Pressable
                key={user.id}
                accessibilityRole="button"
                accessibilityLabel={`Open ${user.name}'s profile`}
                onPress={() => openProfile(user.id)}
                style={({ pressed }) => [styles.connectionCard, pressed && styles.cardPressed]}
              >
                <Avatar
                  name={user.name}
                  uri={user.photos[0]}
                  size={54}
                  rounded={18}
                  showOnline={user.isOnline}
                />

                <View style={styles.connectionCopy}>
                  <View style={styles.nameRow}>
                    <Text numberOfLines={1} style={styles.connectionName}>
                      {user.name}
                    </Text>
                    {user.isVerified ? (
                      <Ionicons name="checkmark-circle" size={16} color={colors.primary} />
                    ) : null}
                  </View>
                  <Text numberOfLines={1} style={styles.connectionMeta}>
                    {subtitle}
                  </Text>
                </View>

                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Message ${user.name}`}
                  hitSlop={8}
                  onPress={() => openChat(user)}
                  style={styles.chatButton}
                >
                  <Ionicons name="chatbubble-outline" size={19} color={colors.primary} />
                </Pressable>
              </Pressable>
            );
          })}
        </View>
      ) : (
        <View style={styles.emptySmallCard}>
          <Text style={styles.emptySmallText}>
            No mutual connections yet. Like someone in Discover to match!
          </Text>
        </View>
      )}

      {/* Tip Banner */}
      <View style={styles.tipCard}>
        <View style={styles.tipIcon}>
          <Ionicons name="sparkles-outline" size={20} color="#D49B00" />
        </View>
        <View style={styles.tipCopy}>
          <Text style={styles.tipTitle}>Good conversations start small.</Text>
          <Text style={styles.tipSubtitle}>Ask about a shared interest.</Text>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
    marginBottom: 20,
  },
  headerCopy: {
    flex: 1,
    paddingRight: 12,
  },
  title: {
    fontFamily: fonts.heading,
    fontSize: 30,
    color: colors.textPrimary,
  },
  subtitle: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  connectionsHeader: {
    marginTop: 22,
  },
  sectionTitle: {
    fontFamily: fonts.heading,
    fontSize: 18,
    color: colors.textPrimary,
  },
  sectionAction: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 13,
    color: colors.primary,
  },
  newMatchesRow: {
    gap: 14,
    paddingBottom: 6,
  },
  newMatchItem: {
    alignItems: 'center',
    width: 84,
  },
  newMatchRing: {
    padding: 3,
    borderRadius: 27,
    borderWidth: 2,
    borderColor: colors.primary,
    position: 'relative',
    marginBottom: 10,
  },
  newPill: {
    position: 'absolute',
    bottom: -7,
    alignSelf: 'center',
    backgroundColor: '#FF6B78',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: radius.pill,
    borderWidth: 2,
    borderColor: colors.background,
  },
  newPillText: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 9,
    color: colors.textOnPrimary,
    letterSpacing: 0.6,
  },
  newMatchName: {
    fontFamily: fonts.bodyBold,
    fontSize: 13,
    color: colors.textPrimary,
  },
  connectionsList: {
    gap: 10,
  },
  connectionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
  },
  cardPressed: {
    backgroundColor: '#FAF7FD',
  },
  connectionCopy: {
    flex: 1,
    gap: 3,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  connectionName: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 15,
    color: colors.textPrimary,
    flexShrink: 1,
  },
  connectionMeta: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.textSecondary,
  },
  chatButton: {
    width: 42,
    height: 42,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptySmallCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
  },
  emptySmallText: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.yellow,
    borderRadius: radius.lg,
    padding: 14,
    marginTop: 20,
  },
  tipIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipCopy: {
    flex: 1,
  },
  tipTitle: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 13,
    color: colors.textPrimary,
  },
  tipSubtitle: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
});
