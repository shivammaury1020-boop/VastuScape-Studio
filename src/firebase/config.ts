import { initializeApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { doc, getDocFromServer, getFirestore, type Firestore } from 'firebase/firestore';
import { initializeAppCheck, ReCaptchaV3Provider } from 'firebase/app-check';
import bundledConfig from '../../firebase-applet-config.json';

interface AppletFirebaseConfig {
  projectId: string;
  appId: string;
  apiKey: string;
  authDomain: string;
  firestoreDatabaseId?: string;
  storageBucket?: string;
  messagingSenderId?: string;
  measurementId?: string;
  recaptchaSiteKey?: string;
}

const env = import.meta.env;

function resolveFirebaseConfig(): AppletFirebaseConfig {
  const base = bundledConfig as AppletFirebaseConfig;
  return {
    apiKey: env.VITE_FIREBASE_API_KEY || base.apiKey,
    authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || base.authDomain,
    projectId: env.VITE_FIREBASE_PROJECT_ID || base.projectId,
    storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET || base.storageBucket,
    messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID || base.messagingSenderId,
    appId: env.VITE_FIREBASE_APP_ID || base.appId,
    firestoreDatabaseId: env.VITE_FIREBASE_DATABASE_ID || base.firestoreDatabaseId,
    recaptchaSiteKey: env.VITE_FIREBASE_RECAPTCHA_SITE_KEY || base.recaptchaSiteKey,
  };
}

export const resolvedFirebaseConfig = resolveFirebaseConfig();

export const isFirebaseConfigured = Boolean(
  resolvedFirebaseConfig.apiKey &&
    resolvedFirebaseConfig.projectId &&
    resolvedFirebaseConfig.appId &&
    resolvedFirebaseConfig.projectId !== 'remixed-project-id'
);

let appInstance: FirebaseApp | null = null;
let dbInstance: Firestore | null = null;
let authInstance: Auth | null = null;

if (isFirebaseConfigured) {
  appInstance = initializeApp({
    apiKey: resolvedFirebaseConfig.apiKey,
    authDomain: resolvedFirebaseConfig.authDomain,
    projectId: resolvedFirebaseConfig.projectId,
    storageBucket: resolvedFirebaseConfig.storageBucket,
    messagingSenderId: resolvedFirebaseConfig.messagingSenderId,
    appId: resolvedFirebaseConfig.appId,
  });

  // CRITICAL: Always pass firestoreDatabaseId explicitly when provisioned by AI Studio
  dbInstance = resolvedFirebaseConfig.firestoreDatabaseId
    ? getFirestore(appInstance, resolvedFirebaseConfig.firestoreDatabaseId)
    : getFirestore(appInstance);

  authInstance = getAuth(appInstance);

  // Initialize Firebase App Check when a reCAPTCHA v3 site key is supplied
  if (
    typeof window !== 'undefined' &&
    resolvedFirebaseConfig.recaptchaSiteKey &&
    resolvedFirebaseConfig.recaptchaSiteKey.trim().length > 0
  ) {
    try {
      initializeAppCheck(appInstance, {
        provider: new ReCaptchaV3Provider(resolvedFirebaseConfig.recaptchaSiteKey.trim()),
        isTokenAutoRefreshEnabled: true,
      });
    } catch (appCheckErr) {
      console.warn('Firebase App Check initialization skipped:', appCheckErr);
    }
  }
}

export const firebaseApp = appInstance;
export const db = dbInstance;
export const auth = authInstance;

/**
 * Startup connectivity check required by Firebase integration guidelines.
 */
async function testConnection() {
  if (!dbInstance) return;
  try {
    await getDocFromServer(doc(dbInstance, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

if (typeof window !== 'undefined') {
  void testConnection();
}
