import type { NextFunction, Request, Response } from "express";
import { ApplicationException } from "../exceptions";
import { ZodError } from "zod";

export const errorHandler = (err: ApplicationException, req: Request, res: Response, next: NextFunction) => {
    let status = err.status || 500
    if (err instanceof ZodError) {
        err.message = JSON.parse(err.message);
        status = 400
    }

    res.status(status).json({
        message: err.message || "internal server error",
        ...(process.env['NODE_ENV'] === "production" ? {} : { stack: err.stack }),
    });
};
