import {integer, numeric, pgTable, timestamp, uuid, varchar} from "drizzle-orm/pg-core";
import {usersTable} from "./users.schema";
import {pharmaciesTable} from "./pharmacies.schema";
import {medicinesTable} from "./medicines.schema";

export const ordersTable = pgTable("orders", {
        id: uuid().defaultRandom().primaryKey(),
        user_id: uuid("user_id").references(() => usersTable.id),
        pharmacy_id: uuid("pharmacy_id").references(() => pharmaciesTable.id),
        medicines_id: uuid("medicines_id").references(() => medicinesTable.id),
        total_amount: numeric("total_amount", {precision: 12, scale: 2}).notNull(),
        status: varchar("status", {length: 32}).notNull().default("created"), // created, reserved, payment_pending, paid, accepted, packed, out_for_delivery, delivered, completed, refunded, canceled, returned
        payment_status: varchar("payment_status", {length: 32}).default("pending"),

        createdAt: timestamp("created_at", {withTimezone: true}).defaultNow().notNull(),
    }
)

//order items ont to many relationship
export const orderItemsTable = pgTable("order_items", {
    id: uuid().defaultRandom().primaryKey(),
    order_id: uuid("order_id").references(() => ordersTable.id, {onDelete: "cascade"}),
    medicine_id: uuid("medicine_id").references(() => medicinesTable.id, {onDelete: "restrict"}),
    quantity: integer("quantity").notNull().default(0),
    price: numeric("price", {precision: 12, scale: 2}).notNull(),
    batch_number: varchar("batch_number", {length: 128}).notNull(),

    createdAt: timestamp("created_at", {withTimezone: true}).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", {withTimezone: true}).defaultNow().notNull(),

})