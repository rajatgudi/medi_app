import { numeric, pgTable, uuid, varchar } from "drizzle-orm/pg-core";
import { timestamp } from "drizzle-orm/pg-core/index";
import { ordersTable } from "./orders.schema";
import { usersTable } from "./users.schema";
export const deliveries = pgTable("deliveries", {
    id: uuid("id").defaultRandom().primaryKey(),
    order_id: uuid("order_id").references(() => ordersTable.id),
    rider_id: uuid("rider_id").references(() => usersTable.id),
    status: varchar("status", { length: 32 }).default("created"), // created, assigned, picked_up, out_for_delivery, delivered, failed
    current_lat: numeric("current_lat", { precision: 10, scale: 6 }),
    current_long: numeric("current_long", { precision: 10, scale: 6 }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    completed_at: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
    started_at: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
    eta: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});
