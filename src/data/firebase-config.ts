import type { FirebaseOptions } from "firebase/app";

/**
 * From the Firebase console: Project settings → Your apps → Web app.
 * These values are public by design; firestore.rules is what protects the data.
 * Set this to null and the site works without accounts.
 */
const live: FirebaseOptions | null = {
  apiKey: "AIzaSyCMshKplHXV416HKsl_s7_TCBryyJSbGKE",
  authDomain: "ai-hicheel.firebaseapp.com",
  projectId: "ai-hicheel",
  appId: "1:230515960223:web:982dfe94b4d4969c5f35aa",
};

/** Local testing against the Firebase emulators; see README. */
export const emulators = process.env.NEXT_PUBLIC_FIREBASE_EMULATORS === "1";

export const firebaseConfig: FirebaseOptions | null = emulators
  ? { apiKey: "demo", projectId: "demo-ai-hicheel" }
  : live;
