import type { CurrentUserProfile } from '@/types/user';

/** Default profile seeded for a newly signed-up student before they finish onboarding. */
export function createDefaultProfile(fullName = ''): CurrentUserProfile {
  return {
    name: fullName.trim(),
    age: 20,
    gender: 'Woman',
    department: 'Computer Science',
    level: '100 Level',
    bio: '',
    interests: [],
    intention: 'both',
    photoUris: [],
    onboardingComplete: false,
    mockVerificationLabel: 'Verified student',
  };
}

/** Fallback sample profile used when previewing without saved edits. */
export const INITIAL_PROFILE: CurrentUserProfile = {
  name: 'Nkechi Okafor',
  age: 21,
  gender: 'Woman',
  department: 'Computer Science',
  level: '300 Level',
  bio: 'Code, culture, and finding the best food spots around campus. Always up for a good conversation.',
  interests: ['Tech', 'Afrobeats', 'Foodie', 'Film'],
  intention: 'both',
  photoUris: [],
  onboardingComplete: true,
  mockVerificationLabel: 'Babcock verified',
};
