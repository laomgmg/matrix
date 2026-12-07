/** What a student is looking for on Team Matrix (chosen on the Intentions screen). */
export type Intention = 'friendship' | 'relationship' | 'both';

export type Gender = 'Woman' | 'Man' | 'Non-binary' | 'Prefer not to say';

/** Readable labels for each intention, used in chips and the "Looking for" card. */
export const INTENTION_LABELS: Record<Intention, string> = {
  friendship: 'Friendship',
  relationship: 'Meaningful relationship',
  both: 'Open to both',
};

/** Another student shown in Discover, Full profile, Matches and Chat. */
export interface UserProfile {
  id: string;
  name: string;
  age: number;
  gender: Gender;
  department: string;
  level: string;
  bio: string;
  interests: string[];
  intention: Intention;
  /** Remote image URLs; the first one is the main photo. */
  photos: string[];
  isVerified: boolean;
  isOnline: boolean;
  /** True when this student has already liked the signed-in user (demo match trigger). */
  likesYou: boolean;
}

/** The signed-in student's own profile, filled in during onboarding and Edit Profile. */
export interface CurrentUserProfile {
  name: string;
  age: number;
  gender: Gender;
  department: string;
  level: string;
  bio: string;
  interests: string[];
  intention: Intention;
  photoUris: string[];
  onboardingComplete: boolean;
  mockVerificationLabel?: string;
}
