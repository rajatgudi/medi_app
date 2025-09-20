import { NextFunction, Request, Response } from "express";

export class HttpError extends Error {
  status: number;
  details?: any;
  constructor(status: number, message: string, details?: any) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

export const asyncHandler = <T extends (req: Request, res: Response, next: NextFunction) => any>(
  fn: T
) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  const isProd = process.env.NODE_ENV === "production";
  const status = err?.status && Number.isInteger(err.status) ? err.status : 500;
  const message = err?.message || "Internal Server Error";
  const payload: any = {
    success: false,
    message,
  };
  if (err?.details) payload.details = err.details;
  if (!isProd && err?.stack) payload.stack = err.stack;

  // Optionally log error here
  if (!isProd) {
    // eslint-disable-next-line no-console
    console.error("[Error]", { message, status, err });
  }

  return res.status(status).json(payload);
}
