import express from "express";
import {validateSchema} from "../../middlewares/validation.middleware";
import {registerSchema, userLoginSchema} from "./auth.validate";
import {login, register} from "./auth.controller";
import passport from "passport";
import {authenticateUser, authorizedRoles} from "../../middlewares/verify.middleware";
import {allowedRoles} from "../../constants";
import {asyncHandler, HttpError} from "../../middlewares/error.middleware";

const authRouter = express.Router();

authRouter.post("/register", validateSchema(registerSchema), asyncHandler(register))
authRouter.post("/login", validateSchema(userLoginSchema), (req, res, next) => {
    passport.authenticate("local", {session: false},

        (err: any, user: any, info: any) => {
            if (err) return next(err);
            if (!user) return next(new HttpError(401, info?.message ?? "Unauthorized"));
            // attach user to req and call controller to issue tokens
            (req as any).user = user;
            console.log('user', user)

            return asyncHandler(login)(req, res, next);
        })(req, res, next);
})

authRouter.get("/profile", authenticateUser, (req, res) => {
    const user = (req as any)?.user
    if (!user) {
        return res.status(401).json({message: "Unauthorized", success: false})
    }
    return res.json({message: "Welcome", data: user})
})
authRouter.get("/profile-admin", authenticateUser, authorizedRoles([allowedRoles.admin, allowedRoles.all]), (req, res) => {
    const user = (req as any)?.user
    if (!user) {
        return res.status(401).json({message: "Unauthorized", success: false})
    }

    return res.json({message: "Welcome", data: user, role: user?.role})
})
authRouter.get("/profile-customer", authenticateUser, authorizedRoles([allowedRoles.customer],), (req, res) => {
    const user = (req as any)?.user
    if (!user) {
        return res.status(401).json({message: "Unauthorized", success: false})
    }

    return res.json({message: "Welcome", data: user, role: user?.role})
})
authRouter.get("/profile-rider", authenticateUser, authorizedRoles([allowedRoles.rider],), (req, res) => {
    const user = (req as any)?.user
    if (!user) {
        return res.status(401).json({message: "Unauthorized", success: false})
    }

    return res.json({message: "Welcome", data: user, role: user?.role})
})
authRouter.get("/profile-owner", authenticateUser, authorizedRoles([allowedRoles.all,],), (req, res) => {
    const user = (req as any)?.user
    if (!user) {
        return res.status(401).json({message: "Unauthorized", success: false})
    }

    return res.json({message: "Welcome", data: user, role: user?.role})
})


// authRouter.post("/forget-password")
// authRouter.post("/reset-password")
// authRouter.post("/refresh-token")
// authRouter.post("/verify-email")


export default authRouter;