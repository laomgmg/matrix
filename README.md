# Matrix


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

---

**Connect. Share. Grow.**

Matrix is a mobile platform designed to help people build meaningful relationships by discovering others with similar interests and connecting with them.

## Core Features

- User registration and authentication
- Personal profiles and interests
- Discover users with similar interests
- View other users' profiles
- Send and receive connection requests
- Manage connections and requests

## Technology Stack

- **Framework:** React Native
- **Platform:** Expo SDK 58
- **Language:** TypeScript
- **Navigation:** Expo Router
- **Package Manager:** npm

## Getting Started

### Prerequisites

Before getting started, install:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- [Git](https://git-scm.com/)
- [Expo Go](https://expo.dev/go) on your mobile device (optional)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/laomgmg/matrix.git
   ```

2. Enter the project directory:

   ```bash
   cd matrix
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npx expo start
   ```

5. Scan the QR code with Expo Go or use an available emulator.

## Project Structure

```text
matrix/
├── src/
│   └── app/          # Application screens and routing
├── assets/           # Images, fonts and other assets
├── package.json      # Dependencies and scripts
├── app.json          # Expo configuration
└── tsconfig.json     # TypeScript configuration
```

## Team Collaboration

To keep development organized:

1. Do not push directly to `main` during normal development.
2. Create a separate branch for each feature or task.
3. Use clear, descriptive commit messages.
4. Test your changes before opening a Pull Request.
5. Review and discuss Pull Requests before merging.
6. Communicate with the team when making changes that affect shared components or project structure.

## Development Workflow

Our planned application flow:

1. Authentication
2. User Profile
3. Discover
4. View Profile
5. Send Connection Request
6. Manage Connections
7. Accept or Reject Requests
8. View Connected Users

## Current Status

The repository currently contains the initial Expo project scaffold. Features will be implemented progressively as the team begins development.

---

**Matrix — Connect. Share. Grow.**
