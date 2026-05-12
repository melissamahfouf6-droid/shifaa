# 📖 Shifaa Features Documentation

Detailed documentation of every feature in the Shifaa healthcare platform.

---

## Table of Contents

1. [AI Medical Assistant](#1--ai-medical-assistant---dr-shifaa)
2. [Appointment Booking](#2--appointment-booking)
3. [Doctor Discovery](#3--doctor-discovery)
4. [Medication Tracker](#4--medication-tracker)
5. [Medical Records](#5--medical-records)
6. [Family Health](#6--family-health)
7. [Emergency SOS](#7--emergency-sos)
8. [Authentication & Security](#8--authentication--security)
9. [Subscription System](#9--subscription-system)
10. [Symptom Checker](#10--symptom-checker)

---

## 1. 🤖 AI Medical Assistant — "Dr. Shifaa"

### Overview
An intelligent conversational AI that acts as a first-contact health advisor. It understands Arabic (including Kuwaiti dialect), performs structured symptom analysis, and provides culturally appropriate health guidance.

### User Flow

```
User opens AI Chat
        ↓
Greeting + 10 suggestion cards displayed
        ↓
User describes symptoms (text)
        ↓
Arabic NLP normalizes dialect → Emergency detector scans
        ↓
    ┌───────────┐
    │ Emergency? │──Yes──→ Instant alert + 112 call button
    └─────┬─────┘
          No
          ↓
GPT-4o generates response with patient context
        ↓
Response displayed with:
  - Triage badge (emergency/urgent/routine/self-care)
  - Quick reply buttons
  - Action buttons (book appointment, call 112)
        ↓
Conversation persisted to AsyncStorage
```

### Key Capabilities

| Capability | Description |
|-----------|-------------|
| Dialect Understanding | Maps 15+ Kuwaiti dialect patterns to standard Arabic |
| Emergency Detection | 15+ emergency + 4+ urgent patterns detected locally |
| Emoji Interpretation | 20+ medical emojis → symptom descriptions |
| Personalization | Uses patient age, allergies, medications, conditions |
| Ramadan Mode | Fasting-aware advice, medication timing |
| Offline Fallback | Structured responses without API connectivity |

### Technical Implementation
- **Service**: `src/services/aiService.ts` — OpenAI API integration with medical system prompt
- **Store**: `src/store/chatStore.ts` — Zustand with AsyncStorage persistence
- **NLP**: `src/utils/arabicNLP.ts` — Dialect normalization, emoji mapping
- **Safety**: `src/services/emergencyDetector.ts` — Pre-API emergency screening
- **Screen**: `src/screens/patient/AIChatScreen.tsx` — Rich chat UI

### Screenshots
<!-- Replace with actual screenshots -->
| Chat Interface | Emergency Alert | Quick Replies |
|:-:|:-:|:-:|
| ![Chat](screenshots/ai-chat.png) | ![Emergency](screenshots/ai-emergency.png) | ![Replies](screenshots/ai-replies.png) |

---

## 2. 📅 Appointment Booking

### Overview
End-to-end appointment booking with real-time slot availability, supporting both in-person and video consultations.

### User Flow

```
Browse doctors → Select doctor → View profile
        ↓
Choose date (calendar) → Select time slot
        ↓
Choose type: In-person or Video
        ↓
Add reason + symptoms (optional)
        ↓
Confirm & pay → Booking success animation
        ↓
Appointment added to schedule + reminders set
```

### Features
- Date picker with available/unavailable days
- 14 time slots from 9:00 AM to 5:00 PM
- Fee display in Kuwaiti Dinar (د.ك)
- Visit reason selection (8 common reasons)
- Appointment statuses: pending, confirmed, completed, cancelled
- Reschedule and cancellation support
- Post-visit rating and review

### Technical Implementation
- **Store**: `src/store/appointmentStore.ts`
- **Screens**: `BookAppointmentScreen.tsx`, `BookingSuccessScreen.tsx`, `AppointmentDetailsScreen.tsx`
- **Component**: `src/components/appointment/AppointmentCard.tsx`

---

## 3. 🔍 Doctor Discovery

### Overview
Search and discover doctors by specialty, rating, experience, and availability.

### Features
- 8 medical specializations with Arabic labels and icons
- Doctor cards with rating, review count, fee, availability
- Detailed doctor profiles with education, certifications, languages
- Working hours display (weekly schedule)
- Verification badges for licensed doctors
- "Available Today" quick filter

### Specializations Available
| Specialty | Arabic | Doctor Count |
|----------|--------|:----:|
| Cardiology | أمراض القلب | 24 |
| Dermatology | الأمراض الجلدية | 18 |
| Pediatrics | طب الأطفال | 32 |
| Orthopedics | جراحة العظام | 15 |
| General Medicine | طب عام | 45 |
| Dentistry | طب الأسنان | 28 |
| Psychiatry | الطب النفسي | 12 |
| ENT | أمراض الأنف والأذن | 19 |

### Technical Implementation
- **Screens**: `DoctorsListScreen.tsx`, `DoctorProfileScreen.tsx`
- **Component**: `src/components/doctor/DoctorCard.tsx`
- **Data**: `src/data/mockData.ts` (6 fully detailed doctor profiles)

---

## 4. 💊 Medication Tracker

### Overview
Track daily medications with dosage, frequency, and smart reminders.

### Features
- Add medications with name, dosage, and frequency
- Frequency options: daily, twice daily, three times daily, weekly, as-needed
- Track taken/missed doses per day
- Visual adherence tracking
- Side effect awareness from medical knowledge base

### Medication Knowledge Base
12 common medications in the database:
- Paracetamol (بنادول / أدول / فيفادول)
- Ibuprofen (بروفين)
- Amoxicillin (أوجمنتين)
- Metformin (for diabetes)
- Amlodipine (for hypertension)
- Omeprazole (for acid reflux)
- And 6 more with Arabic names, doses, and side effects

### Technical Implementation
- **Screen**: `src/screens/patient/MedicationTrackerScreen.tsx`
- **Data**: `src/data/arabicMedical.ts` (MEDICATIONS array)

---

## 5. 📋 Medical Records

### Overview
Centralized storage for all health documents — lab results, prescriptions, imaging, and reports.

### Record Types
| Type | Icon | Description |
|------|:----:|------------|
| Lab Results | 🔬 | Blood tests, urine analysis, etc. |
| Prescriptions | 💊 | Doctor-issued medication orders |
| Imaging | 📷 | X-rays, MRIs, CT scans |
| Reports | 📄 | Consultation summaries, specialist notes |

### Features
- View records by type and date
- Doctor name attached to each record
- Notes/observations per record
- File attachment support (planned: OCR for paper records)

### Technical Implementation
- **Screen**: `src/screens/patient/MedicalRecordsScreen.tsx`
- **Types**: `MedicalRecord` in `src/types/index.ts`

---

## 6. 👨‍👩‍👧‍👦 Family Health Management

### Overview
Manage health profiles for up to 5 family members from a single account.

### Features
- Add family members with relationship (father, mother, son, daughter, spouse)
- Individual health summaries per member
- Track medications per member
- View upcoming appointments per member
- Age display

### Technical Implementation
- **Screen**: `src/screens/patient/FamilyHealthScreen.tsx`

---

## 7. 🆘 Emergency SOS

### Overview
One-tap emergency system with Kuwait-specific emergency numbers and location sharing.

### Emergency Contacts
| Service | Number | Arabic |
|---------|:------:|--------|
| Ambulance | 112 | الإسعاف |
| Police | 112 | الشرطة |
| Fire Department | 112 | الإطفاء |
| Poison Control | 22620140 | مكافحة التسمم |

### Features
- Long-press SOS button to call 112
- Auto-share GPS location to emergency contacts
- Nearby hospital finder with directions
- Emergency contact management
- Quick-dial buttons for all services

### Technical Implementation
- **Screen**: `src/screens/patient/EmergencyScreen.tsx`
- **Constants**: Emergency numbers in `src/constants/arabic.ts`

---

## 8. 🔐 Authentication & Security

### Overview
Multi-layered security protecting patient health data.

### Authentication Methods
1. **Email + Password** — with strong validation
2. **Apple Sign-In** — native iOS integration
3. **Google Sign-In** — cross-platform
4. **Biometric** — Face ID / Touch ID for returning users

### Security Features

| Feature | Detail |
|---------|--------|
| Token Storage | expo-secure-store (encrypted keychain) |
| Session Timeout | 30-minute auto-logout on inactivity |
| Brute Force Protection | 5 failed attempts → 15-minute lockout |
| Input Sanitization | XSS prevention on all user inputs |
| Password Validation | Minimum 8 chars, mixed case, numbers |

### Technical Implementation
- **Store**: `src/store/authStore.ts`
- **Utils**: `src/utils/secureStorage.ts`, `src/utils/validation.ts`
- **Hook**: `src/hooks/useSessionTimeout.ts`

---

## 9. 💎 Subscription System

### Overview
Freemium model with free and premium tiers.

### Plans

| Feature | Free | Premium |
|---------|:----:|:-------:|
| Appointments / month | 3 | Unlimited |
| AI Chat messages | 3 | Unlimited |
| Medical record storage | 5 files | Unlimited |
| Family members | — | Up to 5 |
| Medication reminders | — | ✅ |
| Priority booking | — | ✅ |
| Monthly health reports | — | ✅ |
| 24/7 priority support | — | ✅ |

### Pricing (KWD)
- **Monthly**: 2.500 د.ك
- **Annual**: 25.000 د.ك (17% savings)

### Technical Implementation
- **Store**: `src/store/subscriptionStore.ts`
- **Screen**: `src/screens/subscription/SubscriptionScreen.tsx`

---

## 10. 🩺 Symptom Checker

### Overview
A guided 4-step wizard that helps patients identify possible conditions based on their symptoms.

### Steps

1. **Select Body Part** — 8 regions: head, chest, abdomen, back, arms, legs, skin, general
2. **Select Symptoms** — 27 Arabic symptoms relevant to selected body part
3. **Severity & Duration** — Mild/Moderate/Severe + timeframe
4. **Results** — Matched conditions sorted by urgency with specialist recommendations

### Medical Database
- **27 symptoms** across 8 body parts
- **23 conditions** with urgency levels (routine, soon, urgent, emergency)
- **Specialist mapping** for each condition

### Technical Implementation
- **Screen**: `src/screens/patient/SymptomCheckerScreen.tsx`
- **Data**: `src/data/arabicMedical.ts` (SYMPTOMS, CONDITIONS, BODY_PARTS)

---

## Future Enhancements

| Feature | Status | Target |
|---------|:------:|--------|
| Arabic voice input | Planned | Q3 2026 |
| Video consultations (Agora) | In Progress | Q3 2026 |
| Push notifications (Firebase) | In Progress | Q3 2026 |
| Payment gateway (Stripe/KNET) | Planned | Q3 2026 |
| Doctor-side dashboard | Planned | Q4 2026 |
| Insurance integration | Planned | Q4 2026 |
| Wearable companion app | Planned | 2027 |
