import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { User } from "firebase/auth";
import { db } from "./firebase";
import { CVData } from "@/types/cv";
import { FIREBASE_COLLECTIONS } from "./firebase-constants";

export const saveResumeData = async (userId: string, data: CVData) => {
  if (!userId) return;

  try {
    await setDoc(doc(db, FIREBASE_COLLECTIONS.RESUMES, userId), {
      ...data,
      userId,
      updatedAt: serverTimestamp(),
    }, { merge: true });
    return true;
  } catch (error) {
    throw error;
  }
};

export const createUserDocument = async (
  user: User,
  displayNameFallback?: string
) => {
  try {
    await setDoc(
      doc(db, FIREBASE_COLLECTIONS.USERS, user.uid),
      {
        uid: user.uid,
        email: user.email,
        createdAt: serverTimestamp(),
        displayName:
          displayNameFallback ||
          user.displayName ||
          user.email?.split("@")[0],
        photoURL: user.photoURL || null,
      },
      { merge: true }
    );
  } catch (error) {
    throw error;
  }
};

export const getResumeData = async (_userId: string) => {
  // To be implemented if loading is needed
};
