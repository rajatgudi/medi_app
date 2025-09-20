import {NextFunction, Request, Response} from "express"
import {db} from "../../db";
import {emailVerificationsTable, refreshTokensTable, usersTable} from "../../db/schema/users.schema";
import {eq} from "drizzle-orm";
import bcrypt from "bcryptjs"
import {daysFromNow, generateToken} from "../../utils";
import config from "../../config";
import {signAccessToken} from "../../utils/jwt.utils";
import {HttpError} from "../../middlewares/error.middleware";

const REFRESH_TOKEN_EXPIRES_DAYS = Number(process.env.REFRESH_TOKEN_EXPIRES_DAYS ?? 7);
export const register = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const {email, password, name, phone, role} = req.body

        const existingUser = await db.select().from(usersTable).where(eq(usersTable.email, email)).limit(1)
        if (existingUser?.length) return next(new HttpError(409, "User already exists"))

        const passwordHash = await bcrypt.hash(password, 10)
        const registeredUser = await db.transaction(async (trx) => {
            const [user] = await trx.insert(usersTable).values({
                email,
                password_hash: passwordHash,
                name,
                phone, role
            }).returning()

            if (!user) throw new Error("Failed to create user")

            const token = generateToken()
            const expiresAt = daysFromNow(1)
            await trx.insert(emailVerificationsTable).values({
                userId: user.id.toString(),
                token: token,
                expiresAt: expiresAt
            })

            const verificationUrl = `${config.frontend}/verify-email?token=${token}`
            console.log(verificationUrl)

            // Return plain data from the transaction (not an Express Response)
            return user
        })

        return res.status(201).json({
            message: "User Created Successfully! Please verify your email",
            data: registeredUser
        })
    } catch (err: any) {
        console.log('register error', err)
        return next(err)
    }
}

export const login = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const user = (req as any).user
        if (!user) return next(new HttpError(401, "Unauthorized"))
        // TODO: Issue access/refresh tokens here; for now return sanitized user info
        const {password_hash, ...safeUser} = user || {}
        //sign tokens
        const accessToken = signAccessToken({id: user.id, role: user.role, email: user.email})
        const refreshToken = generateToken()
        const expiresAt = daysFromNow(REFRESH_TOKEN_EXPIRES_DAYS)

        await db.insert(refreshTokensTable).values({
            userId:
            user.id,
            token:
            refreshToken,
            expiresAt:
            expiresAt,

        })
        console.log('safeUser', safeUser)

        delete (safeUser as any).password
        return res.status(200).json({
            message: "Login Successfully!",
            user: {...safeUser},
            accessToken,
            refreshToken: refreshToken,

        })
    } catch (err) {
        return next(err)
    }
}
