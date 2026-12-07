import type { Gender, Intention } from '@/types/user';

/**
 * Fixed option lists used by onboarding, Edit profile and Discovery filters.
 * Keeping them in one place means every picker offers exactly the same choices.
 */

export const DEPARTMENTS = [
  'Computer Science',
  'Software Engineering',
  'Information Technology',
  'Mass Communication',
  'Economics',
  'Accounting',
  'Business Administration',
  'Law',
  'Medicine & Surgery',
  'Nursing',
  'Public Health',
  'Microbiology',
  'Architecture',
  'English & Literary Studies',
  'Political Science',
] as const;

export const LEVELS = ['100 Level', '200 Level', '300 Level', '400 Level', '500 Level'] as const;

export const GENDERS: Gender[] = ['Woman', 'Man', 'Non-binary', 'Prefer not to say'];

/** Interests from the "What are you into?" onboarding screen. */
export const INTERESTS = [
  'Afrobeats',
  'Photography',
  'Football',
  'Tech',
  'Books',
  'Fitness',
  'Foodie',
  'Fashion',
  'Gaming',
  'Volunteering',
  'Film',
  'Travel',
  'Music',
  'Art',
  'Sports',
] as const;

/** Intention cards from the "What kind of connection feels right?" screen. */
export const INTENTION_OPTIONS: {
  value: Intention;
  title: string;
  description: string;
  icon: 'person-add-outline' | 'heart-outline' | 'sparkles-outline';
}[] = [
  {
    value: 'friendship',
    title: 'Friendship',
    description: 'Find your people and grow your campus circle.',
    icon: 'person-add-outline',
  },
  {
    value: 'relationship',
    title: 'Meaningful relationship',
    description: 'Open to something a little deeper.',
    icon: 'heart-outline',
  },
  {
    value: 'both',
    title: 'Open to both',
    description: "Good energy first. Let's see where it goes.",
    icon: 'sparkles-outline',
  },
];
