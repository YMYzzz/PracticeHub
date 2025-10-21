import type { Table } from 'dexie';
import { AppError, toAppError } from '../utils/errors';
import { createId } from '../utils/id';

export interface WithId { id: string }

export class BaseRepository<T extends WithId> {
  protected table: Table<T, string>;
  protected entityName: string;

  constructor(table: Table<T, string>, entityName: string) {
    this.table = table;
    this.entityName = entityName;
  }

  async getAll(): Promise<T[]> {
    try {
      return await this.table.toArray();
    } catch (err) {
      throw toAppError(err, `Failed to get all ${this.entityName}`);
    }
  }

  async getById(id: string): Promise<T | undefined> {
    try {
      return await this.table.get(id);
    } catch (err) {
      throw toAppError(err, `Failed to get ${this.entityName} by id`);
    }
  }

  async add(entity: Omit<T, 'id'> & Partial<WithId>): Promise<string> {
    try {
      const id = entity.id ?? createId();
      await this.table.add({ ...(entity as T), id });
      return id;
    } catch (err) {
      throw toAppError(err, `Failed to add ${this.entityName}`);
    }
  }

  async put(entity: T): Promise<string> {
    try {
      await this.table.put(entity);
      return entity.id;
    } catch (err) {
      throw toAppError(err, `Failed to put ${this.entityName}`);
    }
  }

  async update(id: string, changes: Partial<T>): Promise<void> {
    try {
      await this.table.update(id, changes);
    } catch (err) {
      throw toAppError(err, `Failed to update ${this.entityName}`);
    }
  }

  async delete(id: string): Promise<void> {
    try {
      await this.table.delete(id);
    } catch (err) {
      throw toAppError(err, `Failed to delete ${this.entityName}`);
    }
  }
}
