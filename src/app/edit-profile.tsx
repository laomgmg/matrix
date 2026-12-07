import { router } from 'expo-router';
import { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useProfile } from '@/context/ProfileContext';

const BIO_LIMIT = 160;
const VALID_ACADEMIC_LEVELS = ['100', '200', '300', '400', '500', '600'];
const commonInterests = [
  'Tech',
  'Afrobeats',
  'Foodie',
  'Film',
  'Music',
  'Travel',
  'Sports',
  'Art',
  'Reading',
  'Gaming',
];

// Accept a level number or its existing "300 Level" label, then save one format.
const normalizeAcademicLevel = (value: string): string | undefined => {
  const levelNumber = value.trim().match(/^(\d{3})(?:\s+Level)?$/i)?.[1];

  if (!levelNumber || !VALID_ACADEMIC_LEVELS.includes(levelNumber)) {
    return undefined;
  }

  return `${levelNumber} Level`;
};

type ProfileDraft = {
  name: string;
  age: string;
  level: string;
  bio: string;
  interests: string[];
};

type FormErrors = Partial<Record<'name' | 'age' | 'level' | 'bio', string>>;

// Shows an editable profile form while keeping changes local until Save is pressed.
export default function EditProfileScreen() {
  const { profile, updateProfile } = useProfile();
  // Keep the age as text while typing so an empty field is not converted to zero.
  const [draft, setDraft] = useState<ProfileDraft>(() => ({
    name: profile.name,
    age: String(profile.age),
    level: profile.level,
    bio: profile.bio,
    interests: [...profile.interests],
  }));
  const [errors, setErrors] = useState<FormErrors>({});

  // Update one form value without overwriting the other draft fields.
  const updateField = (field: keyof Omit<ProfileDraft, 'interests'>, value: string) => {
    setDraft((currentDraft) => ({ ...currentDraft, [field]: value }));
  };

  // Add or remove an interest from the list selected for the profile.
  const toggleInterest = (interest: string) => {
    setDraft((currentDraft) => ({
      ...currentDraft,
      interests: currentDraft.interests.includes(interest)
        ? currentDraft.interests.filter((item) => item !== interest)
        : [...currentDraft.interests, interest],
    }));
  };

  // Check required fields and input limits before changing the shared profile.
  const validateDraft = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedAge = draft.age.trim();
    const numericAge = Number(trimmedAge);

    if (!draft.name.trim()) {
      nextErrors.name = 'Enter your name.';
    }
    // Accept only whole-number ages from 1 to 30 and reject imprecise numbers.
    if (
      !/^\d+$/.test(trimmedAge)
      || !Number.isSafeInteger(numericAge)
      || numericAge < 1
      || numericAge > 30
    ) {
      nextErrors.age = 'Enter a whole-number age from 1 to 30.';
    }
    if (!draft.level.trim()) {
      nextErrors.level = 'Enter your academic level.';
    } else if (!normalizeAcademicLevel(draft.level)) {
      nextErrors.level = 'Enter an academic level of 100, 200, 300, 400, 500, or 600.';
    }
    if (draft.bio.length > BIO_LIMIT) {
      nextErrors.bio = `Bio must be ${BIO_LIMIT} characters or fewer.`;
    }

    return nextErrors;
  };

  // Save valid form fields to shared context, then return to My Profile.
  const handleSave = () => {
    const nextErrors = validateDraft();
    setErrors(nextErrors);
    const academicLevel = normalizeAcademicLevel(draft.level);

    if (Object.keys(nextErrors).length > 0 || !academicLevel) {
      return;
    }

    updateProfile({
      name: draft.name.trim(),
      age: Number(draft.age.trim()),
      level: academicLevel,
      bio: draft.bio,
      interests: draft.interests,
    });
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/profile');
    }
  };

  // Discard the local draft and return without changing shared profile data.
  const handleCancel = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/profile');
    }
  };

  const interestOptions = [...new Set([...draft.interests, ...commonInterests])];

  return (
    <SafeAreaView edges={['top', 'right', 'bottom', 'left']} style={styles.safeArea}>
      <View style={styles.screen}>
        <View style={styles.topBar}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Cancel editing"
            hitSlop={8}
            onPress={handleCancel}
            style={styles.backButton}
          >
            <Text style={styles.backIcon}>‹</Text>
          </Pressable>
          <Pressable accessibilityRole="button" onPress={handleSave} hitSlop={8}>
            <Text style={styles.saveText}>Save</Text>
          </Pressable>
        </View>

        <ScrollView
          contentContainerStyle={styles.content}
          keyboardDismissMode="on-drag"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>Edit profile</Text>

          <View style={styles.photoRow}>
            <View style={styles.mainPhoto}>
              {profile.photoUris[0] ? (
                <Image source={{ uri: profile.photoUris[0] }} style={styles.photoImage} />
              ) : (
                <Text style={styles.photoInitials}>
                  {profile.name
                    .split(' ')
                    .map((part) => part[0])
                    .join('')
                    .slice(0, 2)
                    .toUpperCase()}
                </Text>
              )}
              <Text style={styles.mainPhotoLabel}>Main</Text>
            </View>
            {[1, 2].map((slot) => (
              <View key={slot} style={styles.emptyPhoto}>
                <Text style={styles.photoIcon}>▧</Text>
                <Text style={styles.emptyPhotoText}>Add photo</Text>
              </View>
            ))}
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Full name</Text>
            <TextInput
              accessibilityLabel="Full name"
              autoCapitalize="words"
              onChangeText={(value) => updateField('name', value)}
              placeholder="Your full name"
              placeholderTextColor="#A6A1B2"
              style={styles.input}
              value={draft.name}
            />
            {errors.name ? <Text style={styles.errorText}>{errors.name}</Text> : null}
          </View>

          <View style={styles.twoColumnRow}>
            <View style={[styles.fieldGroup, styles.halfField]}>
              <Text style={styles.label}>Age</Text>
              <TextInput
                accessibilityLabel="Age"
                keyboardType="number-pad"
                onChangeText={(value) => updateField('age', value)}
                placeholder="Age"
                placeholderTextColor="#A6A1B2"
                style={styles.input}
                value={draft.age}
              />
              {errors.age ? <Text style={styles.errorText}>{errors.age}</Text> : null}
            </View>
            <View style={[styles.fieldGroup, styles.halfField]}>
              <Text style={styles.label}>Level</Text>
              <TextInput
                accessibilityLabel="Academic level"
                onChangeText={(value) => updateField('level', value)}
                placeholder="Academic level"
                placeholderTextColor="#A6A1B2"
                style={styles.input}
                value={draft.level}
              />
              {errors.level ? <Text style={styles.errorText}>{errors.level}</Text> : null}
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Bio</Text>
            <TextInput
              accessibilityLabel="Bio"
              maxLength={BIO_LIMIT}
              multiline
              onChangeText={(value) => updateField('bio', value)}
              placeholder="Tell people a little about yourself"
              placeholderTextColor="#A6A1B2"
              style={[styles.input, styles.bioInput]}
              textAlignVertical="top"
              value={draft.bio}
            />
            <View style={styles.bioFooter}>
              {errors.bio ? <Text style={styles.errorText}>{errors.bio}</Text> : <View />}
              <Text style={styles.characterCount}>{draft.bio.length}/{BIO_LIMIT}</Text>
            </View>
          </View>

          <View style={styles.interestSection}>
            <Text style={styles.label}>Interests</Text>
            <View style={styles.interestList}>
              {interestOptions.map((interest) => {
                const isSelected = draft.interests.includes(interest);

                return (
                  <Pressable
                    key={interest}
                    accessibilityRole="button"
                    accessibilityState={{ selected: isSelected }}
                    onPress={() => toggleInterest(interest)}
                    style={[styles.interestChip, isSelected && styles.selectedInterestChip]}
                  >
                    <Text
                      style={[
                        styles.interestText,
                        isSelected && styles.selectedInterestText,
                      ]}
                    >
                      {interest}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFF9F3',
  },
  screen: {
    flex: 1,
    backgroundColor: '#FFF9F3',
  },
  topBar: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  backButton: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
  },
  backIcon: {
    marginTop: -4,
    color: '#302C43',
    fontSize: 28,
    lineHeight: 32,
  },
  saveText: {
    color: '#6938F5',
    fontSize: 14,
    fontWeight: '700',
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 28,
  },
  title: {
    marginTop: 2,
    marginBottom: 12,
    color: '#302C43',
    fontSize: 25,
    fontWeight: '700',
  },
  photoRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 17,
  },
  mainPhoto: {
    height: 96,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderRadius: 14,
    backgroundColor: '#E8DFFF',
  },
  photoImage: StyleSheet.absoluteFill,
  photoInitials: {
    color: '#6938F5',
    fontSize: 24,
    fontWeight: '700',
  },
  mainPhotoLabel: {
    position: 'absolute',
    bottom: 5,
    left: 6,
    paddingHorizontal: 7,
    paddingVertical: 3,
    overflow: 'hidden',
    borderRadius: 8,
    backgroundColor: '#6938F5',
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '600',
  },
  emptyPhoto: {
    height: 96,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#D8D1E2',
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
  },
  photoIcon: {
    color: '#918A9E',
    fontSize: 20,
  },
  emptyPhotoText: {
    marginTop: 5,
    color: '#918A9E',
    fontSize: 8,
    textAlign: 'center',
  },
  fieldGroup: {
    marginBottom: 13,
  },
  label: {
    marginBottom: 7,
    color: '#302C43',
    fontSize: 12,
    fontWeight: '700',
  },
  input: {
    minHeight: 44,
    paddingHorizontal: 13,
    borderWidth: 1,
    borderColor: '#E6E0EA',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    color: '#514C61',
    fontSize: 13,
  },
  twoColumnRow: {
    flexDirection: 'row',
    gap: 10,
  },
  halfField: {
    flex: 1,
  },
  bioInput: {
    minHeight: 100,
    paddingTop: 11,
  },
  bioFooter: {
    minHeight: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 3,
  },
  characterCount: {
    color: '#918A9E',
    fontSize: 10,
  },
  errorText: {
    flexShrink: 1,
    color: '#C9404B',
    fontSize: 10,
  },
  interestSection: {
    marginTop: 2,
  },
  interestList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  interestChip: {
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 16,
    backgroundColor: '#F1EDF5',
  },
  selectedInterestChip: {
    backgroundColor: '#6938F5',
  },
  interestText: {
    color: '#716B7D',
    fontSize: 11,
    fontWeight: '600',
  },
  selectedInterestText: {
    color: '#FFFFFF',
  },
});
