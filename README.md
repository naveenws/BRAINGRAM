# BrainGram

A premium, Supabase-authenticated puzzle experience with a modern glassmorphism UI.

## Setup

1. Copy [.env.example](.env.example) to .env.
2. Fill in your Supabase and Gemini credentials.
3. Install dependencies with `npm install`.
4. Start the app with `npm run dev`.

## Supabase configuration

- Enable Authentication, Storage, and the required tables in your Supabase project.
- Add the project URL and anon key to [.env.example](.env.example).

## Features

- Email sign-up, login, reset password, and verification
- Google sign-in
- Phone OTP authentication
- Firestore-backed user profiles
- Existing BrainGram puzzle feed preserved with a premium UI
