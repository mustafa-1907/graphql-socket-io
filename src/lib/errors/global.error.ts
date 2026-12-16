import type { Request, Response, NextFunction } from 'express'
import { AppError } from '../../pkgs/error/error'
export const globalErrorHandler = (err: unknown, req: Request, res: Response, next: NextFunction) => {

    console.log(err)

    if (err instanceof AppError) {
        return res.status(err.statusCode).json({
            message: err.message,
            success: false,
        })
    }
    if (
        typeof err === 'object' &&
        err !== null &&
        'code' in err &&
        err.code === 11000
    ) {
        return res.status(409).json({
            message: 'Duplicate field value',
            success: false,
        });
    }
    return res.status(500).json({
        message: "Something went wrong",
        success: false
    })
}