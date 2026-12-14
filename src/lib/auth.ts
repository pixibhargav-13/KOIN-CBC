"use client";

// Demo-only authentication. Accounts and the session live in this browser's localStorage.
// Nothing here is secure; the real backend replaces this file behind the same functions.

import { useSyncExternalStore } from "react";

export type Role = "member" | "leader" | "admin";
export type Area = "/portal" | "/chapter" | "/admin";

export type DemoUser = {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: Role;
  title: string; // shown under the name, e.g. "Vice President"
  business: string;
  category: string;
  chapter: string;
  isNew?: boolean;
};

/** Seeded accounts for the demo. The login screen offers these as one-tap sign-ins. */
export const demoUsers: DemoUser[] = [
  { name: "Riya Shah", email: "member@koin.demo", phone: "9800000001", password: "koin1234", role: "member", title: "Member", business: "Studio Aangan", category: "Interior designer", chapter: "Chapter Pinnacle" },
  { name: "Neha Joshi", email: "leader@koin.demo", phone: "9800000002", password: "koin1234", role: "leader", title: "Vice President", business: "Joshi Realty", category: "Real estate", chapter: "Chapter Pinnacle" },
  { name: "Council Admin", email: "admin@koin.demo", phone: "9800000003", password: "koin1234", role: "admin", title: "Head office", business: "KOIN Council", category: "Council staff", chapter: "All chapters" },
];

export const roleLabel: Record<Role, string> = { member: "Member", leader: "Chapter leader", admin: "Council admin" };
export const homeFor = (role: Role): Area => (role === "admin" ? "/admin" : role === "leader" ? "/chapter" : "/portal");
export const areasFor = (role: Role): Area[] =>
  role === "admin" ? ["/admin", "/chapter", "/portal"] : role === "leader" ? ["/chapter", "/portal"] : ["/portal"];
export const canAccess = (role: Role, area: Area) => areasFor(role).includes(area);

const SESSION = "koin.session";
const USERS = "koin.users";
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function read<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

const digits = (s: string) => s.replace(/\D/g, "").slice(-10);
const allUsers = (): DemoUser[] => [...demoUsers, ...read<DemoUser[]>(USERS, [])];

export function findByEmail(email: string) {
  return allUsers().find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
}
export function findByPhone(phone: string) {
  return allUsers().find((u) => digits(u.phone) === digits(phone));
}

export function signIn(user: DemoUser) {
  window.localStorage.setItem(SESSION, JSON.stringify(user));
  cached = undefined;
  emit();
}
export function signOut() {
  window.localStorage.removeItem(SESSION);
  cached = undefined;
  emit();
}

/** Returns an error message, or the signed-in user. */
export function signInWithPassword(email: string, password: string): DemoUser | string {
  const u = findByEmail(email);
  if (!u) return "No account uses that email. Check it, or create an account.";
  if (u.password !== password) return "That password is not right. Try again.";
  signIn(u);
  return u;
}

export function signUp(input: Omit<DemoUser, "role" | "title" | "isNew">): DemoUser | string {
  if (findByEmail(input.email)) return "An account with that email already exists. Sign in instead.";
  if (findByPhone(input.phone)) return "An account with that mobile number already exists. Sign in instead.";
  const user: DemoUser = { ...input, role: "member", title: "New member", isNew: true };
  window.localStorage.setItem(USERS, JSON.stringify([...read<DemoUser[]>(USERS, []), user]));
  signIn(user);
  return user;
}

// useSyncExternalStore needs a stable snapshot, so cache the parsed session.
let cached: DemoUser | null | undefined;
const snapshot = () => (cached === undefined ? (cached = read<DemoUser | null>(SESSION, null)) : cached);
const subscribe = (l: () => void) => {
  listeners.add(l);
  const onStorage = () => { cached = undefined; l(); };
  window.addEventListener("storage", onStorage);
  return () => { listeners.delete(l); window.removeEventListener("storage", onStorage); };
};

/** `undefined` while the page is still hydrating, `null` when signed out. */
export function useSession(): DemoUser | null | undefined {
  return useSyncExternalStore(subscribe, snapshot, () => undefined);
}
