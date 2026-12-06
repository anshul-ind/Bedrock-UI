import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import Database from 'better-sqlite3';

const dataDir = join(process.cwd(), 'data');
mkdirSync(dataDir, { recursive: true });

const db = new Database(join(dataDir, 'auth.db'));
db.exec(`
  CREATE TABLE IF NOT EXISTS profiles (
    user_id TEXT PRIMARY KEY,
    name TEXT,
    handle TEXT,
    links TEXT,
    photo TEXT
  )
`);

export type Profile = { name: string; handle: string; links: string; photo: string };

export function getProfile(userId: string): Profile {
  const row = db.prepare('SELECT name, handle, links, photo FROM profiles WHERE user_id = ?').get(userId) as Profile | undefined;
  return row ?? { name: '', handle: '', links: '', photo: '' };
}

export function saveProfile(userId: string, profile: Profile) {
  db.prepare(`
    INSERT INTO profiles (user_id, name, handle, links, photo)
    VALUES (@userId, @name, @handle, @links, @photo)
    ON CONFLICT(user_id) DO UPDATE SET
      name = excluded.name,
      handle = excluded.handle,
      links = excluded.links,
      photo = excluded.photo
  `).run({ userId, ...profile });
}

export const avatarDir = join(dataDir, 'avatars');
mkdirSync(avatarDir, { recursive: true });
