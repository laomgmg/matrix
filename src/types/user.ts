/** What a student is looking for on Team Matrix (chosen on the Intentions screen). */
export type Intention = 'friendship' | 'relationship' | 'both';

export type Gender = 'Woman' | 'Man' | 'Non-binary' | 'Prefer not to say';

/** Readable labels for each intention, used in chips and the "Looking for" card. */
export const INTENTION_LABELS: Record<Intention, string> = {
  friendship: 'Friendship',
  relationship: 'Meaningful relationship',
  both: 'Open to both',
};

// Describes the shared preference answers stored for a sample user.
export interface UserProfileValues {
  kids: string;
  money: string;
  religion: string;
  lifestyle: string;
}

// Matches the existing sample-user records used by Discover until Step 5 updates them.
export interface UserProfile {
  id: string;
  name: string;
  age: number;
  bio: string;
  avatarUrl: string;
  values: UserProfileValues;
}

// Holds the signed-in user's profile fields filled in during onboarding and Edit Profile.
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
