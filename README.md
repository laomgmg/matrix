# Team Matrix (`MatrixApp`)

**Connect. Share. Grow.**

Team Matrix is a campus-focused social discovery mobile application built with **Expo (SDK 58)**, **React Native**, **TypeScript**, and **Expo Router**. It helps students build meaningful friendships and connections by matching on shared interests, department, academic level, and relationship intentions.

---
## Git Workflow

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Switch to development:
   ```bash
   git checkout development
   git pull origin development
   ```

3. Create your feature branch:
   ```bash
   git checkout -b feature/your-feature
   ```

4. Make your changes, then commit:
   ```bash
   git add .
   git commit -m "Describe your changes"
   ```

5. Push your branch:
   ```bash
   git push -u origin feature/your-feature
   ```

6. Open a Pull Request on GitHub:
   - **From:** your feature branch
   - **Into:** `development`

### Rules
- Never push directly to `main` or `development`.
- Work only on your assigned feature.
- Pull the latest `development` before creating a feature branch.
- Wait for PR review before merging.
- Use clear commit messages.

## Features we should have
1. Create account
2. Login
3. Profile basics
4. Interests
5. Intentions
6. Discover
7. Full profile view (when you tap discover)
8. Messages
9. Chat
10. Edit profile
11. Preview profile
12. Blocked users

---

## Table of Contents

