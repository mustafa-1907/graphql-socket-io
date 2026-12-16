import type { Socket } from 'socket.io';
import { getUserIdFromToken } from '../app/auth/utils/token';

export const socketAuth = (socket: Socket, next: (err?: Error) => void) => {
    const token = socket.handshake.auth?.token;
    const userId = typeof token === 'string' ? getUserIdFromToken(token) : null;

    if (!userId) {
        return next(new Error('Unauthorized'));
    }
    socket.data.userId = userId;
    next();
};
