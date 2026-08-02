# BrainGram

A premium, Firebase-authenticated puzzle experience with a modern glassmorphism UI.

## Setup

1. Copy [.env.example](.env.example) to .env.
2. Fill in your Firebase and Gemini credentials.
3. Install dependencies with `npm install`.
4. Start the app with `npm run dev`.

## Firebase configuration

- Enable Authentication, Firestore, Storage, and optionally Analytics in your Firebase project.
- Add the web app config to [.env.example](.env.example).
- Deploy the Firestore and Storage rules from [firestore.rules](firestore.rules) and [storage.rules](storage.rules).

## Features

- Email sign-up, login, reset password, and verification
- Google sign-in
- Phone OTP authentication
- Firestore-backed user profiles
- Existing BrainGram puzzle feed preserved with a premium UI
