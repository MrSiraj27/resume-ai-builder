/**
 * Firebase configuration and constants
 */

export const FIREBASE_COLLECTIONS = {
  USERS: 'users',
  RESUMES: 'resumes',
} as const;

export const FIREBASE_ERROR_CODES = {
  WEAK_PASSWORD: 'auth/weak-password',
  EMAIL_IN_USE: 'auth/email-already-in-use',
  USER_NOT_FOUND: 'auth/user-not-found',
  WRONG_PASSWORD: 'auth/wrong-password',
  INVALID_EMAIL: 'auth/invalid-email',
} as const;

export const CONFIG = {
  AUTH: {
    MIN_PASSWORD_LENGTH: 6,
  },
  PREVIEW: {
    ZOOM_MIN: 50,
    ZOOM_MAX: 100,
    ZOOM_STEP: 5,
    DEFAULT_ZOOM: 85,
  },
  TIMEOUTS: {
    AUTO_SAVE_DEBOUNCE: 3000,
    AI_GENERATION_MOCK: 2000,
  },
  RESUME_STRENGTH: {
    MIN_SUMMARY_LENGTH: 50,
    MIN_SKILLS_COUNT: 3,
    MAX_SCORE: 100,
  },
} as const;
