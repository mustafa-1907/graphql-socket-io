import type { Request, Response, NextFunction } from 'express';
import { loginError } from '../errors/errors';
import { verifyToken } from '../../app/auth/utils/token';
export const authenticate = (req: Request, res: Response, next: NextFunction) => {
    const token = req.cookies.access_token;
    if (!token) throw loginError;
    try {
        const tokenVaild = verifyToken(token);
        req.user = tokenVaild;
    }
    catch {
        throw loginError
    }
    next()
}