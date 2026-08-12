// src/lib/firestoreDb.ts
// Replaces localStorage-based storage.ts — all data lives in Firestore per owner
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  serverTimestamp,
  query,
  orderBy,
} from 'firebase/firestore';
import { db } from './firebase';
import { Member, GymSettings } from './types';
import { getTodayString, calculateNextDueDate } from './dateUtils';

// ─── Firestore paths ────────────────────────────────────────────────
// /owners/{uid}               ← gym settings document
// /owners/{uid}/members/{id}  ← member documents
// ────────────────────────────────────────────────────────────────────

export const DEFAULT_SETTINGS: GymSettings = {
  gymName: '',
  ownerName: '',
  phone: '',
  currency: '₹',
  defaultFee: 1000,
  whatsappTemplate: `Hi {name}! 👋 Friendly reminder from {gymName}. Your monthly gym fee of {currency}{amount} is due on {dueDate}. Please renew to keep your workout streak going! 🏋️‍♂️ Thank you!`,
};

// ─── Settings ────────────────────────────────────────────────────────

export async function getOwnerSettings(uid: string): Promise<GymSettings | null> {
  try {
    const snap = await getDoc(doc(db, 'owners', uid));
    if (!snap.exists()) return null;
    const data = snap.data();
    return { ...DEFAULT_SETTINGS, ...data } as GymSettings;
  } catch (err) {
    console.error('getOwnerSettings error:', err);
    return null;
  }
}

export async function saveOwnerSettings(uid: string, settings: GymSettings): Promise<void> {
  try {
    await setDoc(doc(db, 'owners', uid), {
      ...settings,
      updatedAt: serverTimestamp(),
    }, { merge: true });
  } catch (err) {
    console.error('saveOwnerSettings error:', err);
    throw err;
  }
}

// ─── Members ─────────────────────────────────────────────────────────

export async function getMembers(uid: string): Promise<Member[]> {
  try {
    const colRef = collection(db, 'owners', uid, 'members');
    const snap = await getDocs(colRef);
    return snap.docs.map(d => ({ id: d.id, ...d.data() } as Member));
  } catch (err) {
    console.error('getMembers error:', err);
    return [];
  }
}

export async function addMember(uid: string, member: Omit<Member, 'id'>): Promise<Member> {
  const colRef = collection(db, 'owners', uid, 'members');

  // Firestore rejects undefined values — strip them out
  const cleanMember = Object.fromEntries(
    Object.entries({ ...member, createdAt: serverTimestamp() })
      .filter(([, v]) => v !== undefined)
  );

  const docRef = await addDoc(colRef, cleanMember);
  return { id: docRef.id, ...member };
}

export async function updateMember(uid: string, member: Member): Promise<void> {
  const { id, ...data } = member;
  const cleanData = Object.fromEntries(
    Object.entries({ ...data, updatedAt: serverTimestamp() })
      .filter(([, v]) => v !== undefined)
  );
  await updateDoc(doc(db, 'owners', uid, 'members', id), cleanData);
}

export async function deleteMember(uid: string, memberId: string): Promise<void> {
  await deleteDoc(doc(db, 'owners', uid, 'members', memberId));
}

export async function renewMember(uid: string, memberId: string, members: Member[]): Promise<Member[]> {
  const member = members.find(m => m.id === memberId);
  if (!member) return members;

  const today = getTodayString();
  const newNextDueDate = calculateNextDueDate(member.nextDueDate || today, member.planType);
  const updated: Member = { ...member, lastPaidDate: today, nextDueDate: newNextDueDate };

  await updateMember(uid, updated);
  return members.map(m => m.id === memberId ? updated : m);
}

// ─── Data Export / Import ─────────────────────────────────────────────

export function exportDataAsJSON(settings: GymSettings, members: Member[]): string {
  return JSON.stringify({
    settings,
    members,
    exportedAt: new Date().toISOString(),
    version: '5.0',
  }, null, 2);
}

export async function importDataFromJSON(uid: string, jsonString: string): Promise<boolean> {
  try {
    const parsed = JSON.parse(jsonString);
    if (parsed.settings) {
      await saveOwnerSettings(uid, parsed.settings);
    }
    if (parsed.members && Array.isArray(parsed.members)) {
      for (const m of parsed.members) {
        const { id, ...data } = m;
        await addDoc(collection(db, 'owners', uid, 'members'), data);
      }
    }
    return true;
  } catch (err) {
    console.error('importDataFromJSON error:', err);
    return false;
  }
}
