import type { Server, Socket } from 'socket.io';

const onlineUsers = new Map<string, number>();

export const registerPresenceHandlers = (io: Server, socket: Socket) => {
    const userId: string = socket.data.userId;

    const connections = (onlineUsers.get(userId) ?? 0) + 1;
    onlineUsers.set(userId, connections);

    if (connections === 1) {
        socket.broadcast.emit('user_online', { userId });
    }

    socket.on('disconnect', () => {
        const left = (onlineUsers.get(userId) ?? 1) - 1;
        if (left > 0) {
            onlineUsers.set(userId, left);
            return;
        }
        onlineUsers.delete(userId);
        io.emit('user_offline', { userId, lastSeen: new Date().toISOString() });
    });
};
