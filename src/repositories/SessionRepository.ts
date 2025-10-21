import type { Table } from 'dexie';
import { BaseRepository } from './BaseRepository';
import type { Session } from '../db/types';

export class SessionRepository extends BaseRepository<Session> {
  constructor(table: Table<Session, string>) {
    super(table, 'session');
  }
}
