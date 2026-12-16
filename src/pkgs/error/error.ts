export class AppError extends Error {
    statusCode;
    isOperational;
    constructor(message : string ,statusCode : number,isOperational = true) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = isOperational;
    }
}