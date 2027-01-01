"use client";

import type { Auth, User } from "firebase/auth";
import type { Firestore } from "firebase/firestore/lite";
import { useEffect, useSyncExternalStore } from "react";
import { firebaseConfig, emulators } from "@/data/firebase-config";
import { addDone, clearDone, keepDone, localDone } from "./progress";

export type Account =
  /** Accounts are not set up yet. */
  | { status: "off" }
  | { status: "loading" }
  | { status: "out" }
  | { status: "in"; email: string; verified: boolean };

const initial: Account = { status: firebaseConfig ? "loading" : "off" };
let account: Account = initial;
const listeners = new Set<() => void>();

function update(next: Account) {
  account = next;
  listeners.forEach((listener) => listener());
}

const show = (user: User | null) =>
  update(user ? { status: "in", email: user.email ?? "", verified: user.emailVerified } : { status: "out" });

interface Services {
  auth: Auth;
  db: Firestore;
  sdk: typeof import("firebase/auth");
  store: typeof import("firebase/firestore/lite");
}

let services: Promise<Services> | undefined;

/** Firebase loads after the page, so lessons never wait for it. */
function connect() {
  services ??= (async () => {
    if (!firebaseConfig) throw new Error("Firebase is not configured");
    const [{ initializeApp }, sdk, store] = await Promise.all([
      import("firebase/app"),
      import("firebase/auth"),
      import("firebase/firestore/lite"),
    ]);
    const app = initializeApp(firebaseConfig);
    const auth = sdk.getAuth(app);
    const db = store.getFirestore(app);
    auth.languageCode = "mn";
    if (emulators) {
      sdk.connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
      store.connectFirestoreEmulator(db, "127.0.0.1", 8080);
    }
    sdk.onAuthStateChanged(auth, (user) => {
      show(user);
      if (user) sync(user.uid).catch((error) => console.error("Progress not synced", error));
    });
    return { auth, db, sdk, store };
  })().catch((error) => {
    services = undefined;
    update({ status: "out" });
    throw error;
  });
  return services;
}

/** Joins the account's lessons with this browser's, so nothing finished offline is lost. */
async function sync(uid: string) {
  const { auth, db, store } = await connect();
  const ref = store.doc(db, "users", uid);
  const saved: string[] = (await store.getDoc(ref)).data()?.done ?? [];
  // Signed out, or in as someone else, while this was loading.
  if (auth.currentUser?.uid !== uid) return;
  const local = localDone(uid);
  const missing = [...local].filter((id) => !saved.includes(id));
  keepDone(uid, new Set([...saved, ...local]));
  if (missing.length) {
    await store.setDoc(ref, { done: store.arrayUnion(...missing) }, { merge: true });
  }
}

export function useAccount() {
  useEffect(() => {
    if (firebaseConfig) connect().catch((error) => console.error("Accounts unavailable", error));
  }, []);
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => account,
    () => initial,
  );
}

/** Marks a lesson finished here at once, and in the account when there is one. */
export function markDone(id: string) {
  addDone(id);
  if (account.status !== "in") return;
  connect()
    .then(({ auth }) => auth.currentUser && sync(auth.currentUser.uid))
    // Kept in this browser; the next visit sends it.
    .catch((error) => console.error("Progress not saved", error));
}

export async function signUp(email: string, password: string) {
  const { auth, sdk } = await connect();
  const { user } = await sdk.createUserWithEmailAndPassword(auth, email, password);
  // The account exists either way; the account page offers to send it again.
  await sdk.sendEmailVerification(user).catch((error) => console.error("Verification not sent", error));
}

export async function signIn(email: string, password: string) {
  const { auth, sdk } = await connect();
  await sdk.signInWithEmailAndPassword(auth, email, password);
}

export async function signOut() {
  const { auth, sdk } = await connect();
  await sdk.signOut(auth);
  clearDone();
}

/** Proves to the payment server who is asking. */
export async function idToken() {
  const { auth } = await connect();
  if (!auth.currentUser) throw new Error("Signed out");
  return auth.currentUser.getIdToken();
}

export async function resetPassword(email: string) {
  const { auth, sdk } = await connect();
  await sdk.sendPasswordResetEmail(auth, email);
}

export async function resendVerification() {
  const { auth, sdk } = await connect();
  if (auth.currentUser) await sdk.sendEmailVerification(auth.currentUser);
}

/** Picks up a verification done in another tab. */
export async function refresh() {
  const { auth } = await connect();
  await auth.currentUser?.reload();
  show(auth.currentUser);
}

const messages: Record<string, string> = {
  "auth/email-already-in-use": "Энэ имэйл бүртгэлтэй байна. Нэвтрэх хэсгээр орно уу.",
  "auth/invalid-email": "Имэйл хаягаа шалгана уу.",
  "auth/invalid-credential": "Имэйл эсвэл нууц үг буруу байна.",
  "auth/user-not-found": "Имэйл эсвэл нууц үг буруу байна.",
  "auth/wrong-password": "Имэйл эсвэл нууц үг буруу байна.",
  "auth/user-disabled": "Энэ бүртгэл хаагдсан байна.",
  "auth/weak-password": "Нууц үг хэт энгийн байна. Өөр нууц үг сонгоно уу.",
  "auth/password-does-not-meet-requirements": "Нууц үг хэт энгийн байна. Өөр нууц үг сонгоно уу.",
  "auth/too-many-requests": "Олон удаа оролдлоо. Хэсэг хүлээгээд дахин оролдоно уу.",
  "auth/network-request-failed": "Интернэт холболтоо шалгаад дахин оролдоно уу.",
};

export function errorMessage(error: unknown) {
  const code = error instanceof Error && "code" in error ? String(error.code) : "";
  return messages[code] ?? "Болсонгүй. Дахин оролдоно уу.";
}
