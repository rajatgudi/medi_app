import { db } from "../../db";
import { emailVerificationsTable, usersTable } from "../../db/schema/users.schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { daysFromNow, generateToken } from "../../utils";
import config from "../../config";
export const register = async (req, res) => {
    const { email, password, name, phone } = req.body;
    console.log(req.body);
    const existingUser = await db.select().from(usersTable).where(eq(usersTable.email, email)).limit(1);
    console.log(existingUser);
    if (existingUser?.length)
        return res.status(409).json({ message: "User already exists" });
    const passwordHash = await bcrypt.hash(password, 10);
    const result = await db.transaction(async (trx) => {
        try {
            const [registeredUser] = await trx.insert(usersTable).values({
                email,
                password_hash: passwordHash,
                name, phone
            }).returning();
            if (registeredUser) {
                const token = generateToken();
                const expiresAt = daysFromNow(1);
                await trx.insert(emailVerificationsTable).values({
                    userId: registeredUser.id.toString(),
                    token: token,
                    expiresAt: expiresAt
                });
                const verificationUrl = `${config.frontend}/verify-email?token=${token}`;
                console.log(verificationUrl);
                return res.status(201).json({
                    message: "User Created Successfully! Please verify your email",
                    data: registeredUser
                });
            }
        }
        catch (err) {
            console.log('err', err);
            trx.rollback();
            return res.status(500).json({ error: err, message: "Something went wrong!" });
        }
    });
    return res.status(200).json({ message: "User Created Successfully!", data: result });
};
export const login = async (req, res) => {
    const user = req.user;
    if (!user)
        return res.status(401).json({ message: "unauthorized", success: false });
    console.log('user', user);
};
