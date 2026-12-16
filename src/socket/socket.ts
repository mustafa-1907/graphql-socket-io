import type http from 'node:http';
import { Server } from 'socket.io';
import { socketAuth } from './socket.auth';
import { registerPresenceHandlers } from './handlers/presence.handler';
import { registerChatHandlers } from './handlers/chat.handler';

export const initSocket = (httpServer: http.Server) => {
    const io = new Server(httpServer, {
        cors: { origin: true, credentials: true },
    });

    io.use(socketAuth);

    io.on('connection', (socket) => {
        const userId: string = socket.data.userId;

        // personal room: everything private for this user goes here
        socket.join(`user:${userId}`);

        registerPresenceHandlers(io, socket);
        registerChatHandlers(io, socket);
    });

    return io;
};
