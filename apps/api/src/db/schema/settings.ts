import { sql } from 'drizzle-orm';
import { boolean, check, integer, pgTable, uuid } from 'drizzle-orm/pg-core';

import { users } from './users.js';

export const settings = pgTable(
  'settings',
  {
    userId: uuid('user_id')
      .primaryKey()
      .references(() => users.id, { onDelete: 'cascade' }),
    pomodoroMinutes: integer('pomodoro_minutes').notNull().default(25),
    shortBreakMinutes: integer('short_break_minutes').notNull().default(5),
    longBreakMinutes: integer('long_break_minutes').notNull().default(15),
    longBreakInterval: integer('long_break_interval').notNull().default(4),
    autoStartBreaks: boolean('auto_start_breaks').notNull().default(false),
    autoStartPomodoros: boolean('auto_start_pomodoros').notNull().default(false),
    soundEnabled: boolean('sound_enabled').notNull().default(true),
    notificationsEnabled: boolean('notifications_enabled').notNull().default(false),
  },
  (table) => [
    check('settings_pomodoro_minutes_positive', sql`${table.pomodoroMinutes} > 0`),
    check('settings_short_break_minutes_positive', sql`${table.shortBreakMinutes} > 0`),
    check('settings_long_break_minutes_positive', sql`${table.longBreakMinutes} > 0`),
    check('settings_long_break_interval_positive', sql`${table.longBreakInterval} > 0`),
  ],
);
