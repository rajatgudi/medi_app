import {createInsertSchema} from "drizzle-zod";
import {usersTable} from "../../db/schema/users.schema";
import {z} from "zod";

const userRegisterSchema = createInsertSchema(usersTable)
export const registerSchema = userRegisterSchema.extend({
    email: z.email("is invalid"),
    password: z.string("password required").min(8, "must be at least 8 characters long")
        .max(128, "must be at most 128 characters long")
        .refine((v) => /[A-Z]/.test(v), {
            message: "must contain at least one uppercase letter",
        })
        .refine((v) => /[a-z]/.test(v), {
            message: "must contain at least one lowercase letter",
        })
        .refine((v) => /\d/.test(v), {
            message: "must contain at least one number",
        })
        .refine(
            (v) => /[!@#$%^&*()_\-+[\]{};':"\\|,.<>/?`~]/.test(v),
            {message: "must contain at least one special character"}
        ),
    name: z.string().min(3, "must be at least 3 characters"),
    phone: z.string().optional(),
})

export const userLoginSchema = z.object({
    email: z.email("invalid email address"),
    password: z.string().min(5, "must be at least 8 characters long")
})

// Verify email (token)
export const verifyEmailSchema = z.object({
    token: z.string().min(1),
});

// Forgot password: only email (validate format)
export const forgotPasswordSchema = z.object({
    email: z.email(),
});

// Reset password: token + newPassword
export const resetPasswordSchema = z.object({
    token: z.string().min(1),
    newPassword: z.string().min(8),
});

//Refresh Token
export const refreshTokenSchema = z.object({
    refreshToken: z.string().min(1),
})

export const logoutSchema = z.object({
    refreshToken: z.string().min(1),
})