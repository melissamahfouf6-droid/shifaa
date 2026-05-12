# 🚀 Git Setup & Release Guide

Step-by-step commands to publish your project on GitHub.

---

## 1. Initialize Git Repository

```bash
# Navigate to project root
cd shifaa

# Initialize git
git init

# Set default branch name
git branch -M main
```

## 2. First Commit

```bash
# Stage all files
git add .

# Verify what will be committed (should NOT include node_modules, .env, etc.)
git status

# Create initial commit
git commit -m "Initial release: Shifaa healthcare platform

- 25+ screens with Arabic-first RTL UI
- AI Medical Assistant (Dr. Shifaa) powered by GPT-4o
- Custom Arabic NLP with Kuwaiti dialect support
- Emergency detection engine (15+ patterns)
- Doctor search, booking, and profiles
- Medication tracker with reminders
- Medical records management
- Family health management
- Emergency SOS with 112 integration
- Biometric auth + encrypted storage
- Freemium subscription system
- Comprehensive documentation"
```

## 3. Create GitHub Repository

### Option A: GitHub CLI (Recommended)

```bash
# Install GitHub CLI if needed: brew install gh
# Login: gh auth login

# Create public repo and push
gh repo create shifaa --public --source=. --remote=origin --push \
  --description "🏥 AI-powered healthcare platform for Kuwait | React Native + TypeScript + GPT-4o | Arabic-first with Kuwaiti dialect support"
```

### Option B: Manual

```bash
# 1. Go to github.com → New Repository
# 2. Name: "shifaa"
# 3. Description: "🏥 AI-powered healthcare platform for Kuwait"
# 4. Public, no README (we already have one)
# 5. Create repository

# Then link and push:
git remote add origin https://github.com/melissamahfouf6-droid/shifaa.git
git push -u origin main
```

## 4. Add Topics on GitHub

Go to your repo on GitHub → click the gear icon next to "About" → add topics:

```
react-native, expo, typescript, healthcare, arabic, ai, openai, gpt-4,
kuwait, medical, rtl, zustand, mobile-app, telemedicine, nlp
```

## 5. Create First Release

```bash
# Tag the release
git tag -a v1.0.0 -m "Shifaa v1.0.0 — First Public Release"

# Push the tag
git push origin v1.0.0

# Create GitHub release with APK attachment (after building)
gh release create v1.0.0 \
  --title "🏥 Shifaa v1.0.0 — First Release" \
  --notes "## Shifaa v1.0.0

The first public release of Shifaa — AI-powered healthcare platform for Kuwait.

### Highlights
- 25+ screens with Arabic-first UI
- AI Medical Assistant powered by GPT-4o
- Emergency detection engine
- Kuwaiti dialect understanding
- Doctor booking + medication tracking
- Biometric security

### Download
Download the APK below and install on your Android device.

### Getting Started
See [README.md](https://github.com/melissamahfouf6-droid/shifaa#-getting-started) for setup instructions."
```

### Attach APK to Release (after building)

```bash
# Build APK first (see Deployment guide)
# Then upload to the release:
gh release upload v1.0.0 ./shifaa-v1.0.0.apk
```

## 6. Build APK for Distribution

### Option A: EAS Build (Cloud — Recommended)

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure build profiles (first time)
eas build:configure

# Build APK
eas build --platform android --profile preview

# Download APK from the URL provided after build completes
```

### Option B: Local Build

```bash
# Generate native Android project
npx expo prebuild --platform android

# Build debug APK
cd android && ./gradlew assembleDebug

# APK will be at:
# android/app/build/outputs/apk/debug/app-debug.apk

# Rename for distribution
cp android/app/build/outputs/apk/debug/app-debug.apk ../shifaa-v1.0.0.apk
```

## 7. Ongoing Workflow

```bash
# Create feature branch
git checkout -b feature/video-consultations

# Make changes, then commit
git add .
git commit -m "feat: add video consultation screen with Agora SDK"

# Push branch
git push -u origin feature/video-consultations

# Create pull request
gh pr create --title "Add video consultations" --body "Implements secure video calls using Agora SDK"

# After review, merge to main
gh pr merge --squash

# Tag new release
git tag -a v1.1.0 -m "Add video consultations"
git push origin v1.1.0
```

## 8. Add README Badges

After your repo is public, these badges will auto-populate. Add them to the top of your README:

```markdown
[![GitHub stars](https://img.shields.io/github/stars/melissamahfouf6-droid/shifaa?style=social)](https://github.com/melissamahfouf6-droid/shifaa)
[![GitHub forks](https://img.shields.io/github/forks/melissamahfouf6-droid/shifaa?style=social)](https://github.com/melissamahfouf6-droid/shifaa)
[![GitHub issues](https://img.shields.io/github/issues/melissamahfouf6-droid/shifaa)](https://github.com/melissamahfouf6-droid/shifaa/issues)
[![Download APK](https://img.shields.io/github/v/release/melissamahfouf6-droid/shifaa?label=Download%20APK&style=for-the-badge)](https://github.com/melissamahfouf6-droid/shifaa/releases/latest)
```

---

## Checklist Before Publishing

- [ ] Remove any hardcoded API keys from code
- [ ] `.gitignore` is comprehensive
- [ ] `node_modules/` is NOT committed
- [ ] README.md has your real name, email, LinkedIn, GitHub
- [ ] All [PLACEHOLDER] links replaced with real URLs
- [ ] Portfolio page has real contact info
- [ ] TypeScript compiles with zero errors
- [ ] App runs successfully on a device
- [ ] At least 2 app screenshots in `docs/screenshots/`
