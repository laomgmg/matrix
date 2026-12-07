import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router, useLocalSearchParams, type Href } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '@/components/ui/Button';
import IconButton from '@/components/ui/IconButton';
import { useChat } from '@/context/ChatContext';
import { useConnections } from '@/context/ConnectionsContext';
import { useProfile } from '@/context/ProfileContext';
import { MOCK_USERS } from '@/data/mockUsers';
import { chipPalette, colors, fonts, radius } from '@/theme';
import { INTENTION_LABELS } from '@/types/user';

/**
 * Full profile view opened when tapping someone in Discover or Matches (matches image10.png).
 * Shows photo carousel, shared interests highlighted with "You too", intention card,
 * block/report option, and quick Pass / Like / Message actions.
 */
export default function UserProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { profile } = useProfile();
  const { startConversation, blockConversation, conversations } = useChat();
  const { isMatched, isBlocked, likeUser, passUser, blockUser } = useConnections();

  const [heroWidth, setHeroWidth] = useState(0);
  const [photoIndex, setPhotoIndex] = useState(0);

  const user = MOCK_USERS.find((item) => item.id === id);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/' as Href);
    }
  };

  if (!user || isBlocked(user.id)) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.missing}>
          <Text style={styles.missingTitle}>Profile unavailable</Text>
          <Text style={styles.missingBody}>This student profile could not be loaded.</Text>
          <Button label="Go back" onPress={handleBack} />
        </View>
      </SafeAreaView>
    );
  }

  const matched = isMatched(user.id);
  const sharedSet = new Set(profile.interests.map((item) => item.toLowerCase()));
  const sharedCount = user.interests.filter((item) => sharedSet.has(item.toLowerCase())).length;

  const handleBlockOrReport = () => {
    Alert.alert(
      `Block ${user.name}?`,
      'They will be hidden from Discover, Matches, and Messages. You can unblock them anytime in Settings.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Block user',
          style: 'destructive',
          onPress: () => {
            blockUser(user.id);
            const chat = conversations.find((c) => c.participantId === user.id);
            if (chat) blockConversation(chat.id);
            handleBack();
          },
        },
      ]
    );
  };

  const handleLike = () => {
    const result = likeUser(user.id);
    if (result.matched) {
      const conversationId = startConversation(user);
      Alert.alert(
        "It's a match!",
        `You and ${user.name} liked each other.`,
        [
          { text: 'Keep browsing', onPress: handleBack },
          {
            text: 'Message',
            onPress: () =>
              router.replace({
                pathname: '/chat/[id]',
                params: { id: conversationId },
              } as unknown as Href),
          },
        ]
      );
    } else {
      handleBack();
    }
  };

  const handlePass = () => {
    passUser(user.id);
    handleBack();
  };

  const handleMessage = () => {
    const conversationId = startConversation(user);
    router.push({
      pathname: '/chat/[id]',
      params: { id: conversationId },
    } as unknown as Href);
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right', 'bottom']} style={styles.safeArea}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Photo Carousel */}
        <View
          onLayout={(event) => setHeroWidth(event.nativeEvent.layout.width)}
          style={styles.hero}
        >
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(event) => {
              if (heroWidth > 0) {
                setPhotoIndex(Math.round(event.nativeEvent.contentOffset.x / heroWidth));
              }
            }}
          >
            {user.photos.map((uri, index) => (
              <View key={`${uri}-${index}`} style={{ width: heroWidth || 380, height: '100%' }}>
                <Image
                  source={{ uri }}
                  contentFit="cover"
                  transition={150}
                  style={styles.heroImage}
                />
              </View>
            ))}
          </ScrollView>

          <View style={styles.heroTopBar}>
            <IconButton
              icon="arrow-back"
              accessibilityLabel="Go back"
              onPress={handleBack}
            />
            <IconButton
              icon="ellipsis-horizontal"
              accessibilityLabel="Profile options"
              onPress={handleBlockOrReport}
            />
          </View>

          {user.photos.length > 1 ? (
            <View style={styles.photoCounter}>
              <Text style={styles.photoCounterText}>
                {photoIndex + 1}/{user.photos.length}
              </Text>
            </View>
          ) : null}
        </View>

        <View style={styles.body}>
          <View style={styles.headerRow}>
            <View style={styles.nameRow}>
              <Text style={styles.name}>
                {user.name}, {user.age}
              </Text>
              {user.isVerified ? (
                <View style={styles.verifiedBadge}>
                  <Ionicons name="checkmark" size={13} color={colors.textOnPrimary} />
                </View>
              ) : null}
            </View>

            {user.isOnline ? (
              <View style={styles.onlinePill}>
                <Text style={styles.onlinePillText}>Active now</Text>
              </View>
            ) : null}
          </View>

          <Text style={styles.meta}>
            {user.department} · {user.level}
          </Text>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About me</Text>
            <Text style={styles.bio}>{user.bio}</Text>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Interests</Text>
              {sharedCount > 0 ? (
                <Text style={styles.commonLabel}>{sharedCount} in common</Text>
              ) : null}
            </View>
            <View style={styles.chipWrap}>
              {user.interests.map((interest, index) => {
                const isShared = sharedSet.has(interest.toLowerCase());
                const palette = chipPalette[index % chipPalette.length];
                return (
                  <View
                    key={interest}
                    style={[styles.interestChip, { backgroundColor: palette.background }]}
                  >
                    <Text style={[styles.interestText, { color: palette.text }]}>
                      {interest}
                      {isShared ? ' · You too' : ''}
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>

          <View style={styles.lookingForCard}>
            <View style={styles.lookingForIcon}>
              <Ionicons name="heart-outline" size={20} color={colors.pinkText} />
            </View>
            <View style={styles.lookingForCopy}>
              <Text style={styles.lookingForEyebrow}>LOOKING FOR</Text>
              <Text style={styles.lookingForValue}>{INTENTION_LABELS[user.intention]}</Text>
            </View>
          </View>

          <Pressable
            accessibilityRole="button"
            onPress={handleBlockOrReport}
            style={styles.reportButton}
          >
            <Ionicons name="shield-outline" size={16} color={colors.textMuted} />
            <Text style={styles.reportText}>Block or report this profile</Text>
          </Pressable>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        {matched ? (
          <Button
            label={`Message ${user.name}`}
            icon="chatbubble-outline"
            onPress={handleMessage}
          />
        ) : (
          <View style={styles.actionPair}>
            <Button
              label="Pass"
              variant="secondary"
              icon="close"
              onPress={handlePass}
              style={styles.flexButton}
            />
            <Button
              label="Like"
              icon="heart"
              onPress={handleLike}
              style={styles.flexButton}
            />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  hero: {
    height: 410,
    backgroundColor: colors.surfaceMuted,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroTopBar: {
    position: 'absolute',
    top: 14,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  photoCounter: {
    position: 'absolute',
    right: 14,
    bottom: 14,
    backgroundColor: 'rgba(37, 33, 59, 0.72)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radius.pill,
  },
  photoCounterText: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 11,
    color: colors.textOnPrimary,
  },
  body: {
    paddingHorizontal: 20,
    paddingTop: 18,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  name: {
    fontFamily: fonts.heading,
    fontSize: 28,
    color: colors.textPrimary,
  },
  verifiedBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  onlinePill: {
    backgroundColor: colors.mint,
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: radius.pill,
  },
  onlinePillText: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 11,
    color: colors.mintText,
  },
  meta: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 2,
  },
  section: {
    marginTop: 22,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  sectionTitle: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 16,
    color: colors.textPrimary,
    marginBottom: 6,
  },
  commonLabel: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 12,
    color: colors.primary,
  },
  bio: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 21,
    color: colors.textSecondary,
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  interestChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.pill,
  },
  interestText: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 12,
  },
  lookingForCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.pink,
    borderRadius: radius.lg,
    padding: 16,
    marginTop: 22,
  },
  lookingForIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lookingForCopy: {
    flex: 1,
  },
  lookingForEyebrow: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 10,
    letterSpacing: 1.1,
    color: colors.textMuted,
  },
  lookingForValue: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 14,
    color: colors.textPrimary,
    marginTop: 2,
  },
  reportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 18,
    marginTop: 10,
  },
  reportText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 13,
    color: colors.textMuted,
  },
  bottomBar: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 14,
    backgroundColor: colors.background,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.divider,
  },
  actionPair: {
    flexDirection: 'row',
    gap: 12,
  },
  flexButton: {
    flex: 1,
  },
  missing: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 10,
  },
  missingTitle: {
    fontFamily: fonts.heading,
    fontSize: 22,
    color: colors.textPrimary,
  },
  missingBody: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 10,
  },
});
