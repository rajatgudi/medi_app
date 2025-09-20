import express from "express";
import { validateSchema } from "../../middlewares/validation.middleware";
import { registerSchema, userLoginSchema } from "./auth.validate";
import { login, register } from "./auth.controller";
import passport from "passport";
const authRouter = express.Router();
authRouter.post("/register", validateSchema(registerSchema), register);
authRouter.post("/login", validateSchema(userLoginSchema), (req, res, next) => {
    passport.authenticate("local", { session: false }, (err, user, info) => {
        if (err)
            return next(err);
        if (!user)
            return res.status(401).json({ error: info?.message ?? "Unauthorized" });
        // attach user to req and call controller to issue tokens
        req.user = user;
        console.log('user', user);
        return login(req, res);
    })(req, res, next);
});
// authRouter.post("/forget-password")
// authRouter.post("/reset-password")
// authRouter.post("/refresh-token")
// authRouter.post("/verify-email")
export default authRouter;
