import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router, type Href } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import {
  Animated,
  Dimensions,
  Modal,
  PanResponder,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DiscoveryFiltersModal from '@/components/discover/DiscoveryFiltersModal';
import Avatar from '@/components/ui/Avatar';
import BrandMark from '@/components/ui/BrandMark';
import Button from '@/components/ui/Button';
import IconButton from '@/components/ui/IconButton';
import { useChat } from '@/context/ChatContext';
import { countSharedInterests, useConnections } from '@/context/ConnectionsContext';
import { useProfile } from '@/context/ProfileContext';
import { colors, fonts, radius } from '@/theme';
import type { UserProfile } from '@/types/user';

const SCREEN_WIDTH = Dimensions.get('window').width;
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.25;

/**
 * Discover screen (matches image1.png).
 * Supports horizontal swipe gestures and Pass / Star / Like buttons,
 * tapping the card to inspect the full profile, and fine-tuned discovery filters.
 */
export default function DiscoverScreen() {
  const { profile } = useProfile();
  const { startConversation } = useChat();
  const {
    discoverQueue,
    filters,
    activeFilterCount,
    setFilters,
    resetFilters,
    likeUser,
    superLikeUser,
    passUser,
    resetPasses,
  } = useConnections();

  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [matchedUser, setMatchedUser] = useState<UserProfile | null>(null);
  const [pan] = useState(() => new Animated.ValueXY());

  const activeUser = discoverQueue[0];
  const nextUser = discoverQueue[1];

  const completeDecision = useCallback(
    (direction: 'left' | 'right' | 'super') => {
      if (!activeUser) return;

      const exitX = direction === 'left' ? -SCREEN_WIDTH * 1.2 : SCREEN_WIDTH * 1.2;
      Animated.timing(pan, {
        toValue: { x: exitX, y: 0 },
        duration: 210,
        useNativeDriver: true,
      }).start(() => {
        pan.setValue({ x: 0, y: 0 });
        if (direction === 'left') {
          passUser(activeUser.id);
        } else if (direction === 'super') {
          const result = superLikeUser(activeUser.id);
          if (result.matched && result.user) setMatchedUser(result.user);
        } else {
          const result = likeUser(activeUser.id);
          if (result.matched && result.user) setMatchedUser(result.user);
        }
      });
    },
    [activeUser, pan, passUser, likeUser, superLikeUser]
  );

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, gesture) =>
          Math.abs(gesture.dx) > 10 && Math.abs(gesture.dx) > Math.abs(gesture.dy),
        onPanResponderMove: (_, gesture) => {
          pan.setValue({ x: gesture.dx, y: gesture.dy * 0.2 });
        },
        onPanResponderRelease: (_, gesture) => {
          if (gesture.dx > SWIPE_THRESHOLD) {
            completeDecision('right');
          } else if (gesture.dx < -SWIPE_THRESHOLD) {
            completeDecision('left');
          } else {
            Animated.spring(pan, {
              toValue: { x: 0, y: 0 },
              useNativeDriver: true,
            }).start();
          }
        },
      }),
    [pan, completeDecision]
  );

  const rotate = pan.x.interpolate({
    inputRange: [-SCREEN_WIDTH * 0.6, 0, SCREEN_WIDTH * 0.6],
    outputRange: ['-8deg', '0deg', '8deg'],
    extrapolate: 'clamp',
  });

  const likeStampOpacity = pan.x.interpolate({
    inputRange: [25, 110],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const passStampOpacity = pan.x.interpolate({
    inputRange: [-110, -25],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const handleOpenProfile = (userId: string) => {
    router.push({
      pathname: '/profile/[id]',
      params: { id: userId },
    } as unknown as Href);
  };

  const handleSayHello = () => {
    if (!matchedUser) return;
    const conversationId = startConversation(matchedUser);
    setMatchedUser(null);
    router.push({
      pathname: '/chat/[id]',
      params: { id: conversationId },
    } as unknown as Href);
  };

  const sharedCount = activeUser
    ? countSharedInterests(profile.interests, activeUser.interests)
    : 0;

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.safeArea}>
      <View style={styles.container}>
        {/* Top Brand + Filter */}
        <View style={styles.topBar}>
          <View style={styles.brandRow}>
            <BrandMark size={36} />
            <Text style={styles.brandTitle}>Team Matrix</Text>
          </View>
          <IconButton
            icon="options-outline"
            accessibilityLabel="Open discovery filters"
            showDot={activeFilterCount > 0}
            variant="soft"
            onPress={() => setIsFiltersOpen(true)}
          />
        </View>

        {/* Heading + On Campus Pill */}
        <View style={styles.headingRow}>
          <View style={styles.headingCopy}>
            <Text style={styles.eyebrow}>DISCOVER</Text>
            <Text style={styles.heading}>Find your kind of people.</Text>
          </View>
          <View style={styles.campusBadge}>
            <View style={styles.campusDot} />
            <Text style={styles.campusText}>On campus</Text>
          </View>
        </View>

        {/* Card Stack */}
        {activeUser ? (
          <View style={styles.deckArea}>
            {/* Decorative stacked cards peeking underneath */}
            <View style={styles.deckUnderMint} />
            {nextUser ? <View style={styles.deckUnderYellow} /> : null}

            <Animated.View
              {...panResponder.panHandlers}
              style={[
                styles.card,
                {
                  transform: [
                    { translateX: pan.x },
                    { translateY: pan.y },
                    { rotate },
                  ],
                },
              ]}
            >
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`View ${activeUser.name}'s full profile`}
                onPress={() => handleOpenProfile(activeUser.id)}
                style={styles.cardPressable}
              >
                <Image
                  source={{ uri: activeUser.photos[0] }}
                  contentFit="cover"
                  transition={200}
                  style={StyleSheet.absoluteFill}
                />

                {/* Swipe stamps */}
                <Animated.View style={[styles.stamp, styles.likeStamp, { opacity: likeStampOpacity }]}>
                  <Text style={styles.likeStampText}>LIKE</Text>
                </Animated.View>
                <Animated.View style={[styles.stamp, styles.passStamp, { opacity: passStampOpacity }]}>
                  <Text style={styles.passStampText}>PASS</Text>
                </Animated.View>

                {/* Bottom readability overlay */}
                <View style={styles.cardOverlay}>
                  <View style={styles.metaPills}>
                    <View style={styles.metaPill}>
                      <Text style={styles.metaPillText}>{activeUser.level}</Text>
                    </View>
                    <View style={styles.metaPill}>
                      <Text style={styles.metaPillText}>{activeUser.department}</Text>
                    </View>
                  </View>

                  <View style={styles.nameRow}>
                    <Text style={styles.name}>
                      {activeUser.name}, {activeUser.age}
                    </Text>
                    {activeUser.isVerified ? (
                      <View style={styles.verifiedBadge}>
                        <Ionicons name="checkmark" size={12} color={colors.textOnPrimary} />
                      </View>
                    ) : null}
                  </View>

                  <Text numberOfLines={2} style={styles.bio}>
                    {activeUser.bio}
                  </Text>

                  <View style={styles.interestsRow}>
                    {sharedCount > 0 ? (
                      <View style={styles.sharedRow}>
                        <Ionicons name="sparkles" size={13} color="#FFD166" />
                        <Text style={styles.sharedText}>
                          {sharedCount} shared {sharedCount === 1 ? 'interest' : 'interests'}
                        </Text>
                      </View>
                    ) : null}
                    <View style={styles.tagWrap}>
                      {activeUser.interests.slice(0, 3).map((tag) => (
                        <View key={tag} style={styles.interestPill}>
                          <Text style={styles.interestPillText}>{tag}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                </View>
              </Pressable>
            </Animated.View>

            {/* Action Buttons */}
            <View style={styles.actions}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Pass"
                onPress={() => completeDecision('left')}
                style={({ pressed }) => [styles.passButton, pressed && styles.pressed]}
              >
                <Ionicons name="close" size={26} color={colors.danger} />
              </Pressable>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Super like"
                onPress={() => completeDecision('super')}
                style={({ pressed }) => [styles.starButton, pressed && styles.pressed]}
              >
                <Ionicons name="star-outline" size={24} color={colors.mintText} />
              </Pressable>

              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Like"
                onPress={() => completeDecision('right')}
                style={({ pressed }) => [styles.likeButton, pressed && styles.pressed]}
              >
                <Ionicons name="heart-outline" size={28} color={colors.textOnPrimary} />
              </Pressable>
            </View>

            <Text style={styles.hint}>
              <Text style={styles.hintBold}>Swipe</Text> or tap to view profile
            </Text>
          </View>
        ) : (
          <View style={styles.emptyCard}>
            <View style={styles.emptyIcon}>
              <Ionicons name="compass-outline" size={32} color={colors.primary} />
            </View>
            <Text style={styles.emptyTitle}>You&apos;ve seen everyone!</Text>
            <Text style={styles.emptyBody}>
              {activeFilterCount > 0
                ? 'Try loosening your discovery filters to meet more students.'
                : 'Reset your passes to browse campus profiles again.'}
            </Text>
            <View style={styles.emptyActions}>
              {activeFilterCount > 0 ? (
                <Button label="Clear filters" variant="secondary" onPress={resetFilters} />
              ) : null}
              <Button label="Browse again" onPress={resetPasses} />
            </View>
          </View>
        )}
      </View>

      {isFiltersOpen ? (
        <DiscoveryFiltersModal
          visible
          filters={filters}
          onClose={() => setIsFiltersOpen(false)}
          onApply={setFilters}
        />
      ) : null}

      {/* Mutual Match Celebration Modal */}
      <Modal
        visible={Boolean(matchedUser)}
        transparent
        animationType="fade"
        onRequestClose={() => setMatchedUser(null)}
      >
        <View style={styles.matchBackdrop}>
          <View style={styles.matchCard}>
            <View style={styles.matchAvatars}>
              <Avatar name={profile.name} uri={profile.photoUris[0]} size={64} rounded={32} />
              <View style={styles.matchHeart}>
                <Ionicons name="heart" size={18} color={colors.textOnPrimary} />
              </View>
              {matchedUser ? (
                <Avatar
                  name={matchedUser.name}
                  uri={matchedUser.photos[0]}
                  size={64}
                  rounded={32}
                />
              ) : null}
            </View>
            <Text style={styles.matchEyebrow}>IT&apos;S A MATCH</Text>
            <Text style={styles.matchTitle}>
              You and {matchedUser?.name} liked each other!
            </Text>
            <Text style={styles.matchSubtitle}>
              Good conversations start small. Say hi while they&apos;re on campus.
            </Text>
            <View style={styles.matchButtons}>
              <Button label="Say hello" icon="chatbubble-outline" onPress={handleSayHello} />
              <Button
                label="Keep browsing"
                variant="secondary"
                onPress={() => setMatchedUser(null)}
              />
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 6,
    paddingBottom: 10,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  brandTitle: {
    fontFamily: fonts.heading,
    fontSize: 20,
    color: colors.textPrimary,
  },
  headingRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 12,
  },
  headingCopy: {
    flex: 1,
  },
  eyebrow: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 10,
    letterSpacing: 1.5,
    color: colors.primary,
    marginBottom: 2,
  },
  heading: {
    fontFamily: fonts.heading,
    fontSize: 24,
    lineHeight: 28,
    color: colors.textPrimary,
  },
  campusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.mint,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },
  campusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.mintText,
  },
  campusText: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 11,
    color: colors.mintText,
  },
  deckArea: {
    flex: 1,
    position: 'relative',
  },
  deckUnderMint: {
    position: 'absolute',
    left: 16,
    right: 16,
    top: 16,
    bottom: 66,
    borderRadius: 28,
    backgroundColor: '#7BE0C8',
    transform: [{ rotate: '-2.2deg' }],
  },
  deckUnderYellow: {
    position: 'absolute',
    left: 12,
    right: 12,
    top: 12,
    bottom: 66,
    borderRadius: 28,
    backgroundColor: '#FFD166',
    transform: [{ rotate: '1.8deg' }],
  },
  card: {
    flex: 1,
    borderRadius: 28,
    overflow: 'hidden',
    backgroundColor: colors.dark,
    shadowColor: colors.textPrimary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.16,
    shadowRadius: 18,
    elevation: 6,
  },
  cardPressable: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  stamp: {
    position: 'absolute',
    top: 26,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderWidth: 3,
    borderRadius: radius.md,
  },
  likeStamp: {
    left: 22,
    borderColor: colors.success,
    transform: [{ rotate: '-14deg' }],
  },
  likeStampText: {
    fontFamily: fonts.heading,
    fontSize: 22,
    color: colors.success,
  },
  passStamp: {
    right: 22,
    borderColor: colors.danger,
    transform: [{ rotate: '14deg' }],
  },
  passStampText: {
    fontFamily: fonts.heading,
    fontSize: 22,
    color: colors.danger,
  },
  cardOverlay: {
    paddingHorizontal: 18,
    paddingTop: 42,
    paddingBottom: 24,
    backgroundColor: 'rgba(20, 17, 36, 0.72)',
  },
  metaPills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 8,
  },
  metaPill: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: radius.pill,
  },
  metaPillText: {
    fontFamily: fonts.bodyBold,
    fontSize: 11,
    color: colors.textOnPrimary,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  name: {
    fontFamily: fonts.heading,
    fontSize: 28,
    color: colors.textOnPrimary,
  },
  verifiedBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bio: {
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 19,
    color: 'rgba(255, 255, 255, 0.88)',
    marginBottom: 10,
  },
  interestsRow: {
    gap: 6,
  },
  sharedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  sharedText: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 12,
    color: '#FFD166',
  },
  tagWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  interestPill: {
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radius.pill,
  },
  interestPillText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 11,
    color: colors.textOnPrimary,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    marginTop: -22,
    marginBottom: 6,
  },
  passButton: {
    width: 58,
    height: 54,
    borderRadius: 18,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.textPrimary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  starButton: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: colors.mint,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.textPrimary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  likeButton: {
    width: 66,
    height: 58,
    borderRadius: 20,
    backgroundColor: colors.primary,
    borderBottomWidth: 4,
    borderBottomColor: colors.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 5,
  },
  pressed: {
    transform: [{ scale: 0.94 }],
  },
  hint: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.textMuted,
    textAlign: 'center',
  },
  hintBold: {
    fontFamily: fonts.bodyExtraBold,
    color: colors.textSecondary,
  },
  emptyCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 28,
    padding: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  emptyTitle: {
    fontFamily: fonts.heading,
    fontSize: 24,
    color: colors.textPrimary,
    marginBottom: 6,
  },
  emptyBody: {
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 22,
  },
  emptyActions: {
    width: '100%',
    gap: 10,
  },
  matchBackdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
    padding: 22,
  },
  matchCard: {
    backgroundColor: colors.background,
    borderRadius: 28,
    padding: 24,
    alignItems: 'center',
  },
  matchAvatars: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  matchHeart: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.danger,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: -10,
    zIndex: 2,
    borderWidth: 3,
    borderColor: colors.background,
  },
  matchEyebrow: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 11,
    letterSpacing: 1.5,
    color: colors.primary,
    marginBottom: 4,
  },
  matchTitle: {
    fontFamily: fonts.heading,
    fontSize: 24,
    lineHeight: 30,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: 6,
  },
  matchSubtitle: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 20,
  },
  matchButtons: {
    width: '100%',
    gap: 10,
  },
});
