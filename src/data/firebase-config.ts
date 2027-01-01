import type { FirebaseOptions } from "firebase/app";

/**
 * From the Firebase console: Project settings → Your apps → Web app.
 * These values are public by design; firestore.rules is what protects the data.
 * While this is null the site works without accounts.
 */
const live: FirebaseOptions | null = null;

/** Local testing against the Firebase emulators; see README. */
export const emulators = process.env.NEXT_PUBLIC_FIREBASE_EMULATORS === "1";

export const firebaseConfig: FirebaseOptions | null = emulators
  ? { apiKey: "demo", projectId: "demo-ai-hicheel" }
  : live;
