import { Contact, RELATION_WEIGHT } from './types';
import { T } from './i18n/strings';

const DAY_MS = 24 * 60 * 60 * 1000;

export function daysSince(timestamp: number | null, now: number = Date.now()): number {
  if (timestamp == null) return Number.POSITIVE_INFINITY;
  return Math.max(0, (now - timestamp) / DAY_MS);
}

// "How overdue is this call?" — combines time since last contact with how
// closely related the person is. Higher = more urgent. Never-called contacts
// are treated as overdue from when they were added (capped to avoid Infinity).
export function urgencyScore(contact: Contact, now: number = Date.now()): number {
  const reference = contact.lastCalledAt ?? contact.createdAt;
  const days = Math.max(0, (now - reference) / DAY_MS);
  // Add a small bonus for never-called so a brand-new parent contact still
  // ranks above a friend called 3 weeks ago.
  const neverCalledBoost = contact.lastCalledAt == null ? 7 : 0;
  return (days + neverCalledBoost) * RELATION_WEIGHT[contact.relation];
}

export function sortByUrgency(contacts: Contact[], now: number = Date.now()): Contact[] {
  return [...contacts].sort((a, b) => urgencyScore(b, now) - urgencyScore(a, now));
}

export function pickSuggestion(contacts: Contact[], now: number = Date.now()): Contact | null {
  if (contacts.length === 0) return null;
  return sortByUrgency(contacts, now)[0];
}

export function describeLastCalled(contact: Contact, t: T, now: number = Date.now()): string {
  if (contact.lastCalledAt == null) return t.neverCalled;
  const days = Math.floor(daysSince(contact.lastCalledAt, now));
  if (days === 0) return t.calledToday;
  if (days === 1) return t.calledYesterday;
  if (days < 7) return t.calledDaysAgo(days);
  if (days < 30) return t.calledWeeksAgo(Math.floor(days / 7));
  if (days < 365) return t.calledMonthsAgo(Math.floor(days / 30));
  return t.calledYearsAgo(Math.floor(days / 365));
}

export type Urgency = 'fresh' | 'due' | 'overdue' | 'critical';

export function urgencyLevel(contact: Contact, now: number = Date.now()): Urgency {
  if (contact.lastCalledAt == null) return 'overdue';
  const days = daysSince(contact.lastCalledAt, now);
  if (days < 7) return 'fresh';
  if (days < 30) return 'due';
  if (days < 90) return 'overdue';
  return 'critical';
}
