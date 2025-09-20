import passport from "passport";
import { db } from "../db";
import { usersTable } from "../db/schema/users.schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
passport.serializeUser((user, done) => {
    console.log('serialized user', user);
    done(null, user);
});
passport.deserializeUser(async (id, done) => {
    try {
        // @ts-ignore
        const [user] = await db.select().from(usersTable).where(eq(usersTable.id, id)).limit(1);
        console.log('deserialized user', user);
        done(null, user ?? null);
    }
    catch (e) {
        done(e);
    }
});
// @ts-ignore
passport.use(new LocalStrategy({
    userNameField: "email",
    passwordField: "password_hash",
    session: false
}, async (email, password, done) => {
    try {
        console.log(email, password);
        const [user] = await db.select().from(usersTable).where(eq(usersTable.email, email)).limit(1);
        if (!user)
            return done(null, false, { message: "Incorrect email or password" });
        if (!user.password_hash)
            return done(null, false, { message: "Password not set, use social logins" });
        const ok = await bcrypt.compare(password, user.password_hash);
        if (!ok)
            return done(null, false, { message: "Incorrect password!" });
        return done(null, user);
    }
    catch (err) {
        console.log('error', err);
        return done(err);
    }
}));
