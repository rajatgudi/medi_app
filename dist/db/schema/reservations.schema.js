import { integer, pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { pharmaciesTable } from "./pharmacies.schema";
import { medicinesTable } from "./medicines.schema";
import { stocksTable } from "./stocks.schema";
import { ordersTable } from "./orders.schema";
export const reservationsTable = pgTable("reservations", {
    id: uuid().defaultRandom().primaryKey(),
    pharmacy_id: uuid("pharmacy_id").references(() => pharmaciesTable.id),
    medicine_id: uuid("medicine_id").references(() => medicinesTable.id),
    batch_id: uuid("batch_id").references(() => stocksTable.id),
    reservation_quantity: integer("reservation_quantity").notNull().default(0),
    status: varchar("status", { length: 32 }).notNull().default("reserved"), //reserved, committed, completed, released, expired
    orderId: uuid("order_id").references(() => ordersTable.id),
    idempotency_key: varchar("idempotency_key", { length: 128 }).default(""),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});
