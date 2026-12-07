import { Link } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSession } from '@/context/SessionContext';
import { colors } from '@/theme/tokens';

export default function WelcomeScreen() {
  const { signIn } = useSession();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.tag}>
          <View style={styles.dot} />
          <Text style={styles.tagText}>MEANINGFUL CONNECTIONS</Text>
        </View>

        <View style={styles.artwork}>
          <View style={styles.outerCircle} />
          <View style={styles.innerCircle} />
          <Text style={styles.heart}>♡</Text>
          <View style={styles.smallHeart}>
            <Text style={styles.smallHeartText}>♥</Text>
          </View>
        </View>

        <Text style={styles.logo}>matrix</Text>

        <Text style={styles.heading}>Where meaningful connections begin.</Text>

        <Text style={styles.description}>
          Meet people, discover shared interests and build relationships that
          truly matter.
        </Text>

        <View style={styles.buttons}>
          <Link href="/(auth)/create-account" asChild>
            <Pressable style={styles.primaryButton}>
              <Text style={styles.primaryButtonText}>Create Account</Text>
            </Pressable>
          </Link>

          <Link href="/(auth)/login" asChild>
            <Pressable style={styles.secondaryButton}>
              <Text style={styles.secondaryButtonText}>
                I already have an account
              </Text>
            </Pressable>
          </Link>

          <Pressable
            onPress={() => signIn('nkechi@matrix.edu', 'Nkechi Okafor')}
            style={styles.demoButton}
          >
            <Text style={styles.demoButtonText}>Continue as Demo Student</Text>
          </Pressable>
        </View>

        <Text style={styles.footer}>
          Good connections. Genuine intentions.
        </Text>
      </ScrollView>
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
    backgroundColor: colors.background,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingVertical: 32,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primarySoft,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 30,
    marginBottom: 32,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: colors.primary,
    marginRight: 8,
  },
  tagText: {
    fontSize: 12,
    letterSpacing: 1.5,
    color: colors.primary,
    fontWeight: '700',
  },
  artwork: {
    width: 210,
    height: 210,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  outerCircle: {
    position: 'absolute',
    width: 204,
    height: 204,
    borderRadius: 102,
    backgroundColor: colors.primarySoft,
  },
  innerCircle: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#DFD2FF',
  },
  heart: {
    fontSize: 110,
    color: colors.primary,
    lineHeight: 130,
  },
  smallHeart: {
    position: 'absolute',
    right: 16,
    top: 20,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  smallHeartText: {
    fontSize: 22,
    color: colors.primary,
  },
  logo: {
    fontSize: 38,
    fontWeight: '800',
    letterSpacing: 1.5,
    color: colors.textPrimary,
    marginBottom: 12,
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.textPrimary,
    textAlign: 'center',
    lineHeight: 36,
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    lineHeight: 23,
    color: colors.textSecondary,
    textAlign: 'center',
    maxWidth: 310,
    marginBottom: 30,
  },
  buttons: {
    width: '100%',
    gap: 12,
  },
  primaryButton: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: colors.surface,
    fontSize: 15,
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: colors.textPrimary,
    fontSize: 15,
    fontWeight: '600',
  },
  demoButton: {
    paddingVertical: 10,
    alignItems: 'center',
  },
  demoButtonText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  footer: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 28,
  },
});
