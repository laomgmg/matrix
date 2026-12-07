import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Chip from '@/components/ui/Chip';
import IconButton from '@/components/ui/IconButton';
import OptionPicker from '@/components/ui/OptionPicker';
import Screen from '@/components/ui/Screen';
import TextField from '@/components/ui/TextField';
import { useAuth } from '@/context/AuthContext';
import { useProfile } from '@/context/ProfileContext';
import { DEPARTMENTS, INTENTION_OPTIONS, INTERESTS, LEVELS } from '@/data/options';
import { pickProfilePhoto } from '@/lib/imagePicker';
import { BIO_LIMIT, MAX_AGE, MIN_AGE, validateFullName } from '@/lib/validation';
import { colors, fonts, radius } from '@/theme';
import type { Intention } from '@/types/user';

const AGES = Array.from({ length: MAX_AGE - MIN_AGE + 1 }, (_, index) => MIN_AGE + index);
const PHOTO_SLOTS = [0, 1, 2];

/**
 * Edit profile screen (matches image15.png).
 * Supports 3 real photo slots via expo-image-picker, name, age, department,
 * academic level, bio, intention, and interests.
 */
export default function EditProfileScreen() {
  const { updateName } = useAuth();
  const { profile, updateProfile } = useProfile();

  const [photoUris, setPhotoUris] = useState<string[]>(profile.photoUris);
  const [name, setName] = useState(profile.name);
  const [age, setAge] = useState(profile.age || 20);
  const [department, setDepartment] = useState(profile.department);
  const [level, setLevel] = useState(profile.level);
  const [bio, setBio] = useState(profile.bio);
  const [interests, setInterests] = useState<string[]>(profile.interests);
  const [intention, setIntention] = useState<Intention>(profile.intention);
  const [nameError, setNameError] = useState<string | undefined>();

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/profile');
    }
  };

  const handlePickSlot = async (slotIndex: number) => {
    const uri = await pickProfilePhoto();
    if (!uri) return;

    setPhotoUris((current) => {
      const next = [...current];
      if (slotIndex < next.length) {
        next[slotIndex] = uri;
      } else {
        next.push(uri);
      }
      return next.slice(0, 3);
    });
  };

  const handleRemovePhoto = (slotIndex: number) => {
    setPhotoUris((current) => current.filter((_, index) => index !== slotIndex));
  };

  const toggleInterest = (interest: string) => {
    setInterests((current) =>
      current.includes(interest)
        ? current.filter((item) => item !== interest)
        : [...current, interest]
    );
  };

  const handleSave = () => {
    const error = validateFullName(name);
    setNameError(error);
    if (error) return;

    const trimmedName = name.trim();
    updateProfile({
      name: trimmedName,
      age,
      department,
      level,
      bio: bio.trim(),
      interests,
      intention,
      photoUris,
    });
    if (trimmedName !== profile.name) {
      void updateName(trimmedName);
    }
    goBack();
  };

  const interestOptions = [...new Set([...interests, ...INTERESTS])];

  return (
    <Screen>
      <View style={styles.topBar}>
        <IconButton
          icon="arrow-back"
          accessibilityLabel="Cancel editing"
          onPress={goBack}
        />
        <Pressable accessibilityRole="button" hitSlop={10} onPress={handleSave}>
          <Text style={styles.saveText}>Save</Text>
        </Pressable>
      </View>

      <Text style={styles.title}>Edit profile</Text>

      {/* 3 Photo Slots */}
      <View style={styles.photoRow}>
        {PHOTO_SLOTS.map((slot) => {
          const uri = photoUris[slot];
          return (
            <Pressable
              key={slot}
              accessibilityRole="button"
              accessibilityLabel={uri ? `Change photo ${slot + 1}` : `Add photo ${slot + 1}`}
              onPress={() => handlePickSlot(slot)}
              style={[styles.photoSlot, !uri && styles.emptyPhotoSlot]}
            >
              {uri ? (
                <>
                  <Image source={{ uri }} contentFit="cover" style={StyleSheet.absoluteFill} />
                  {slot === 0 ? (
                    <View style={styles.mainBadge}>
                      <Text style={styles.mainBadgeText}>Main</Text>
                    </View>
                  ) : null}
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Remove photo ${slot + 1}`}
                    hitSlop={6}
                    onPress={() => handleRemovePhoto(slot)}
                    style={styles.removeBadge}
                  >
                    <Ionicons name="close" size={13} color={colors.textOnPrimary} />
                  </Pressable>
                </>
              ) : (
                <>
                  <Ionicons name="camera-outline" size={22} color={colors.textMuted} />
                  <Text style={styles.addPhotoText}>Add photo</Text>
                </>
              )}
            </Pressable>
          );
        })}
      </View>

      <TextField
        label="Full name"
        icon="person-outline"
        placeholder="Your full name"
        autoCapitalize="words"
        value={name}
        onChangeText={setName}
        error={nameError}
      />

      <View style={styles.twoColumns}>
        <View style={styles.ageColumn}>
          <OptionPicker label="Age" value={age} options={AGES} onChange={setAge} />
        </View>
        <View style={styles.levelColumn}>
          <OptionPicker label="Level" value={level} options={LEVELS} onChange={setLevel} />
        </View>
      </View>

      <OptionPicker
        label="Department"
        value={department}
        options={DEPARTMENTS}
        onChange={setDepartment}
      />

      <OptionPicker
        label="Looking for"
        value={intention}
        options={INTENTION_OPTIONS.map((item) => item.value)}
        formatOption={(val) =>
          INTENTION_OPTIONS.find((item) => item.value === val)?.title ?? val
        }
        onChange={setIntention}
      />

      <TextField
        label="Bio"
        placeholder="Tell people a little about yourself"
        multiline
        maxLength={BIO_LIMIT}
        value={bio}
        onChangeText={setBio}
        hint={`${bio.length}/${BIO_LIMIT}`}
      />

      <Text style={styles.sectionLabel}>Interests</Text>
      <View style={styles.interestList}>
        {interestOptions.map((interest, index) => (
          <Chip
            key={interest}
            label={interest}
            colorIndex={index}
            selected={interests.includes(interest)}
            onPress={() => toggleInterest(interest)}
          />
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
    marginBottom: 10,
  },
  saveText: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 16,
    color: colors.primary,
  },
  title: {
    fontFamily: fonts.heading,
    fontSize: 28,
    color: colors.textPrimary,
    marginBottom: 14,
  },
  photoRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  photoSlot: {
    flex: 1,
    height: 112,
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  emptyPhotoSlot: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.border,
  },
  addPhotoText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 5,
  },
  mainBadge: {
    position: 'absolute',
    left: 6,
    bottom: 6,
    backgroundColor: colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.pill,
  },
  mainBadgeText: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 10,
    color: colors.textOnPrimary,
  },
  removeBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(37, 33, 59, 0.72)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  twoColumns: {
    flexDirection: 'row',
    gap: 12,
  },
  ageColumn: {
    flex: 0.42,
  },
  levelColumn: {
    flex: 0.58,
  },
  sectionLabel: {
    fontFamily: fonts.bodyExtraBold,
    fontSize: 13,
    color: colors.textPrimary,
    marginBottom: 10,
  },
  interestList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingBottom: 12,
  },
});
