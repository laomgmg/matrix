import { router } from 'expo-router';
import { useState } from 'react';
import Button from '@/components/ui/Button';
import OptionPicker from '@/components/ui/OptionPicker';
import PageTitle from '@/components/ui/PageTitle';
import Screen from '@/components/ui/Screen';
import StepHeader from '@/components/ui/StepHeader';
import TextField from '@/components/ui/TextField';
import { useProfile } from '@/context/ProfileContext';
import { DEPARTMENTS, LEVELS } from '@/data/options';
import { BIO_LIMIT } from '@/lib/validation';

/**
 * Onboarding Step 2: Campus life (matches image4.png).
 * Collects department, academic level, and a short bio.
 */
export default function CampusLifeScreen() {
  const { profile, updateProfile, completeOnboarding } = useProfile();
  const [department, setDepartment] = useState(profile.department || DEPARTMENTS[0]);
  const [level, setLevel] = useState(profile.level || LEVELS[0]);
  const [bio, setBio] = useState(profile.bio);

  const handleContinue = () => {
    updateProfile({
      department,
      level,
      bio: bio.trim(),
    });
    router.push('/interests');
  };

  return (
    <Screen
      footer={
        <Button label="Continue" icon="arrow-forward" onPress={handleContinue} />
      }
    >
      <StepHeader progress={0.5} onSkip={() => completeOnboarding()} />

      <PageTitle
        eyebrow="CAMPUS LIFE"
        title="Where do you fit in?"
        subtitle="This helps us introduce you to the right crowd."
      />

      <OptionPicker
        label="Department"
        value={department}
        options={DEPARTMENTS}
        onChange={setDepartment}
      />

      <OptionPicker
        label="Academic level"
        value={level}
        options={LEVELS}
        onChange={setLevel}
      />

      <TextField
        label="Mini bio"
        placeholder="Curious human, music lover, and always down for a campus adventure."
        multiline
        maxLength={BIO_LIMIT}
        value={bio}
        onChangeText={setBio}
        hint={`Make it sound like you, not a CV. (${bio.length}/${BIO_LIMIT})`}
      />
    </Screen>
  );
}
