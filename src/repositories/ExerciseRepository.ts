import type { Table } from 'dexie';
import { BaseRepository } from './BaseRepository';
import type { Exercise } from '../db/types';

export class ExerciseRepository extends BaseRepository<Exercise> {
  constructor(table: Table<Exercise, string>) {
    super(table, 'exercise');
  }

  async findByName(name: string): Promise<Exercise[]> {
    // name is not unique - perform case-insensitive match by filtering in memory
    const all = await this.getAll();
    const lower = name.toLowerCase();
    return all.filter(e => e.name.toLowerCase().includes(lower));
  }

  async listActive(): Promise<Exercise[]> {
    const all = await this.getAll();
    return all.filter(e => !e.archived);
  }
}
