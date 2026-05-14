# Firebase Setup Guide

Follow these steps to set up Firebase authentication for ResumeAI.

## Step 1: Create Firebase Project

1. Go to [firebase.google.com](https://firebase.google.com) and sign in with your Google account
2. Click "Go to console" → "Add project"
3. Enter project name: `resumeai` (or your preferred name)
4. Disable Google Analytics (optional, for simpler setup)
5. Click "Create project" and wait for it to complete

## Step 2: Enable Authentication

1. In Firebase console, click **Build** → **Authentication** → **Get Started**
2. Click "Sign-in method" tab
3. Enable these providers:
   - **Email/Password**: Enable, toggle "Email/password" ON
   - **Google**: Enable, add your email in "Project settings" → "Authentication"

## Step 3: Get Firebase Config

1. Click **Project Overview** (gear icon) → **Project settings**
2. Scroll down to "Your apps" section
3. Click the web icon `</>` (Web app)
4. Register app: name it "ResumeAI Web"
5. Copy the `firebaseConfig` object

## Step 4: Update .env.local

Open `resumeai/.env.local` and replace the placeholder values with your actual Firebase config:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_actual_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef
```

## Step 5: Install Firebase (when ready)

```bash
cd resumeai
npm install firebase
```

## Step 6: Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

---

## Files Already Created

These files are ready for Firebase integration:

- `src/lib/firebase.ts` - Firebase initialization (create this)
- `src/lib/auth.ts` - Auth helpers (create this)
- `src/hooks/useAuth.ts` - Auth hook (create this)
- `src/components/auth/AuthProvider.tsx` - Auth context (create this)

The login modal currently works in "demo mode" - it simulates login. After setting up Firebase, update `LoginModal.tsx` to use actual Firebase Auth.