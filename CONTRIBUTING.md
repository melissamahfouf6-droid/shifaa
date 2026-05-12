# Contributing to Shifaa (شفاء)

Thank you for your interest in contributing to Shifaa! This document provides guidelines and instructions for contributing.

## 🌟 Ways to Contribute

- **Bug Reports**: Found a bug? Open an issue with steps to reproduce.
- **Feature Requests**: Have an idea? Open an issue describing the feature.
- **Code Contributions**: Submit a pull request with your improvements.
- **Documentation**: Help improve our docs, translations, or examples.
- **Testing**: Help test the app on different devices and report findings.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Git

### Setup

```bash
# Fork the repo on GitHub, then:
git clone https://github.com/melissamahfouf6-droid/shifaa.git
cd shifaa
npm install
npx expo start
```

## 📋 Development Guidelines

### Code Style

- **TypeScript** is required for all new code
- Use **functional components** with hooks
- Follow the existing **Zustand store pattern** for state management
- All user-facing strings go in `src/constants/arabic.ts`
- Use the **theme constants** from `src/constants/theme.ts` (never hardcode colors)

### Naming Conventions

| Type | Convention | Example |
|------|-----------|---------|
| Files (screens) | PascalCase | `AIChatScreen.tsx` |
| Files (utils) | camelCase | `arabicNLP.ts` |
| Components | PascalCase | `MessageBubble` |
| Functions | camelCase | `sendMessage()` |
| Constants | UPPER_SNAKE_CASE | `MAX_STORED_MESSAGES` |
| Types/Interfaces | PascalCase | `ChatMessage` |

### Arabic Content

- All Arabic strings must be added to `src/constants/arabic.ts`
- Medical terms should include both Arabic and English
- Support Kuwaiti dialect variants in `src/utils/arabicNLP.ts`
- Test RTL layout on both iOS and Android

### Commit Messages

Use clear, descriptive commit messages:

```
feat: add voice input to AI chat
fix: correct RTL alignment in medication tracker
docs: update API documentation
refactor: simplify emergency detection logic
```

## 🔄 Pull Request Process

1. Create a feature branch from `main`
2. Make your changes with clear commits
3. Ensure TypeScript compiles without errors (`npx tsc --noEmit`)
4. Update documentation if needed
5. Submit a PR with a clear description of changes
6. Wait for review — we'll respond within 48 hours

## ⚠️ Important Notes

- **Never commit API keys or secrets** — use environment variables
- **Medical accuracy matters** — any health-related content must be reviewed
- **Accessibility** — maintain WCAG AA contrast ratios
- **Performance** — avoid unnecessary re-renders; use Zustand selectors

## 📞 Questions?

Open an issue or reach out via email at [melissamahfouf6@gmail.com](mailto:melissamahfouf6@gmail.com).

---

Thank you for helping make healthcare more accessible in Kuwait! 🇰🇼
