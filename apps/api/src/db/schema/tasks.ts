import { sql } from 'drizzle-orm';
import {
  boolean,
  check,
  index,
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';

import { users } from './users.js';

export const tasks = pgTable(
  'tasks',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    title: text('title').notNull(),
    note: text('note'),
    estimatedPomos: integer('estimated_pomos').notNull().default(1),
    completedPomos: integer('completed_pomos').notNull().default(0),
    isCompleted: boolean('is_completed').notNull().default(false),
    position: integer('position').notNull().default(0),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true, mode: 'date' }).notNull().defaultNow(),
  },
  (table) => [
    index('tasks_user_id_position_idx').on(table.userId, table.position),
    check('tasks_estimated_pomos_non_negative', sql`${table.estimatedPomos} >= 0`),
    check('tasks_completed_pomos_non_negative', sql`${table.completedPomos} >= 0`),
  ],
);
