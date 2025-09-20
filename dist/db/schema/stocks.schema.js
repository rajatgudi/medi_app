import { date, integer, pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { pharmaciesTable } from "./pharmacies.schema";
import { medicinesTable } from "./medicines.schema";
export const stocksTable = pgTable("stocks", {
    id: uuid().defaultRandom().primaryKey(),
    pharmacy_id: uuid("pharmacy_id").references(() => pharmaciesTable.id),
    medicine_id: uuid("medicine_id").references(() => medicinesTable.id),
    batch_no: varchar("batch_no", { length: 128 }).notNull(),
    quantity: integer("quantity").notNull().default(0),
    reserved: integer("reserved").notNull().default(0),
    expiry_date: date("expiry_date").notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});
