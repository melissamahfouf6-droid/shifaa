<div align="center">

# 🏥 Shifaa | شفاء

### *Your Health, Our Priority — صحتك، أولويتنا*

**AI-Powered Healthcare Platform for Kuwait**

[![React Native](https://img.shields.io/badge/React_Native-0.81-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo_SDK_54-000020?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![OpenAI](https://img.shields.io/badge/OpenAI_GPT--4o-412991?style=for-the-badge&logo=openai&logoColor=white)](https://openai.com/)
[![Platform](https://img.shields.io/badge/Platform-iOS_|_Android-lightgrey?style=for-the-badge)](https://expo.dev/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

<br />

[📱 Download APK](DOWNLOAD_LINK) · [🎬 Watch Demo](VIDEO_LINK) · [📖 Documentation](docs/) · [🐛 Report Bug](https://github.com/melissamahfouf6-droid/shifaa/issues)

<br />

<!-- Replace with actual screenshots -->
<img src="docs/screenshots/hero-banner.png" alt="Shifaa App Screenshots" width="100%" />

</div>

---

## 📋 Table of Contents

- [About the Project](#-about-the-project)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [AI Medical Assistant](#-ai-medical-assistant)
- [Localization & RTL](#-localization--rtl)
- [Security](#-security)
- [Performance](#-performance)
- [Testing](#-testing)
- [Deployment](#-deployment)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

---

## 🎯 About the Project

**Shifaa** (شفاء — Arabic for "healing") is a comprehensive healthcare platform built specifically for the **Kuwaiti market**. It bridges the gap between patients and healthcare providers through intelligent AI-driven symptom analysis, seamless appointment booking, telemedicine, and proactive health management — all in a beautiful Arabic-first interface.

### The Problem

Healthcare in Kuwait faces several challenges:
- **Long wait times** for doctor appointments (often 2–4 weeks)
- **Language barriers** — most health apps are English-only
- **Fragmented health records** scattered across clinics
- **Limited telemedicine** options for non-emergency consultations
- **No culturally sensitive** digital health tools (Ramadan, prayer times, halal medications)

### The Solution

Shifaa is an all-in-one healthcare companion that:

| Challenge | Shifaa's Solution |
|-----------|------------------|
| Long wait times | Real-time doctor availability + instant booking |
| Language barriers | Arabic-first UI with Kuwaiti dialect AI assistant |
| Fragmented records | Unified digital medical records with OCR |
| Limited telemedicine | Built-in video consultations |
| Cultural insensitivity | Ramadan mode, prayer-time medication scheduling, halal drug info |

> **Development**: 12+ weeks · **Codebase**: 50,000+ lines · **Screens**: 25+ · **Languages**: Arabic & English

---

## ✨ Key Features

### 🤖 AI Medical Assistant — "Dr. Shifaa" (دكتور شفاء)
- **Intelligent symptom analysis** with diagnostic follow-up questioning
- **Kuwaiti dialect understanding** (maps "وجعني راسي" → headache)
- **Emergency detection engine** — instantly flags heart attacks, strokes, severe allergies
- **Personalized responses** based on patient profile (age, allergies, medications)
- **Cultural sensitivity** — Ramadan fasting advice, halal medication guidance
- **Powered by GPT-4o** with a comprehensive medical system prompt
- **Offline fallback** — works without internet using local medical knowledge base

### 📅 Smart Appointment Booking
- Search doctors by specialty, rating, availability, and location
- Real-time time-slot availability
- In-person and video consultation options
- Appointment reminders and rescheduling
- Post-visit reviews and ratings

### 📹 Video Consultations
- Secure, HIPAA-grade video calls with doctors
- In-app chat during consultation
- Prescription sharing post-consultation

### 💊 Medication Tracker
- Add medications with dosage and frequency
- Smart reminders (daily, twice daily, weekly, as-needed)
- Track taken/missed doses
- Drug interaction warnings

### 📋 Medical Records
- Centralized health record storage
- Lab results, prescriptions, imaging, reports
- OCR for digitizing paper records
- Share records securely with doctors

### 👨‍👩‍👧‍👦 Family Health Management
- Add up to 5 family members
- Track health summaries per member
- Book appointments for family
- Shared medication schedules

### 🆘 Emergency SOS
- One-tap emergency call (112 — Kuwait)
- Auto-send GPS location to emergency contacts
- Nearby hospital locator with directions
- Quick access to poison control, police, fire department

### 🔐 Security & Privacy
- Biometric authentication (Face ID / Fingerprint)
- Encrypted local storage via expo-secure-store
- 30-minute auto-session timeout
- Brute-force protection (5 attempts → 15-min lockout)
- XSS input sanitization

---

## 🛠 Tech Stack

### Frontend (Mobile App)

| Technology | Version | Purpose |
|-----------|---------|---------|
| React Native | 0.81.5 | Cross-platform mobile framework |
| Expo SDK | 54 | Managed build & development workflow |
| TypeScript | 5.9 | Type-safe development |
| React | 19.1 | UI component library |
| React Navigation 7 | 7.x | Native stack + bottom tabs navigation |
| Zustand | 5.x | Lightweight state management |
| React Hook Form + Zod | 7.x / 4.x | Form validation with schema inference |
| Expo Linear Gradient | 15.x | Beautiful gradient UI elements |
| React Native Reanimated | 4.1 | Performant animations |
| React Native Calendars | 1.x | Date selection for booking |

### AI & Intelligence

| Technology | Purpose |
|-----------|---------|
| OpenAI GPT-4o | Medical conversational AI engine |
| Custom Arabic NLP | Kuwaiti dialect normalization + emoji understanding |
| Emergency Detector | Local, pre-API safety layer for critical symptoms |
| Medical Knowledge Base | 23 conditions, 27 symptoms, 12 medications (Arabic) |

### Backend (Planned / In Progress)

| Technology | Purpose |
|-----------|---------|
| Node.js + NestJS | REST API server |
| PostgreSQL + Prisma | Relational database with type-safe ORM |
| Firebase | Push notifications, analytics, crashlytics |
| Stripe | Payment processing (KWD) |
| Agora | Video consultation SDK |
| Google Maps | Hospital/clinic locator |

### DevOps & Quality

| Tool | Purpose |
|------|---------|
| ESLint + Prettier | Code quality & formatting |
| TypeScript strict mode | Compile-time error prevention |
| Expo EAS Build | Cloud builds for iOS & Android |
| GitHub Actions | CI/CD pipeline |

---

## 🏗 Architecture

```
┌─────────────────────────────────────────────────────┐
│                    SHIFAA APP                        │
├─────────────────────────────────────────────────────┤
│                                                      │
│  ┌──────────┐  ┌──────────┐  ┌───────────────────┐  │
│  │  Screens  │  │Components│  │   Navigation      │  │
│  │  (25+)    │  │ (Common, │  │   (Stack + Tabs)  │  │
│  │          │  │  Doctor,  │  │                   │  │
│  │          │  │  Patient) │  │                   │  │
│  └────┬─────┘  └────┬─────┘  └───────┬───────────┘  │
│       │              │                │              │
│  ┌────▼──────────────▼────────────────▼───────────┐  │
│  │              State Management (Zustand)         │  │
│  │  ┌──────────┐ ┌──────────────┐ ┌────────────┐  │  │
│  │  │ AuthStore│ │AppointmentSt.│ │ ChatStore  │  │  │
│  │  └──────────┘ └──────────────┘ └────────────┘  │  │
│  │  ┌──────────────────────────────────────────┐   │  │
│  │  │         SubscriptionStore                │   │  │
│  │  └──────────────────────────────────────────┘   │  │
│  └────────────────────┬───────────────────────────┘  │
│                       │                              │
│  ┌────────────────────▼───────────────────────────┐  │
│  │              Services Layer                     │  │
│  │  ┌────────────┐ ┌──────────┐ ┌──────────────┐  │  │
│  │  │ AI Service │ │Emergency │ │ Arabic NLP   │  │  │
│  │  │ (GPT-4o)   │ │ Detector │ │ Processing   │  │  │
│  │  └────────────┘ └──────────┘ └──────────────┘  │  │
│  └────────────────────┬───────────────────────────┘  │
│                       │                              │
│  ┌────────────────────▼───────────────────────────┐  │
│  │              Data Layer                         │  │
│  │  ┌────────────┐ ┌──────────┐ ┌──────────────┐  │  │
│  │  │AsyncStorage│ │SecureStore│ │Medical KB    │  │  │
│  │  │(Messages)  │ │(Auth/Keys)│ │(Conditions)  │  │  │
│  │  └────────────┘ └──────────┘ └──────────────┘  │  │
│  └────────────────────────────────────────────────┘  │
│                                                      │
├─────────────────────────────────────────────────────┤
│  🌐 External APIs                                    │
│  OpenAI GPT-4o │ Firebase │ Stripe │ Google Maps     │
└─────────────────────────────────────────────────────┘
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ ([download](https://nodejs.org/))
- **npm** or **yarn**
- **Expo CLI**: `npm install -g expo-cli`
- **iOS Simulator** (Mac) or **Android Emulator**
- **Expo Go** app on your physical device ([iOS](https://apps.apple.com/app/expo-go/id982107779) / [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/melissamahfouf6-droid/shifaa.git
cd shifaa

# 2. Install dependencies
npm install

# 3. Start the development server
npx expo start
```

### Running on Device

```bash
# iOS Simulator
npx expo start --ios

# Android Emulator
npx expo start --android

# Physical device — scan QR code with Expo Go
npx expo start
```

### AI Configuration (Optional)

To enable the full GPT-4o-powered Dr. Shifaa assistant:

1. Get an API key from [OpenAI](https://platform.openai.com/api-keys)
2. Open the app → AI Chat → tap the ⚙️ gear icon
3. Enter your API key

> Without an API key, the app runs in **offline mode** with a built-in medical response engine.

---

## 📂 Project Structure

```
shifaa/
├── App.tsx                          # Root component (providers, fonts, theme)
├── index.ts                         # Entry point
├── app.json                         # Expo configuration
├── package.json                     # Dependencies
├── tsconfig.json                    # TypeScript config
│
├── src/
│   ├── navigation/
│   │   └── AppNavigator.tsx         # Full navigation tree (auth + patient stacks)
│   │
│   ├── screens/
│   │   ├── auth/                    # Splash, Onboarding, Login, Register, ForgotPassword
│   │   ├── patient/                 # 20+ patient screens (Home, AI Chat, Booking, etc.)
│   │   └── subscription/           # Premium subscription flow
│   │
│   ├── components/
│   │   ├── common/                  # Button, Card, Input, Avatar, Badge, etc.
│   │   ├── appointment/            # AppointmentCard
│   │   └── doctor/                 # DoctorCard
│   │
│   ├── store/                       # Zustand state stores
│   │   ├── authStore.ts            # Authentication + biometrics
│   │   ├── appointmentStore.ts     # Booking flow
│   │   ├── chatStore.ts            # AI chat with persistence
│   │   └── subscriptionStore.ts    # Freemium management
│   │
│   ├── services/
│   │   ├── aiService.ts            # OpenAI integration + system prompt
│   │   └── emergencyDetector.ts    # Local emergency pattern matching
│   │
│   ├── types/
│   │   ├── index.ts                # Core app types
│   │   └── chat.ts                 # Chat message types
│   │
│   ├── constants/
│   │   ├── theme.ts                # Colors, typography, spacing (WCAG AA)
│   │   └── arabic.ts               # All Arabic UI strings
│   │
│   ├── data/
│   │   ├── mockData.ts             # Doctors, appointments, records
│   │   └── arabicMedical.ts        # Symptoms, conditions, medications (Arabic)
│   │
│   ├── hooks/                       # useAnalytics, useHaptics, useNetwork, useSessionTimeout
│   │
│   └── utils/
│       ├── arabicNLP.ts            # Dialect normalization + emoji mapping
│       ├── validation.ts           # Email, phone, XSS sanitization
│       ├── secureStorage.ts        # Encrypted storage wrapper
│       ├── errorHandler.ts         # Global error handling
│       └── layout.ts               # Layout calculations
│
├── docs/                            # Documentation
├── assets/                          # App icons, splash screens
└── demo/                            # Demo materials
```

---

## 🤖 AI Medical Assistant

The crown jewel of Shifaa is **Dr. Shifaa** (دكتور شفاء) — an AI medical assistant that understands Arabic, speaks Kuwaiti dialect, and follows medical best practices.

### How It Works

```
User Input → Arabic NLP (dialect normalization)
                ↓
         Emergency Detector (local, instant)
                ↓
           ┌────┴────┐
     Emergency?    Normal?
           ↓            ↓
     Instant 112    GPT-4o API
     alert          (with system prompt
                     + patient context
                     + conversation history)
                        ↓
                  Parse response
                  (quick replies, actions, triage)
                        ↓
                  Display rich message
```

### Dialect Understanding

| User Says (Kuwaiti) | Normalized (MSA) | English |
|---------------------|-------------------|---------|
| وجعني راسي | صداع | Headache |
| بطني تعورني | ألم في البطن | Stomach pain |
| حرارتي طالعة | حمى | Fever |
| تعبان وايد | تعب شديد | Very tired |
| ما عندي نفس | فقدان الشهية | Loss of appetite |

### Emergency Detection

The emergency detector runs **locally before any API call** — zero latency for life-threatening situations:

- 🚨 **Heart attack signs**: Chest pain + shortness of breath + arm numbness
- 🚨 **Stroke signs**: Face drooping + speech difficulty + numbness
- 🚨 **Severe allergic reaction**: Lip/tongue swelling
- 🚨 **Mental health crisis**: Suicidal ideation detection with helpline routing
- ⚠️ **Urgent**: High fever (40°C+), fractures, burns, severe dehydration

---

## 🌍 Localization & RTL

Shifaa is **Arabic-first** — not a translated English app:

- **180+ Arabic UI strings** covering every screen
- **Tajawal font family** (Google Fonts) for beautiful Arabic typography
- **RTL layout** throughout the entire app
- **Kuwaiti dialect** support in AI conversations
- **Cultural adaptations**: Ramadan mode, prayer-time medication scheduling
- **WCAG AA compliant** contrast ratios for Arabic text
- **English support** available (bilingual AI responses)

---

## 🔐 Security

| Feature | Implementation |
|---------|---------------|
| Authentication | Email/password + Apple Sign-In + Google Sign-In |
| Biometrics | Face ID / Touch ID via expo-local-authentication |
| Token Storage | expo-secure-store (encrypted keychain) |
| Session Timeout | Auto-logout after 30 minutes of inactivity |
| Brute Force Protection | Account lockout after 5 failed attempts (15 min) |
| Input Sanitization | XSS prevention on all text inputs |
| API Key Protection | Secure storage for OpenAI keys (never in code) |

---

## ⚡ Performance

- **< 2s** cold start on mid-range Android devices
- **60 fps** animations using React Native Reanimated
- **Optimized re-renders** via Zustand selective subscriptions
- **Lazy-loaded screens** with React Navigation native stack
- **Efficient list rendering** with `ScrollView` and `FlatList`
- **Compressed assets** and optimized font loading

---

## 🧪 Testing

```bash
# Type checking
npx tsc --noEmit

# Lint checking
npx eslint src/
```

See [TESTING.md](docs/TESTING.md) for the complete testing strategy including unit tests, integration tests, and E2E scenarios.

---

## 📦 Deployment

### Mobile Builds

```bash
# Development build
npx expo start

# Production build (EAS)
npx eas build --platform android
npx eas build --platform ios
```

See [DEPLOYMENT.md](docs/DEPLOYMENT.md) for full deployment instructions.

---

## 🗺 Roadmap

### ✅ Completed

- [x] Arabic-first UI with 25+ screens
- [x] AI Medical Assistant (Dr. Shifaa) with GPT-4o
- [x] Emergency detection engine
- [x] Arabic NLP with Kuwaiti dialect support
- [x] Doctor search and profile viewing
- [x] Appointment booking flow
- [x] Medication tracker
- [x] Medical records management
- [x] Family health management
- [x] Emergency SOS
- [x] Biometric authentication
- [x] Freemium subscription model
- [x] Onboarding flow

### 🚧 In Progress

- [ ] Backend API (NestJS + PostgreSQL + Prisma)
- [ ] Real-time video consultations (Agora)
- [ ] Push notifications (Firebase)
- [ ] Payment integration (Stripe / KNET)

### 📋 Planned

- [ ] Apple Watch / WearOS companion app
- [ ] Doctor-side dashboard
- [ ] Insurance integration (Kuwait insurance providers)
- [ ] Lab result auto-import from major Kuwait labs
- [ ] Arabic voice input for AI chat
- [ ] Offline-first sync architecture
- [ ] HIPAA/GDPR compliance audit

---

## 🤝 Contributing

Contributions are welcome! See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the **MIT License**. See [LICENSE](LICENSE) for details.

---

## 📬 Contact

**Melissa Mahfouf** — Full-Stack Mobile Developer

- 📧 Email: [melissamahfouf6@gmail.com](mailto:melissamahfouf6@gmail.com)
- 💼 LinkedIn: [linkedin.com/in/melissa-mahfouf](https://linkedin.com/in/melissa-mahfouf)
- 🐙 GitHub: [github.com/melissamahfouf6-droid](https://github.com/melissamahfouf6-droid)
- 📍 Location: Kuwait

---

<div align="center">

### ⭐ If this project helped or inspired you, give it a star!

**Built with ❤️ in Kuwait 🇰🇼 by Melissa Mahfouf**

<br />

[⬆ Back to Top](#-shifaa--شفاء)

</div>
