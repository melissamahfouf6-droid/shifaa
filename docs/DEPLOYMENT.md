# 📦 Deployment Guide

Step-by-step instructions for building, deploying, and distributing the Shifaa app.

---

## Table of Contents

1. [Mobile App Build](#1-mobile-app-build)
2. [APK Distribution](#2-apk-distribution)
3. [Backend Deployment](#3-backend-deployment-planned)
4. [Environment Variables](#4-environment-variables)
5. [CI/CD Pipeline](#5-cicd-pipeline)
6. [Monitoring](#6-monitoring)

---

## 1. Mobile App Build

### Prerequisites

```bash
# Install EAS CLI globally
npm install -g eas-cli

# Login to your Expo account
eas login
```

### Development Build

```bash
# Start local dev server
npx expo start

# Run on specific platform
npx expo start --ios
npx expo start --android
```

### Production Build (Android APK)

```bash
# Configure EAS build (first time only)
eas build:configure

# Build release APK
eas build --platform android --profile production

# Build AAB for Play Store
eas build --platform android --profile production
```

### Production Build (iOS)

```bash
# Build for TestFlight
eas build --platform ios --profile production

# Submit to App Store
eas submit --platform ios
```

### Local APK Build (without EAS)

```bash
# Generate Android folder
npx expo prebuild --platform android

# Build debug APK
cd android && ./gradlew assembleDebug

# Build release APK (requires signing key)
cd android && ./gradlew assembleRelease

# APK location: android/app/build/outputs/apk/release/app-release.apk
```

### EAS Build Profiles (`eas.json`)

```json
{
  "cli": { "version": ">= 5.0.0" },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal",
      "android": {
        "buildType": "apk"
      }
    },
    "production": {
      "android": {
        "buildType": "apk"
      }
    }
  }
}
```

---

## 2. APK Distribution

### Option A: GitHub Releases (Recommended)

```bash
# 1. Build your APK
eas build --platform android --profile preview

# 2. Download the APK from Expo dashboard

# 3. Create a GitHub release
gh release create v1.0.0 \
  --title "Shifaa v1.0.0 - First Release" \
  --notes "Initial release of Shifaa healthcare platform" \
  ./shifaa-v1.0.0.apk

# 4. Get the download link
# https://github.com/YOUR_USERNAME/shifaa/releases/latest/download/shifaa-v1.0.0.apk
```

### Add Download Badge to README

```markdown
[![Download APK](https://img.shields.io/badge/Download-APK-green?style=for-the-badge&logo=android)](https://github.com/YOUR_USERNAME/shifaa/releases/latest/download/shifaa-v1.0.0.apk)
```

### Option B: Firebase App Distribution

```bash
# 1. Install Firebase CLI
npm install -g firebase-tools
firebase login

# 2. Upload APK
firebase appdistribution:distribute ./shifaa-v1.0.0.apk \
  --app YOUR_FIREBASE_APP_ID \
  --groups "testers" \
  --release-notes "Shifaa v1.0.0"
```

### Option C: Expo Updates (OTA)

```bash
# Push over-the-air update (JS/asset changes only)
eas update --branch production --message "Bug fix: chat input RTL"
```

---

## 3. Backend Deployment (Planned)

### Option A: Railway

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and deploy
railway login
railway init
railway up
```

### Option B: Render

1. Connect GitHub repo to Render dashboard
2. Set build command: `npm install && npm run build`
3. Set start command: `npm run start:prod`
4. Add environment variables
5. Deploy automatically on push to `main`

### Database: Supabase PostgreSQL

```bash
# 1. Create project at supabase.com
# 2. Get connection string from Settings > Database
# 3. Run Prisma migrations
npx prisma migrate deploy
```

---

## 4. Environment Variables

### Mobile App (.env)

```bash
# AI Configuration
EXPO_PUBLIC_OPENAI_API_KEY=sk-...          # OpenAI API key
EXPO_PUBLIC_OPENAI_MODEL=gpt-4o            # Model selection

# Firebase
EXPO_PUBLIC_FIREBASE_API_KEY=...
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=...
EXPO_PUBLIC_FIREBASE_PROJECT_ID=...

# Backend API (when available)
EXPO_PUBLIC_API_URL=https://api.shifaa.app
```

### Backend (.env)

```bash
# Database
DATABASE_URL=postgresql://user:pass@host:5432/shifaa

# JWT
JWT_SECRET=your-secret-key
JWT_EXPIRY=7d

# OpenAI
OPENAI_API_KEY=sk-...

# Stripe
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Firebase Admin
FIREBASE_SERVICE_ACCOUNT=./firebase-admin.json

# Agora (Video Calls)
AGORA_APP_ID=...
AGORA_APP_CERTIFICATE=...
```

> **IMPORTANT**: Never commit `.env` files to git. They are listed in `.gitignore`.

---

## 5. CI/CD Pipeline

### GitHub Actions (`.github/workflows/ci.yml`)

```yaml
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  type-check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'
      - run: npm ci
      - run: npx tsc --noEmit

  build-android:
    needs: type-check
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'
      - uses: expo/expo-github-action@v8
        with:
          eas-version: latest
          token: ${{ secrets.EXPO_TOKEN }}
      - run: npm ci
      - run: eas build --platform android --profile preview --non-interactive
```

---

## 6. Monitoring

### Error Tracking: Sentry (Planned)

```bash
npx expo install @sentry/react-native
```

### Analytics: Firebase Analytics (Planned)

Currently using console-based analytics stubs (`src/hooks/useAnalytics.ts`) ready to be replaced with Firebase.

### Health Checks

| Check | Frequency | Alert |
|-------|:---------:|:-----:|
| API response time | Every 5 min | > 5s |
| Error rate | Continuous | > 1% |
| AI chat availability | Every 15 min | Offline |
| Build status | On push | Failure |

---

## Rollback Strategy

### Mobile App
- Expo OTA updates can be rolled back instantly
- Previous APK available on GitHub Releases
- EAS Build keeps build history

### Backend
- Railway: automatic rollback to previous deployment
- Render: manual rollback from dashboard
- Database: Prisma migration rollback with `prisma migrate reset`

---

## Checklist Before Release

- [ ] TypeScript compiles with zero errors
- [ ] All critical E2E scenarios pass
- [ ] No API keys in source code
- [ ] .gitignore excludes all sensitive files
- [ ] README is up to date
- [ ] Version number bumped in `app.json`
- [ ] Changelog updated
- [ ] APK tested on at least 2 Android devices
- [ ] Arabic text and RTL verified
- [ ] Emergency detection working correctly
