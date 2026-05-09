import * as SQLite from 'expo-sqlite';
import { Contact, ContactInput, Relation } from './types';

const DB_NAME = 'family_ties.db';

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

function getDb(): Promise<SQLite.SQLiteDatabase> {
  if (!dbPromise) {
    dbPromise = SQLite.openDatabaseAsync(DB_NAME);
  }
  return dbPromise;
}

export async function initDb(): Promise<void> {
  const db = await getDb();
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS contacts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      relation TEXT NOT NULL,
      notes TEXT,
      last_called_at INTEGER,
      created_at INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_contacts_last_called ON contacts(last_called_at);
    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `);
}

export async function getSetting(key: string): Promise<string | null> {
  const db = await getDb();
  const row = await db.getFirstAsync<{ value: string }>(
    'SELECT value FROM settings WHERE key = ?',
    key,
  );
  return row?.value ?? null;
}

export async function setSetting(key: string, value: string): Promise<void> {
  const db = await getDb();
  await db.runAsync(
    'INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value',
    key,
    value,
  );
}

type Row = {
  id: number;
  name: string;
  phone: string;
  relation: string;
  notes: string | null;
  last_called_at: number | null;
  created_at: number;
};

function rowToContact(r: Row): Contact {
  return {
    id: r.id,
    name: r.name,
    phone: r.phone,
    relation: r.relation as Relation,
    notes: r.notes,
    lastCalledAt: r.last_called_at,
    createdAt: r.created_at,
  };
}

export async function listContacts(): Promise<Contact[]> {
  const db = await getDb();
  const rows = await db.getAllAsync<Row>(
    'SELECT * FROM contacts ORDER BY created_at DESC',
  );
  return rows.map(rowToContact);
}

export async function getContact(id: number): Promise<Contact | null> {
  const db = await getDb();
  const row = await db.getFirstAsync<Row>(
    'SELECT * FROM contacts WHERE id = ?',
    id,
  );
  return row ? rowToContact(row) : null;
}

export async function createContact(input: ContactInput): Promise<number> {
  const db = await getDb();
  const result = await db.runAsync(
    `INSERT INTO contacts (name, phone, relation, notes, last_called_at, created_at)
     VALUES (?, ?, ?, ?, NULL, ?)`,
    input.name.trim(),
    input.phone.trim(),
    input.relation,
    input.notes?.trim() || null,
    Date.now(),
  );
  return result.lastInsertRowId;
}

export async function updateContact(
  id: number,
  input: ContactInput,
): Promise<void> {
  const db = await getDb();
  await db.runAsync(
    `UPDATE contacts SET name = ?, phone = ?, relation = ?, notes = ? WHERE id = ?`,
    input.name.trim(),
    input.phone.trim(),
    input.relation,
    input.notes?.trim() || null,
    id,
  );
}

export async function deleteContact(id: number): Promise<void> {
  const db = await getDb();
  await db.runAsync('DELETE FROM contacts WHERE id = ?', id);
}

export async function markCalled(id: number, when: number = Date.now()): Promise<void> {
  const db = await getDb();
  await db.runAsync('UPDATE contacts SET last_called_at = ? WHERE id = ?', when, id);
}

export async function clearLastCalled(id: number): Promise<void> {
  const db = await getDb();
  await db.runAsync('UPDATE contacts SET last_called_at = NULL WHERE id = ?', id);
}
