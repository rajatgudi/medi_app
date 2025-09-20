import { boolean, pgTable, serial, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
//this is the table that will store all the users in the database.
// when logged in by Google or GitHub, we will store the user's email,provider id and provider (name,profile_picture if available) in the database.'
export const usersTable = pgTable("users", {
    id: uuid().defaultRandom().primaryKey(),
    email: varchar("email", { length: 255 }).notNull().unique(),
    password_hash: varchar("password_hash", { length: 255 }),
    role: varchar("role", { length: 32 }).notNull().default("customer"), //customer, pharmacy_owner, rider,admin
    provider: varchar("provider", { length: 32 }).default("local"), //local,google,GitHub
    provider_id: varchar("provider_id", { length: 255 }).default(""),
    name: varchar("name", { length: 100 }).notNull(),
    phone: varchar("phone", { length: 255 }),
    profile_picture: varchar("profile_picture", { length: 255 }).default(""),
    is_email_verified: boolean("is_email_verified").default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});
//for every user, we will have a refresh token, when a user logs in, we will generate a refresh token and store it in the database.
//when the current token expires, we will generate a new token and store it in the database.
export const refreshTokensTable = pgTable("refresh_tokens", {
    id: serial("id").primaryKey(),
    userId: uuid("user_id").notNull().references(() => usersTable.id),
    token: varchar("token", { length: 255 }).notNull().unique(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    revoked: boolean("revoked").default(false).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});
//when email is verified, we will generate a token, updates used to true and store it in the database.
// when logged in by Google / GitHub, used will be true.
export const emailVerificationsTable = pgTable("email_verifications", {
    id: serial("id").primaryKey(),
    userId: uuid("user_id").notNull().references(() => usersTable.id),
    token: varchar("token", { length: 255 }).notNull().unique(),
    used: boolean("used").default(false).notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});
//when the password is reset, we will generate a token, updates used to true and store it in the database.
//not applicable for Google / GitHub.
export const passwordResetsTable = pgTable("password_resets", {
    id: serial("id").primaryKey(),
    userId: uuid("user_id").notNull().references(() => usersTable.id),
    token: varchar("token", { length: 255 }).notNull().unique(),
    used: boolean("used").default(false).notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});
