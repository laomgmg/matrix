import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Avatar from '@/components/ui/Avatar';
import Button from '@/components/ui/Button';
import OptionPicker from '@/components/ui/OptionPicker';
import PageTitle from '@/components/ui/PageTitle';
import Screen from '@/components/ui/Screen';
import StepHeader from '@/components/ui/StepHeader';
import TextField from '@/components/ui/TextField';
import { useProfile } from '@/context/ProfileContext';
import { GENDERS } from '@/data/options';
import { pickProfilePhoto } from '@/lib/imagePicker';
import { MAX_AGE, MIN_AGE, validateFullName } from '@/lib/validation';
import { colors, radius } from '@/theme';
import type { Gender } from '@/types/user';

const AGES = Array.from({ length: MAX_AGE - MIN_AGE + 1 }, (_, index) => MIN_AGE + index);

/**
 * Onboarding Step 1: Profile basics (matches image5.png).
 * Collects profile photo, display name, age, and gender.
 */
export default function ProfileBasicsScreen() {
  const { profile, updateProfile, completeOnboarding } = useProfile();
  const [name, setName] = useState(profile.name);
  const [age, setAge] = useState<number>(profile.age || 20);
  const [gender, setGender] = useState<Gender>(profile.gender);
  const [photoUri, setPhotoUri] = useState<string | undefined>(profile.photoUris[0]);
  const [nameError, setNameError] = useState<string | undefined>();

  const handlePickPhoto = async () => {
    const uri = await pickProfilePhoto();
    if (uri) {
      setPhotoUri(uri);
    }
  };

  const handleContinue = () => {
    const error = validateFullName(name);
    setNameError(error);
    if (error) return;

    const nextPhotos = photoUri
      ? [photoUri, ...profile.photoUris.filter((uri) => uri !== photoUri)]
      : profile.photoUris;

    updateProfile({
      name: name.trim(),
      age,
      gender,
      photoUris: nextPhotos,
    });
    router.push('/campus-life');
  };

  return (
    <Screen
      footer={
        <Button label="Continue" icon="arrow-forward" onPress={handleContinue} />
      }
    >
      <StepHeader showBack={false} progress={0.25} onSkip={() => completeOnboarding()} />

      <PageTitle
        eyebrow="FIRST THINGS FIRST"
        title="Give your profile some personality."
        subtitle="A clear photo and the real you works best."
      />

      <View style={styles.photoSection}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Choose profile photo"
          onPress={handlePickPhoto}
          style={styles.photoPicker}
        >
          <Avatar name={name || 'You'} uri={photoUri} size={118} rounded={32} />
          <View style={styles.cameraBadge}>
            <Ionicons name="camera-outline" size={18} color={colors.textOnPrimary} />
          </View>
        </Pressable>
      </View>

      <TextField
        label="What should we call you?"
        icon="person-outline"
        placeholder="Full name"
        autoCapitalize="words"
        value={name}
        onChangeText={setName}
        error={nameError}
      />

      <View style={styles.twoColumns}>
        <View style={styles.half}>
          <OptionPicker label="Age" value={age} options={AGES} onChange={setAge} />
        </View>
        <View style={styles.half}>
          <OptionPicker label="Gender" value={gender} options={GENDERS} onChange={setGender} />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  photoSection: {
    alignItems: 'center',
    marginTop: 6,
    marginBottom: 24,
  },
  photoPicker: {
    position: 'relative',
    padding: 4,
    borderRadius: 36,
    backgroundColor: colors.surface,
    shadowColor: colors.textPrimary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  cameraBadge: {
    position: 'absolute',
    right: -4,
    bottom: -4,
    width: 38,
    height: 38,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.background,
  },
  twoColumns: {
    flexDirection: 'row',
    gap: 12,
  },
  half: {
    flex: 1,
  },
});
