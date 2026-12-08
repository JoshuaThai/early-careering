import { relations } from "drizzle-orm";
import {
  mysqlTable,
  varchar,
  text,
  timestamp,
  boolean,
  index,
  uniqueIndex,
  decimal,
  date
} from "drizzle-orm/mysql-core";

import {user} from "./auth-schema";

export const application = mysqlTable("application",{
  id: varchar("id", {length: 36}).primaryKey(),
  userId: varchar("user_id", {length: 36}).notNull()
  .references(() => user.id, {onDelete: "cascade"}),
  // We will use the logoTitle if user decides to save a logo via logo.dev
  logoTitle: varchar("logo_title", {length: 128}),

  companyName: varchar("company_name", {length: 128}),
  title: varchar("title", {length: 255}).notNull(),
  jobUrl: varchar("job_url", { length: 2048 }),
  description: text("description"),

  minimumSalary: decimal('minimum_salary',{precision: 15, scale: 2}),
  maximumSalary: decimal('maximum_salary',{precision: 15, scale: 2}),

  location: varchar("location", {length: 128}),
  locationType: varchar("location_type", {length: 12}),
  employmentType: varchar("employment_type", {length: 16}),
  // Returns a 'YYYY-MM-DD' string (avoids timezone bugs)
  applyDate: date('apply_date', { mode: 'string' }).notNull(),
  applicationStatus: varchar("application_status", { length: 32 })
    .default("applied")
    .notNull(),
  notes: text("notes"),

  createdAt: timestamp("created_at", { fsp: 3 }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { fsp: 3 })
    .defaultNow()
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
});