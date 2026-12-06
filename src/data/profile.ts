import type { CurrentUserProfile } from '@/types/user';

// Provides local-only profile details that match the supplied design.
export const INITIAL_PROFILE: CurrentUserProfile = {
  name: 'Nkechi Okafor',
  age: 21,
  course: 'Computer Science',
  level: '300 Level',
  bio: 'Code, culture, and finding the best food spots around campus. Always up for a good conversation.',
  interests: ['Tech', 'Afrobeats', 'Foodie', 'Film'],
  // No profile photo asset is available in the repository yet.
  photoUris: [],
  // This is illustrative mock text, not a real verification claim.
  mockVerificationLabel: 'Babcock verified',
};
