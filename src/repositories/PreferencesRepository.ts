import type { Table } from 'dexie';
import { BaseRepository } from './BaseRepository';
import type { UserPreferences } from '../db/types';

export class PreferencesRepository extends BaseRepository<UserPreferences> {
  constructor(table: Table<UserPreferences, string>) {
    super(table, 'preferences');
  }

  async getDefault(): Promise<UserPreferences> {
    const prefs = await this.getById('default');
    if (!prefs) throw new Error('Default preferences not found');
    return prefs;
  }
}
