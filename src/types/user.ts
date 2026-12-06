// Describes the shared preference answers stored for a sample user.
export interface UserProfileValues {
  kids: string;
  money: string;
  religion: string;
  lifestyle: string;
}

// Matches the existing sample-user records used by the app.
export interface UserProfile {
  id: string;
  name: string;
  age: number;
  bio: string;
  avatarUrl: string;
  values: UserProfileValues;
}

// Holds the signed-in user's profile fields shown in the profile designs.
export interface CurrentUserProfile {
  name: string;
  age: number;
  course: string;
  level: string;
  bio: string;
  interests: string[];
  photoUris: string[];
  mockVerificationLabel?: string;
}
