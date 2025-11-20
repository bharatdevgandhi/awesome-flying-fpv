import fs from 'fs/promises';
import path from 'path';
import { Snacklist } from '@/types';

const DATA_DIR = path.join(process.cwd(), 'data');
const SNACKLISTS_FILE = path.join(DATA_DIR, 'snacklists.json');

async function ensureDataDir() {
  try {
    await fs.access(DATA_DIR);
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
  }
}

async function ensureDataFile() {
  await ensureDataDir();
  try {
    await fs.access(SNACKLISTS_FILE);
  } catch {
    await fs.writeFile(SNACKLISTS_FILE, JSON.stringify([]));
  }
}

export async function getAllSnacklists(): Promise<Snacklist[]> {
  await ensureDataFile();
  const data = await fs.readFile(SNACKLISTS_FILE, 'utf-8');
  return JSON.parse(data);
}

export async function getSnacklistById(id: string): Promise<Snacklist | null> {
  const snacklists = await getAllSnacklists();
  return snacklists.find(list => list.id === id) || null;
}

export async function createSnacklist(snacklist: Snacklist): Promise<Snacklist> {
  const snacklists = await getAllSnacklists();
  snacklists.push(snacklist);
  await fs.writeFile(SNACKLISTS_FILE, JSON.stringify(snacklists, null, 2));
  return snacklist;
}

export async function updateSnacklist(id: string, updates: Partial<Snacklist>): Promise<Snacklist | null> {
  const snacklists = await getAllSnacklists();
  const index = snacklists.findIndex(list => list.id === id);

  if (index === -1) return null;

  snacklists[index] = { ...snacklists[index], ...updates, updatedAt: new Date().toISOString() };
  await fs.writeFile(SNACKLISTS_FILE, JSON.stringify(snacklists, null, 2));
  return snacklists[index];
}

export async function deleteSnacklist(id: string): Promise<boolean> {
  const snacklists = await getAllSnacklists();
  const filtered = snacklists.filter(list => list.id !== id);

  if (filtered.length === snacklists.length) return false;

  await fs.writeFile(SNACKLISTS_FILE, JSON.stringify(filtered, null, 2));
  return true;
}
