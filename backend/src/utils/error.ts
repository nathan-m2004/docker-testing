export class AppError extends Error {
    statusCode: number;
    status: string;
    isOperational: boolean;

    constructor(message: string, statusCode: number) {
        super(message);
        this.statusCode = statusCode;
        this.status = `${statusCode}`.startsWith("4") ? "fail" : "error";
        // Marks this error as a known/expected error (vs a programming bug)
        this.isOperational = true;

        Error.captureStackTrace(this, this.constructor);
    }
}
