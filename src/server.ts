import express from 'express';
import cors from 'cors'
import passport from 'passport'
import './middlewares/passport.middleware'
import authRouter from "./services/auth/auth.routes"
import {errorHandler, HttpError} from './middlewares/error.middleware'
import pharmacyRouter from "./services/catalog/pharmacy.routes";
import medicineRouter from "./services/catalog/medicines.route";

const app = express();

const BODY_LIMIT: any = process.env.JSON_BODY_LIMIT || '1mb';
app.use(express.json({limit: BODY_LIMIT}));
app.use(express.urlencoded({extended: false, limit: BODY_LIMIT}));
app.use(cors())

// Initialize Passport (no sessions)
app.use(passport.initialize())

app.get('/', async (req, res) => {
    res.send('Hello World!');
})
const BASE_URL = '/api/v1'
app.use(`${BASE_URL}/auth`, authRouter)
app.use(`${BASE_URL}`, pharmacyRouter)
app.use(`${BASE_URL}`, medicineRouter)

// 404 handler to forward to error handler
app.use((req, res, next) => {
    next(new HttpError(404, 'Not Found'))
})

// Global error handler
app.use(errorHandler)


export default app;

