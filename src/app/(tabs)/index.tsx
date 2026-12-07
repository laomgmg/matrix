import { useState } from 'react';
import {
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MOCK_USERS } from '@/data/mockUsers';

export default function DiscoverScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likedUsers, setLikedUsers] = useState<string[]>([]);

  const user = MOCK_USERS[currentIndex];

  const handleLike = () => {
    if (!user) return;

    setLikedUsers((previous) => [...previous, user.id]);
    setCurrentIndex((previous) => previous + 1);
  };

  const handlePass = () => {
    setCurrentIndex((previous) => previous + 1);
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setLikedUsers([]);
  };

  if (!user) {
    return (
      <SafeAreaView edges={['top', 'left', 'right']} style={styles.container}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>💗</Text>
          <Text style={styles.emptyTitle}>
            You&apos;ve seen everyone!
          </Text>
          <Text style={styles.emptyText}>
            Come back later to discover more people.
          </Text>

          <Pressable
            style={styles.restartButton}
            onPress={handleRestart}
          >
            <Text style={styles.restartText}>
              Start Again
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>matrix.</Text>
            <Text style={styles.subtitle}>
              Discover your connection
            </Text>
          </View>

          <View style={styles.likeCounter}>
            <Text style={styles.heart}>♥</Text>
            <Text style={styles.counterText}>
              {likedUsers.length}
            </Text>
          </View>
        </View>

        {/* Section heading */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Discover
          </Text>
          <Text style={styles.profileCount}>
            {currentIndex + 1} / {MOCK_USERS.length}
          </Text>
        </View>

        {/* Profile Card */}
        <View style={styles.card}>
          <Image
            source={{ uri: user.avatarUrl }}
            style={styles.profileImage}
            resizeMode="cover"
          />

          <View style={styles.profileInfo}>
            <Text style={styles.name}>
              {user.name}, {user.age}
            </Text>

            <Text style={styles.bio}>
              {user.bio}
            </Text>

            <View style={styles.divider} />

            <Text style={styles.valuesTitle}>
              A little about their values
            </Text>

            <View style={styles.valuesContainer}>
              {Object.entries(user.values).map(
                ([key, value]) => (
                  <View
                    key={key}
                    style={styles.valueTag}
                  >
                    <Text style={styles.valueLabel}>
                      {key === 'kids'
                        ? '👶'
                        : key === 'money'
                        ? '💰'
                        : key === 'religion'
                        ? '🙏'
                        : '🌿'}{' '}
                      {value}
                    </Text>
                  </View>
                )
              )}
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actions}>
          <Pressable
            style={({ pressed }) => [
              styles.passButton,
              pressed && styles.pressed,
            ]}
            onPress={handlePass}
          >
            <Text style={styles.passIcon}>✕</Text>
            <Text style={styles.passText}>Pass</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.likeButton,
              pressed && styles.pressed,
            ]}
            onPress={handleLike}
          >
            <Text style={styles.likeIcon}>♥</Text>
            <Text style={styles.likeText}>Like</Text>
          </Pressable>
        </View>

        <Text style={styles.footer}>
          Good connections start with a hello.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#10121A',
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 35,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },

  logo: {
    fontSize: 30,
    fontWeight: '800',
    color: '#F4C3F7',
    letterSpacing: -1,
  },

  subtitle: {
    color: '#9295A5',
    fontSize: 12,
    marginTop: 3,
  },

  likeCounter: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#242432',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    gap: 7,
  },

  heart: {
    color: '#F45B83',
    fontSize: 19,
  },

  counterText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },

  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '700',
  },

  profileCount: {
    color: '#9295A5',
    fontSize: 13,
  },

  card: {
    backgroundColor: '#242432',
    borderRadius: 22,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#343444',
  },

  profileImage: {
    width: '100%',
    height: 350,
    backgroundColor: '#343444',
  },

  profileInfo: {
    padding: 20,
  },

  name: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 10,
  },

  bio: {
    color: '#B9BAC8',
    fontSize: 14,
    lineHeight: 22,
  },

  divider: {
    height: 1,
    backgroundColor: '#414151',
    marginVertical: 18,
  },

  valuesTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 13,
  },

  valuesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },

  valueTag: {
    backgroundColor: '#343445',
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 20,
  },

  valueLabel: {
    color: '#E4C9EB',
    fontSize: 11,
    fontWeight: '600',
  },

  actions: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
    marginTop: 25,
  },

  passButton: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#292A37',
    paddingVertical: 17,
    borderRadius: 16,
    gap: 9,
    borderWidth: 1,
    borderColor: '#444455',
  },

  likeButton: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E95083',
    paddingVertical: 17,
    borderRadius: 16,
    gap: 9,
  },

  passIcon: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '700',
  },

  passText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },

  likeIcon: {
    color: '#FFFFFF',
    fontSize: 19,
  },

  likeText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },

  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.97 }],
  },

  footer: {
    color: '#77798A',
    textAlign: 'center',
    fontSize: 12,
    marginTop: 25,
  },

  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },

  emptyIcon: {
    fontSize: 55,
    marginBottom: 20,
  },

  emptyTitle: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '800',
    marginBottom: 10,
  },

  emptyText: {
    color: '#9295A5',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
  },

  restartButton: {
    backgroundColor: '#E95083',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 14,
    marginTop: 25,
  },

  restartText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },
});