- [Features Implemented](#features-implemented)
- [Technology Stack](#technology-stack)
- [Architecture & Navigation Flow](#architecture--navigation-flow)
- [State Management & Local Persistence](#state-management--local-persistence)
- [Design System](#design-system)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Prototype Notes & Known Limitations](#prototype-notes--known-limitations)
- [Git Workflow & Collaboration](#git-workflow--collaboration)
- [Design Link](#design-link)

---

## Features Implemented

### 1. Authentication & Verification (`(auth)` & `verify-email`)
- **Welcome (`src/app/(auth)/welcome.tsx`)**: Branded onboarding entry screen with campus collage artwork and entry points to **Create my account** or **I already have an account**.
- **Create Account (`src/app/(auth)/create-account.tsx`)**: Inline validation for full name, email address (accepts any valid email), and password (minimum 8 characters). Accounts are stored locally using a random salt and SHA-256 hash.
- **Verify Student Email (`src/app/verify-email.tsx`)**: 4-digit OTP code input (`CodeInput`), resend-code support with 10-minute expiration, and an in-app **demo code banner** so the verification flow can be tested without an email server.
- **Log In (`src/app/(auth)/login.tsx`)**: Validates credentials against stored password hashes; automatically routes unverified accounts to `/verify-email`.
- **Forgot Password (`src/app/(auth)/forgot-password.tsx`)**: Two-step password reset flow using a 4-digit reset code and new password entry.

### 2. Student Onboarding (`(onboarding)`)
A 4-step progress-tracked flow (with **Skip** support at every step):
1. **Profile Basics (`profile-basics.tsx`)**: Photo upload via `expo-image-picker`, display name, age (`16–40`), and gender picker.
2. **Campus Life (`campus-life.tsx`)**: Department picker, academic level (`100`–`500 Level`), and 160-character mini bio.
3. **Interests (`interests.tsx`)**: Multi-select interest chips (requires at least 3 to continue).
4. **Intentions (`intentions.tsx`)**: Choose between **Friendship**, **Meaningful relationship**, or **Open to both**, then enter the main app.

### 3. Main App Tabs (`(tabs)`)
Managed via Expo Router `<Tabs>` with a shared custom `BottomTabBar` (`Discover`, `Matches`, `Messages` with live unread dot, `Profile`, `Settings`):
- **Discover (`(tabs)/index.tsx`)**:
  - Swipeable card deck (`PanResponder` + `Animated`) with **LIKE / PASS** stamps, plus **Pass**, **Super Like**, and **Like** action buttons.
  - Displays level, department, verified badge, bio, shared interest count, and interest pills.
  - **Discovery Filters (`DiscoveryFiltersModal.tsx`)**: Filter stack by academic level, connection intention, department, and interests.
  - **Mutual Match Modal**: Instant match celebration when liking a student with `likesYou: true`, with a direct **Say hello** shortcut to open Chat.
- **Full Profile View (`profile/[id].tsx`)**:
  - Multi-photo horizontal carousel with page counter (`1/N`), online indicator (`Active now`), **About me**, **Interests** highlighting shared tags (`· You too`), **Looking for** card, **Block or report this profile**, and Pass/Like/Message actions.
- **Connections / Matches (`(tabs)/matches.tsx`)**:
  - **New matches**: Horizontal row of students who already like you; tap to inspect and match.
  - **Your connections**: Mutual matches with shared-interest counts, online dots, profile links, and quick chat buttons.
- **Messages & Chat (`(tabs)/messages.tsx` & `chat/[id].tsx`)**:
  - Searchable conversation list with unread badges, typing status, online dots, and a **New Message** modal (`NewMessageModal.tsx`).
  - Individual chat screen with safety banner, message bubbles, animated 3-dot `TypingIndicator`, simulated auto-replies, quick emoji & campus attachment trays, and a chat options menu (Mute, Block, Delete).
- **My Profile, Edit & Preview (`(tabs)/profile.tsx`, `edit-profile.tsx`, `preview-profile.tsx`)**:
  - Profile card with quick main-photo camera update, dynamic profile completeness percentage & next-step tip, **Edit profile** (3 photo slots with add/remove, name, age, level, department, intention, bio, interests), and **Preview profile** (public-view preview).
- **Settings & Sub-pages (`(tabs)/settings.tsx` & `settings/*`)**:
  - **Account details (`settings/account.tsx`)**: View account info & verification badge, change password, or delete account.
  - **Discovery preferences (`settings/discovery.tsx`)**: Configure preferred gender, intention, campus switches, and reset passed profiles.
  - **Privacy controls (`settings/privacy.tsx`)**: Toggle discoverability, online status, department visibility, and read receipts.
  - **Blocked accounts (`settings/blocked.tsx`)**: View and unblock blocked students (synced with `ConnectionsContext` and `ChatContext`).
  - **Notifications & Log out**: Persisted notification switches (`New matches`, `Messages`, `Discover tips`) and sign-out confirmation.

---

## Technology Stack

- **Framework**: React Native `0.88.1` + React `19.3.0`
- **Platform**: Expo SDK `58` (`expo ~58.1.0`)
- **Navigation**: Expo Router `~58.0.33` (`typedRoutes` and `reactCompiler` enabled in `app.json`)
- **Language**: TypeScript `~6.0.3` (`strict: true`)
- **Storage & Security**: `expo-secure-store`, `@react-native-async-storage/async-storage`, `expo-crypto`
- **Media & UI**: `expo-image`, `expo-image-picker`, `@expo/vector-icons` (`Ionicons`), `react-native-safe-area-context`
- **Typography**: `@expo-google-fonts/baloo-2` (headings) and `@expo-google-fonts/nunito` (body)
- **Linting**: ESLint `^9.39.5` + `eslint-config-expo`

---

## Architecture & Navigation Flow

The root layout (`src/app/_layout.tsx`) loads Google Fonts, restores the saved session, and uses four mutually exclusive `<Stack.Protected>` route groups so users are automatically routed to the right stage:

```text
App Launch
  │
  ├─ status === 'signedOut'
  │    └─ (auth): /welcome, /create-account, /login, /forgot-password
  │
  ├─ status === 'signedIn' && !account.emailVerified
  │    └─ /verify-email
  │
  ├─ status === 'signedIn' && emailVerified && !profile.onboardingComplete
  │    └─ (onboarding): /profile-basics → /campus-life → /interests → /intentions
  │
  └─ status === 'signedIn' && emailVerified && profile.onboardingComplete
       ├─ (tabs): / (Discover), /matches, /messages, /profile, /settings
       └─ Stack screens: /profile/[id], /chat/[id], /edit-profile, /preview-profile, /settings/*
```

---

## State Management & Local Persistence

| Context / Service | Responsibility | Persistence |
|---|---|---|
| `src/lib/authService.ts` + `src/context/AuthContext.tsx` | Account creation, salted SHA-256 password hashing, login, email verification & reset codes, active session | `expo-secure-store` (falls back to `AsyncStorage` on web or if unavailable) |
| `src/context/ProfileContext.tsx` | Current student's profile fields, photo URIs, and `onboardingComplete` flag | `AsyncStorage` (`matrix.profile.<accountId>`) |
| `src/context/ConnectionsContext.tsx` | Discover queue, discovery filters, likes, super-likes, passes, mutual matches, and blocked user IDs | `AsyncStorage` (`matrix.connections.<accountId>`) |
| `src/context/SettingsContext.tsx` | Notification toggles, privacy controls, and discovery preferences | `AsyncStorage` (`matrix.settings.<accountId>`) |
| `src/context/ChatContext.tsx` | Active conversations, unread counts, simulated typing/auto-replies, mute/block/delete actions | In-memory React state |

---

## Design System

All design tokens live in `src/theme/index.ts` (warm-cream `#FFF8F1` background, `#FFFFFF` cards, `#6938F5` primary purple, `#25213B` ink, pastel chip palette, and `Baloo2` / `Nunito` font definitions). Shared UI components in `src/components/ui/` include `Avatar`, `Banner`, `BrandMark`, `Button`, `Chip`, `CodeInput`, `IconButton`, `OptionPicker`, `PageTitle`, `Screen`, `StepHeader`, and `TextField`.

---

## Project Structure

```text
src/
├── app/
│   ├── _layout.tsx                  # Providers, font loading, splash screen, Stack.Protected guards
│   ├── verify-email.tsx             # 4-digit student email verification
│   ├── edit-profile.tsx             # 3-photo editor & profile form
│   ├── preview-profile.tsx          # Public-style preview of own profile
│   ├── (auth)/                      # Welcome, Create Account, Log In, Forgot Password
│   ├── (onboarding)/                # Profile Basics, Campus Life, Interests, Intentions
│   ├── (tabs)/                      # Discover (index), Matches, Messages, Profile, Settings
│   ├── chat/[id].tsx                # Active 1-on-1 chat thread
│   ├── profile/[id].tsx             # Full profile view for Discover & Matches
│   └── settings/                    # Account, Discovery, Privacy, and Blocked sub-pages
├── components/
│   ├── BottomTabBar.tsx             # Shared 5-tab bar with unread indicator
│   ├── chat/                        # ConversationRow, MessageBubble, NewMessageModal, TypingIndicator
│   ├── discover/                    # DiscoveryFiltersModal
│   ├── profile/                     # ProfileScreen, ProfileDetailsCard, ProfilePreviewContent
│   └── ui/                          # Reusable themed primitives
├── context/                         # AuthContext, ProfileContext, ConnectionsContext, ChatContext, SettingsContext
├── data/                            # mockUsers.ts, mockChats.ts, options.ts, profile.ts
├── lib/                             # authService.ts, storage.ts, validation.ts, imagePicker.ts, errors.ts
├── styles/                          # chatTheme.ts
├── theme/                           # index.ts (colors, fonts, radius, spacing, chipPalette)
└── types/                           # user.ts, chat.ts
```

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) and npm
- [Git](https://git-scm.com/)
- [Expo Go](https://expo.dev/go) on iOS/Android, or a local emulator / development build

### Installation

```bash
git clone https://github.com/laomgmg/matrix.git
cd matrix
npm install
npx expo start
```

> **Note on Native Modules**: `app.json` configures `expo-secure-store` and `expo-image-picker` plugins. Basic testing works in Expo Go, while custom native permission dialogs and production builds require a development build (`npx expo run:android` / `npx expo run:ios` or `npx eas-cli build --profile development`).

---

## Available Scripts

| Command | Purpose |
|---|---|
| `npm start` (`expo start`) | Start the Expo development server |
| `npm run android` / `ios` / `web` | Launch directly on Android, iOS, or Web |
| `npm run lint` (`expo lint`) | Run ESLint with `eslint-config-expo` |
| `npm run typecheck` (`tsc --noEmit`) | Run strict TypeScript typechecking |

---

## Prototype Notes & Known Limitations

- **Local Mock Backend**: Authentication, verification codes, matching, and chat replies run locally on the device without a remote server. Sample student photos use `https://i.pravatar.cc/...` and require internet connectivity to load.
- **Seeded Chat IDs vs. Mock User IDs**: Pre-seeded threads in `src/data/mockChats.ts` use `match-*` participant IDs whereas `src/data/mockUsers.ts` uses numeric IDs (`'1'`–`'10'`), so matching with a user who also has a seeded chat thread creates a separate conversation entry.
- **Settings Enforcement**: `SettingsContext` persists preferences in `AsyncStorage`, though `Discover` filtering currently reads `DiscoveryFiltersModal` state rather than `settings.discovery.preferredGender` / `settings.privacy`.
- **Chat Persistence**: `ChatContext` stores messages in memory only and resets on app reload.

---

## Git Workflow & Collaboration

1. Never push directly to `main` or `development`.
2. Pull the latest `development` before creating a feature branch (`git checkout -b feature/your-feature`).
3. Run `npm run typecheck` and `npm run lint` before committing and opening a Pull Request into `development`.

---

## Design Link

[Figma Design](https://www.figma.com/make/EpGoEuxC8sidsCRsDWwmEF/Build-Team-Matrix-Mobile-App?t=uPuYrz8jeAD3S0Ao-1)
