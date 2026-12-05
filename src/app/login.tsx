
import { Link } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    if (!email.trim() || !password) {
      Alert.alert('Missing information', 'Please enter your email and password.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      Alert.alert('Invalid email', 'Please enter a valid email address.');
      return;
    }

    Alert.alert(
      'Login form validated!',
      'Your details look good. Login will be connected to the backend later.'
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.logo}>matrix</Text>

      <View style={styles.illustration}>
        <Text style={styles.illustrationHeart}>♡</Text>
      </View>

      <Text style={styles.heading}>Welcome back!</Text>

      <Text style={styles.description}>
       We&apos;re happy to have you back. Log in to continue building
        meaningful connections.
      </Text>

      {/* Email input */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Email Address</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          placeholderTextColor="#B99BA7"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>

      {/* Password input */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Password</Text>

        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Enter your password"
            placeholderTextColor="#B99BA7"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            autoCapitalize="none"
          />

          <Pressable onPress={() => setShowPassword(!showPassword)}>
            <Text style={styles.showPassword}>
              {showPassword ? 'Hide' : 'Show'}
            </Text>
          </Pressable>
        </View>
      </View>

      {/* Forgot password */}
      <Pressable
        onPress={() =>
          Alert.alert(
            'Forgot Password',
            'Password recovery will be available when the backend is connected.'
          )
        }
        style={styles.forgotContainer}
      >
        <Text style={styles.forgotText}>Forgot Password?</Text>
      </Pressable>

      {/* Login button */}
      <Pressable style={styles.loginButton} onPress={handleLogin}>
        <Text style={styles.loginButtonText}>Log In</Text>
      </Pressable>

      {/* Create account link */}
      <View style={styles.signupContainer}>
        <Text style={styles.signupText}>Don&apos;t have an account? </Text>

        <Link href="/create-account" style={styles.signupLink}>
          Create Account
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
    paddingHorizontal: 25,
    paddingTop: 55,
    paddingBottom: 35,
  },

  logo: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: 2,
    color: '#713D52',
    textAlign: 'center',
    marginBottom: 25,
  },

  illustration: {
    width: 110,
    height: 110,
    borderRadius: 60,
    backgroundColor: '#FCE7F3',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
  },

  illustrationHeart: {
    fontSize: 75,
    color: '#C66A88',
    lineHeight: 85,
  },

  heading: {
    fontSize: 29,
    fontWeight: '700',
    color: '#4A2938',
    marginBottom: 10,
  },

  description: {
    fontSize: 14,
    lineHeight: 22,
    color: '#92717E',
    marginBottom: 30,
  },

  inputGroup: {
    marginBottom: 20,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#713D52',
    marginBottom: 9,
  },

  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E9C3D0',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 15,
    fontSize: 14,
    color: '#4A2938',
  },

  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E9C3D0',
    borderRadius: 14,
    paddingHorizontal: 16,
  },

  passwordInput: {
    flex: 1,
    paddingVertical: 15,
    fontSize: 14,
    color: '#4A2938',
  },

  showPassword: {
    color: '#A64D70',
    fontSize: 13,
    fontWeight: '700',
    paddingLeft: 10,
  },

  forgotContainer: {
    alignSelf: 'flex-end',
    marginTop: -5,
    marginBottom: 25,
  },

  forgotText: {
    color: '#A64D70',
    fontSize: 13,
    fontWeight: '600',
  },

  loginButton: {
    backgroundColor: '#C66A88',
    paddingVertical: 17,
    borderRadius: 30,
    alignItems: 'center',
  },

  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },

  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginTop: 25,
  },

  signupText: {
    color: '#92717E',
    fontSize: 13,
  },

  signupLink: {
    color: '#A64D70',
    fontSize: 13,
    fontWeight: '700',
  },

  footer: {
    textAlign: 'center',
    color: '#A78A96',
    fontSize: 11,
    marginTop: 35,
  },
});
