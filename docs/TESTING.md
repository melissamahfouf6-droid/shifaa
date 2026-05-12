# 🧪 Testing & Quality Assurance

Comprehensive testing strategy for the Shifaa healthcare platform.

---

## Testing Philosophy

Medical apps demand higher reliability standards. Our testing approach prioritizes:
1. **Patient safety** — Emergency detection must never fail
2. **Data integrity** — Medical records and prescriptions must be accurate
3. **Accessibility** — Arabic text, RTL layout, and touch targets must work flawlessly
4. **Offline resilience** — Core features work without internet

---

## 1. Static Analysis

### TypeScript Strict Mode

```bash
# Run full type check (zero errors target)
npx tsc --noEmit
```

All code is written in TypeScript 5.9 with strict mode. This catches:
- Null/undefined access errors
- Incorrect function arguments
- Missing interface properties
- Type mismatches in store/service layers

### Linting

```bash
npx eslint src/ --ext .ts,.tsx
```

---

## 2. Unit Testing

### Framework: Jest + React Native Testing Library

```bash
npm test                    # Run all tests
npm test -- --coverage      # Run with coverage report
npm test -- --watch         # Watch mode
```

### Critical Unit Test Areas

| Module | Test Cases | Priority |
|--------|-----------|:--------:|
| `emergencyDetector.ts` | All 15+ emergency patterns detected correctly | 🔴 Critical |
| `arabicNLP.ts` | Dialect normalization, emoji mapping, language detection | 🔴 Critical |
| `aiService.ts` | Offline fallback, API error handling, prompt building | 🟡 High |
| `chatStore.ts` | Message persistence, context building, session management | 🟡 High |
| `validation.ts` | Email, phone, password, XSS sanitization | 🟡 High |
| `secureStorage.ts` | Encrypt/decrypt, error handling | 🟡 High |
| `authStore.ts` | Login flow, lockout, biometrics | 🟢 Medium |

### Sample Test: Emergency Detector

```typescript
describe('EmergencyDetector', () => {
  it('detects heart attack symptoms', () => {
    const result = detectEmergency('عندي ألم في الصدر وما أقدر أتنفس');
    expect(result.isEmergency).toBe(true);
    expect(result.detectedPattern?.condition).toContain('قلبية');
  });

  it('detects stroke symptoms', () => {
    const result = detectEmergency('وجهي مايل وكلامي ثقيل');
    expect(result.isEmergency).toBe(true);
  });

  it('detects mental health crisis', () => {
    const result = detectEmergency('ما أبي أعيش');
    expect(result.isEmergency).toBe(true);
    expect(result.emergencyMessage).toContain('حياتك غالية');
  });

  it('returns false for non-emergency input', () => {
    const result = detectEmergency('عندي صداع خفيف');
    expect(result.isEmergency).toBe(false);
  });
});
```

### Sample Test: Arabic NLP

```typescript
describe('ArabicNLP', () => {
  it('normalizes Kuwaiti dialect to MSA', () => {
    expect(normalizeDialect('وجعني راسي')).toContain('صداع');
    expect(normalizeDialect('بطني تعورني')).toContain('ألم في البطن');
    expect(normalizeDialect('حرارتي طالعة')).toContain('حمى');
  });

  it('extracts emoji meanings', () => {
    const meanings = extractEmojis('أنا 🤒 و 🤢');
    expect(meanings).toContain('حمى وارتفاع حرارة');
    expect(meanings).toContain('غثيان');
  });

  it('detects Arabic text', () => {
    expect(detectLanguage('مرحبا')).toBe('ar');
    expect(detectLanguage('hello')).toBe('en');
    expect(detectLanguage('مرحبا hello')).toBe('mixed');
  });
});
```

---

## 3. Integration Testing

### Store Integration

Test that stores interact correctly:
- Auth store → Chat store (patient context injection)
- Subscription store → Chat store (premium message limits)
- Chat store → AI service (message sending pipeline)

### Navigation Integration

Test critical navigation flows:
- Login → Home → AI Chat → Send message → Receive response
- Home → Doctor List → Doctor Profile → Book Appointment → Success
- Home → Emergency → Call 112

