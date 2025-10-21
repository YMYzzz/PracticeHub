import type { Table } from 'dexie';
import { BaseRepository } from './BaseRepository';
import type { Plan } from '../db/types';

export class TemplateRepository extends BaseRepository<Plan> {
  constructor(table: Table<Plan, string>) {
    super(table, 'template');
  }
}
