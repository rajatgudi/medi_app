import { pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { usersTable } from "./users.schema";
export const prescriptionTable = pgTable("prescriptions", {
    id: uuid("id").defaultRandom().primaryKey(),
    user_id: uuid("user_id").references(() => usersTable.id),
    storage_s3_key: varchar("storage_s3_key", { length: 255 }).notNull(),
    prescription_pdf_url: varchar("prescription_pdf_url", { length: 255 }).notNull(),
    status: varchar("status", { length: 32 }).default("uploaded"), // uploaded, approved, rejected
    reviewer_id: uuid("reviewer_id").references(() => usersTable.id),
    notes: text("notes").default(''),
    reviewed_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});