---

## 4. End-to-End (E2E) Testing

### Framework: Detox (planned)

### Critical E2E Scenarios

| # | Scenario | Steps | Expected Result |
|---|----------|-------|----------------|
| 1 | User login | Enter email/password → tap login | Navigate to home screen |
| 2 | AI conversation | Open chat → type symptom → wait for response | Receive medical guidance |
| 3 | Emergency detection | Type "ألم في الصدر وما أقدر أتنفس" | Emergency alert + 112 button |
| 4 | Book appointment | Select doctor → date → time → confirm | Booking success screen |
| 5 | Clear chat | Open chat → tap trash → confirm | Chat reset to greeting |
| 6 | Offline mode | Disable internet → use AI chat | Offline fallback responses |
| 7 | Session timeout | Wait 30 minutes idle | Auto-logout |
| 8 | Brute force | 5 wrong passwords | Account locked 15 min |

---

## 5. Manual Testing Checklist

### Before Every Release

- [ ] App launches without crash on iOS and Android
- [ ] Arabic text renders correctly (RTL alignment)
- [ ] All 25+ screens load without errors
- [ ] AI chat sends and receives messages
- [ ] Emergency keywords trigger immediate alert
- [ ] Quick replies and action buttons work
- [ ] Appointment booking flow completes end-to-end
- [ ] Navigation back buttons work on all screens
- [ ] Keyboard avoidance works on chat and forms
- [ ] Biometric login prompts correctly
- [ ] Subscription upgrade flow works
- [ ] Medical records display correctly
- [ ] Medication tracker adds/tracks doses
- [ ] Emergency SOS long-press triggers call
- [ ] Family members can be added/viewed

### Arabic-Specific Checks

- [ ] Tajawal font loads for all text
- [ ] RTL layout on all screens (text right-aligned)
- [ ] Arabic numbers display correctly
- [ ] Long Arabic text doesn't overflow bubbles
- [ ] Kuwaiti dialect understood by AI

### Device Testing Matrix

| Device | OS Version | Status |
|--------|-----------|:------:|
| iPhone 15 Pro | iOS 18 | ⬜ |
| iPhone SE | iOS 17 | ⬜ |
| Samsung Galaxy S24 | Android 14 | ⬜ |
| Google Pixel 7 | Android 13 | ⬜ |
| iPad Air | iPadOS 18 | ⬜ |

---

## 6. Performance Testing

### Benchmarks

| Metric | Target | Measured |
|--------|:------:|:--------:|
| Cold start time | < 3s | ⬜ |
| Chat message round-trip (API) | < 5s | ⬜ |
| Chat message round-trip (offline) | < 0.5s | ⬜ |
| Navigation transition | < 300ms | ⬜ |
| Memory usage (idle) | < 150MB | ⬜ |
| Memory usage (chat, 100 messages) | < 200MB | ⬜ |
| App bundle size (APK) | < 50MB | ⬜ |

---

## 7. Security Testing Checklist

- [ ] API keys not present in source code or git history
- [ ] expo-secure-store encrypts sensitive data
- [ ] XSS payloads sanitized in all inputs
- [ ] No sensitive data in console.log statements
- [ ] Session tokens invalidated on logout
- [ ] Brute force lockout functional
- [ ] No hardcoded credentials in codebase

---

## 8. Bug Tracking

### Severity Levels

| Level | Description | Response Time |
|:-----:|------------|:-------------:|
| 🔴 P0 | App crash, data loss, emergency feature failure | Immediate |
| 🟠 P1 | Feature broken, security vulnerability | < 24 hours |
| 🟡 P2 | UI bug, minor feature issue | < 1 week |
| 🟢 P3 | Cosmetic, enhancement | Next sprint |

### Bug Report Template

```
**Title**: [Brief description]
**Severity**: P0 / P1 / P2 / P3
**Device**: [Device name + OS version]
**Steps to Reproduce**:
1. ...
2. ...
3. ...
**Expected**: [What should happen]
**Actual**: [What actually happens]
**Screenshots**: [Attach if applicable]
```
