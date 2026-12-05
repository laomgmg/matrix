
import { Link } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function WelcomeScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Small introduction */}
      <View style={styles.tag}>
        <View style={styles.dot} />
        <Text style={styles.tagText}>
          MEANINGFUL CONNECTIONS
        </Text>
      </View>

      {/* Decorative artwork */}
      <View style={styles.artwork}>
        <View style={styles.outerCircle} />
        <View style={styles.innerCircle} />

        <Text style={styles.heart}>♡</Text>

        <View style={styles.smallHeart}>
          <Text style={styles.smallHeartText}>♥</Text>
        </View>
      </View>

      {/* App name and description */}
      <Text style={styles.logo}>matrix</Text>

      <Text style={styles.heading}>
        Where meaningful connections begin.
      </Text>

      <Text style={styles.description}>
        Meet people, discover shared interests and
        build relationships that truly matter.
      </Text>

      {/* Navigation buttons */}
      <View style={styles.buttons}>
        <Link href="/create-account" asChild>
          <Pressable style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>
              Create Account
            </Text>
          </Pressable>
        </Link>

        <Link href="/login" asChild>
          <Pressable style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>
              I already have an account
            </Text>
          </Pressable>
        </Link>
      </View>

      <Text style={styles.footer}>
        Good connections. Genuine intentions.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F5',
  },

  content: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingVertical: 40,
  },

  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FCE7F3',
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 30,
    marginBottom: 35,
  },

  dot: {
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: '#C66A88',
    marginRight: 8,
  },

  tagText: {
    fontSize: 10,
    letterSpacing: 2,
    color: '#713D52',
    fontWeight: '600',
  },

  artwork: {
    width: 220,
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
  },

  outerCircle: {
    position: 'absolute',
    width: 210,
    height: 210,
    borderRadius: 110,
    backgroundColor: '#FCE7F3',
  },

  innerCircle: {
    position: 'absolute',
    width: 155,
    height: 155,
    borderRadius: 80,
    backgroundColor: '#F4C6D5',
  },

  heart: {
    fontSize: 115,
    color: '#A64D70',
    lineHeight: 135,
  },

  smallHeart: {
    position: 'absolute',
    right: 18,
    top: 22,
    width: 42,
    height: 42,
    borderRadius: 25,
    backgroundColor: '#FFF8F5',
    justifyContent: 'center',
    alignItems: 'center',
  },

  smallHeartText: {
    fontSize: 22,
    color: '#C66A88',
  },

  logo: {
    fontSize: 38,
    fontWeight: '800',
    letterSpacing: 2,
    color: '#713D52',
    marginBottom: 15,
  },

  heading: {
    fontSize: 29,
    fontWeight: '700',
    color: '#4A2938',
    textAlign: 'center',
    lineHeight: 38,
    marginBottom: 14,
  },

  description: {
    fontSize: 15,
    lineHeight: 24,
    color: '#92717E',
    textAlign: 'center',
    maxWidth: 310,
    marginBottom: 35,
  },

  buttons: {
    width: '100%',
    gap: 14,
  },

  primaryButton: {
    backgroundColor: '#C66A88',
    paddingVertical: 17,
    borderRadius: 30,
    alignItems: 'center',
  },

  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },

  secondaryButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E9C3D0',
    paddingVertical: 17,
    borderRadius: 30,
    alignItems: 'center',
  },

  secondaryButtonText: {
    color: '#713D52',
    fontSize: 15,
    fontWeight: '600',
  },

  footer: {
    fontSize: 12,
    color: '#A78A96',
    marginTop: 35,
  },
});
