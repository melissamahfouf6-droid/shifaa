# Shifaa (شفاء)

An Arabic-first healthcare app for Kuwait: book a doctor, track medications, and catch emergency wording on the device before any network call.

## Overview and key features

This repository is the mobile client. The interface is Arabic-first, with right-to-left layout.

- Patient flows for home, doctor search, booking, medications, records, family members, and an emergency action.
- A local emergency detector runs before any model call. It flags combinations such as chest pain with shortness of breath, stroke signs, and severe swelling.
- Dialect normalization maps Kuwaiti phrases onto standard symptoms. "وجعني راسي" is treated as a headache.
- Optional chat through OpenAI. The key is entered inside the app and kept in secure storage. With no key, chat stays on the built-in responses.
- Sign-in, biometric unlock, and a session timeout are in the client. Video visits, payments, and a server API are not in this repository.

## System architecture and tech stack

| Layer | What is in this repo |
| --- | --- |
| App | React Native, Expo SDK 54, TypeScript, React Navigation, Zustand |
| On device | Dialect normalizer, emergency detector, Arabic medical knowledge base |
| Optional | OpenAI chat when the person running the app supplies a key |

## Visual preview

Screenshots are not in the repository. The flows to capture are onboarding, home, doctor search, booking, medications, and the emergency state of the chat.

## Local setup and installation

Prerequisites: Node.js 18 or newer, npm, and Expo Go or a simulator.

```bash
npm install
npx expo start
```

```bash
npx expo start --ios
npx expo start --android
```

No `.env` file is required. An OpenAI key is optional and is entered from the chat screen, not committed.
