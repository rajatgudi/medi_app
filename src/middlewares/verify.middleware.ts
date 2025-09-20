import {NextFunction, Request, Response} from "express"
import jwt from "jsonwebtoken";
import config from "../config";
import {allowedRoles} from "../constants";
import {HttpError} from "./error.middleware";
//middleware to verify authorized users and authorizations
export const authenticateUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const authHeader = req.headers["authorization"]
        if (!authHeader) return next(new HttpError(401, "No token provided, Unauthorized!"))

        const token = authHeader.split(' ')[1]
        if (!token) return next(new HttpError(401, "Invalid token!"))

            ;
        (req as any).user = jwt.verify(token, config.secret) as any //attach user info to request
        return next()
    } catch (err) {
        return next(new HttpError(403, "Invalid or expired token"))
    }
}

//middleware to check roles
export function authorizedRoles(roles: string[]) {

    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            const user = (req as any).user
            console.log('user', user)

            if (!user) return next(new HttpError(401, "Unauthorized"))
            console.log('allowedRoles', roles)

            //assigning all roles
            if (roles.includes(allowedRoles.all)) {
                return next()
            }
            if (!roles.includes(user.role)) {
                return next(new HttpError(403, "Forbidden access!"))
            }
            return next()
        } catch (err) {
            return next(err)
        }
    }
}

