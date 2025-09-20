import { integer, numeric, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { usersTable } from "./users.schema";
import { pharmaciesTable } from "./pharmacies.schema";
import { medicinesTable } from "./medicines.schema";
export const cartTable = pgTable("cart", {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").notNull().references(() => usersTable.id),
    pharmacy_id: uuid("pharmacy_id").notNull().references(() => pharmaciesTable.id, { onDelete: "cascade" }),
    status: text("status").default("active"), //active, converted_to_order, cancelled
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});
export const cartItemsTable = pgTable("cart_items", {
    id: uuid("id").defaultRandom().primaryKey(),
    cart_id: uuid("cart_id").notNull().references(() => cartTable.id, { onDelete: "cascade" }),
    medicine_id: uuid("medicine_id").notNull().references(() => medicinesTable.id, { onDelete: "restrict" }),
    quantity: integer("quantity").notNull().default(0),
    unit_price: numeric("unit_price", { precision: 12, scale: 2 }).notNull(),
    batch_number: text("batch_number").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});
