import {z} from 'zod'
import {NextFunction, Request, Response} from 'express'
import {HttpError} from './error.middleware'

export function validateSchema(schema: z.ZodObject<any, any>) {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            schema.parse(req.body)
            next()
        } catch (error) {
            if (error instanceof z.ZodError) {
                console.log('error', error)

                const errorMessages = error.issues.map(issue => ({
                    message: `${issue.path.join('.')} ${issue.message}`
                }))
                return next(new HttpError(400, 'Invalid data', errorMessages))
            }
            return next(error)
        }
    }
}