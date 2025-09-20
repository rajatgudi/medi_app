import {boolean, jsonb, pgTable, text, timestamp, uuid, varchar,} from "drizzle-orm/pg-core";
import {usersTable} from "./users.schema";


export const medicinesTable = pgTable("medicines", {
    id: uuid().defaultRandom().primaryKey(),
    user_id: uuid("user_id").references(() => usersTable.id),
    sku: varchar("sku", {length: 128}).notNull().unique(), //stock keeping unit PARA500-TAB-10, 500 mg Paracetamol tablet in a pack of 10
    name: varchar("name", {length: 100}).notNull(),
    description: varchar("description", {length: 255}).notNull(),
    brand: varchar("brand", {length: 255}).notNull(),
    category: varchar("category", {length: 255}).notNull(),
    price: varchar("price", {length: 255}).notNull(), //price per tablet
    composition: text("composition"),
    image: varchar("image", {length: 255}).default(""),
    is_prescription_required: boolean("is_prescription_required").default(false).notNull(),
    is_active: boolean("is_active").default(true).notNull(),

    createdAt: timestamp("created_at", {withTimezone: true}).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", {withTimezone: true}).defaultNow().notNull(),
})

export const medicineUsagesTable = pgTable("medicine_usages", {
    id: uuid().defaultRandom().primaryKey(),
    medicine_id: uuid("medicine_id").references(() => medicinesTable.id),
    uses: jsonb("uses"),
    overdose: jsonb("overdose"),
    side_effects: jsonb("side_effects"),
    precautions: jsonb("precautions"),
    chemical_composition: jsonb("chemical_composition"),

    createdAt: timestamp("created_at", {withTimezone: true}).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", {withTimezone: true}).defaultNow().notNull(),
})