import { Request, Response, NextFunction } from "express";

export const errorMiddleware = (error: any, req: Request, res: Response, next: NextFunction) => {
    let statusCode = error.statusCode || 500;
    let message = error.message || "Internal Server Error";

    if (error.code === 11000) {
        statusCode = 409;
        message = "Email already exists";
    }

    if (error.name === "ValidationError") {
        statusCode = 400;
        message = Object.values(error.errors)
            .map((val: any) => val.message)
            .join(", ");
    }

    if (error.name === "CastError") {
        statusCode = 400;
        message = `Resource not found. Invalid: ${error.path}`;
    }

    res.status(statusCode).json({
        message: message,
        stack: process.env.NODE_ENV === "production" ? null : error.stack,
    });
};
