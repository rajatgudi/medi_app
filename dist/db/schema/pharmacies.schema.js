import { boolean, jsonb, pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { usersTable } from "./users.schema";
export const pharmaciesTable = pgTable("pharmacies", {
    id: uuid().defaultRandom().primaryKey(),
    name: varchar("name", { length: 255 }).notNull(),
    description: varchar("description", { length: 255 }).notNull(),
    owner_user_id: uuid("owner_user_id").notNull().references(() => usersTable.id),
    address: text("address"),
    geo_point: jsonb("geo_point"),
    google_map_link: varchar("google_map_link", { length: 255 }),
    is_active: boolean("is_active").default(true).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});
