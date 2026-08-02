import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  sendPasswordResetEmail,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithPhoneNumber,
  RecaptchaVerifier,
  type ConfirmationResult,
  updateProfile,
  sendEmailVerification,
  type User
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { auth, db, storage } from './config';

export interface UserProfile {
  uid: string;
  username: string;
  email: string;
  phoneNumber?: string;
  displayName: string;
  photoURL?: string;
  level: number;
  xp: number;
  coins: number;
  streak: number;
  createdAt: string;
  lastLogin: string;
  updatedAt: string;
  isEmailVerified: boolean;
  loginMethod: 'email' | 'google' | 'phone';
}

const createProfilePayload = (user: User, loginMethod: UserProfile['loginMethod'], overrides: Partial<UserProfile> = {}): UserProfile => ({
  uid: user.uid,
  username: overrides.username || user.displayName?.replace(/\s+/g, '').toLowerCase() || `learner${user.uid.slice(0, 4)}`,
  email: user.email || '',
  phoneNumber: user.phoneNumber || overrides.phoneNumber || '',
  displayName: overrides.displayName || user.displayName || 'BrainGram Learner',
  photoURL: user.photoURL || overrides.photoURL || '',
  level: overrides.level ?? 1,
  xp: overrides.xp ?? 0,
  coins: overrides.coins ?? 120,
  streak: overrides.streak ?? 0,
  createdAt: overrides.createdAt || new Date().toISOString(),
  lastLogin: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  isEmailVerified: user.emailVerified,
  loginMethod
});

export const ensureUserProfile = async (user: User, loginMethod: UserProfile['loginMethod'], overrides: Partial<UserProfile> = {}): Promise<UserProfile> => {
  const payload = createProfilePayload(user, loginMethod, overrides);
  const userRef = doc(db, 'users', user.uid);
  await setDoc(userRef, {
    ...payload,
    createdAt: payload.createdAt,
    updatedAt: new Date().toISOString(),
    lastLogin: new Date().toISOString(),
    ...(serverTimestamp() as object)
  }, { merge: true });
  return payload;
};

export const loadUserProfile = async (uid: string): Promise<UserProfile | null> => {
  const snapshot = await getDoc(doc(db, 'users', uid));
  if (!snapshot.exists()) return null;
  return snapshot.data() as UserProfile;
};

export const signUpWithEmail = async (email: string, password: string, displayName: string): Promise<User> => {
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(credential.user, { displayName });
  await ensureUserProfile(credential.user, 'email', { displayName, username: displayName.replace(/\s+/g, '').toLowerCase() });
  await sendEmailVerification(credential.user);
  return credential.user;
};

export const signInWithEmailPassword = async (email: string, password: string): Promise<User> => {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  await ensureUserProfile(credential.user, 'email');
  return credential.user;
};

export const sendResetEmail = async (email: string): Promise<void> => {
  await sendPasswordResetEmail(auth, email);
};

export const signInWithGoogle = async (): Promise<User> => {
  const provider = new GoogleAuthProvider();
  const credential = await signInWithPopup(auth, provider);
  await ensureUserProfile(credential.user, 'google');
  return credential.user;
};

export const sendPhoneOTP = async (phoneNumber: string): Promise<ConfirmationResult> => {
  if (!auth) throw new Error('Authentication is unavailable');
  const verifier = new RecaptchaVerifier(auth, 'recaptcha-container', { size: 'invisible' });
  await verifier.render();
  return signInWithPhoneNumber(auth, phoneNumber, verifier);
};

export const confirmPhoneOTP = async (confirmationResult: ConfirmationResult, code: string): Promise<User> => {
  const credential = await confirmationResult.confirm(code);
  await ensureUserProfile(credential.user, 'phone');
  return credential.user;
};

export const logout = async (): Promise<void> => {
  await firebaseSignOut(auth);
};

export const updateUserProfile = async (updates: Partial<UserProfile>, user: User): Promise<UserProfile> => {
  const payload = {
    ...updates,
    updatedAt: new Date().toISOString(),
    lastLogin: new Date().toISOString()
  };

  if (updates.displayName) {
    await updateProfile(user, { displayName: updates.displayName });
  }

  const userRef = doc(db, 'users', user.uid);
  await setDoc(userRef, payload, { merge: true });
  return { ...(await loadUserProfile(user.uid) || {} as UserProfile), ...payload } as UserProfile;
};

export const uploadProfilePhoto = async (user: User, file: File): Promise<string> => {
  const storageRef = ref(storage, `profiles/${user.uid}/${file.name}`);
  await uploadBytes(storageRef, file);
  const downloadURL = await getDownloadURL(storageRef);
  await updateProfile(user, { photoURL: downloadURL });
  await setDoc(doc(db, 'users', user.uid), { photoURL: downloadURL, updatedAt: new Date().toISOString() }, { merge: true });
  return downloadURL;
};
