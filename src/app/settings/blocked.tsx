import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Avatar from '@/components/ui/Avatar';
import PageTitle from '@/components/ui/PageTitle';
import Screen from '@/components/ui/Screen';
import StepHeader from '@/components/ui/StepHeader';
import { useChat } from '@/context/ChatContext';
import { useConnections } from '@/context/ConnectionsContext';
import { colors, fonts, radius } from '@/theme';

/**
 * Settings sub-page: lists blocked students and lets the user unblock them.
 * Syncs with both ConnectionsContext and ChatContext.
 */
export default function BlockedAccountsScreen() {
  const { blockedUsers, unblockUser } = useConnections();
  const { unblockByParticipantId } = useChat();

  const handleUnblock = (userId: string) => {
    unblockUser(userId);
    unblockByParticipantId(userId);
  };

  return (
    <Screen>
      <StepHeader />

      <PageTitle
        eyebrow="PRIVACY & SAFETY"
        title="Blocked accounts"
        subtitle="Students you block cannot appear in Discover, Matches, or Messages."
      />

      {blockedUsers.length > 0 ? (
        <View style={styles.list}>
          {blockedUsers.map((user) => (
            <View key={user.id} style={styles.card}>
              <Avatar name={user.name} uri={user.photos[0]} size={48} rounded={16} />
              <View style={styles.copy}>
                <Text style={styles.name}>{user.name}</Text>
                <Text style={styles.meta}>
                  {user.department} · {user.level}
                </Text>
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Unblock ${user.name}`}
                onPress={() => handleUnblock(user.id)}
                style={styles.unblockButton}
              >
                <Text style={styles.unblockText}>Unblock</Text>
              </Pressable>
            </View>
          ))}
        </View>
      ) : (
        <View style={styles.emptyCard}>
          <View style={styles.emptyIcon}>
            <Ionicons name="shield-checkmark-outline" size={28} color={colors.primary} />
          </View>
          <Text style={styles.emptyTitle}>No blocked accounts</Text>
          <Text style={styles.emptyBody}>
            When you block someone from their profile or a chat, they will show up here.
          </Text>
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: 10,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
  },
  copy: {
    flex: 1,
  },
  name: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 15,
    color: colors.textPrimary,
  },
  meta: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  unblockButton: {
    backgroundColor: colors.primarySoft,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.pill,
  },
  unblockText: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 12,
    color: colors.primary,
  },
  emptyCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 28,
    alignItems: 'center',
  },
  emptyIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  emptyTitle: {
    fontFamily: fonts.heading,
    fontSize: 20,
    color: colors.textPrimary,
    marginBottom: 4,
  },
  emptyBody: {
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 19,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
