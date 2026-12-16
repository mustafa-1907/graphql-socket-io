import type { Server, Socket } from 'socket.io';
import { validateData } from '../../lib/validation/validation';
import { AppError } from '../../pkgs/error/error';
import { messageService } from '../../app/message/services/message.service';
import { sendMessageDto, typingDto } from '../../app/message/dto/message.dto';

type Ack = (response: { success: boolean; message?: string; data?: unknown }) => void;

export const registerChatHandlers = (io: Server, socket: Socket) => {
    const senderId: string = socket.data.userId;

    socket.on('send_message', async (payload: unknown, ack?: Ack) => {
        try {
            const data = validateData(sendMessageDto, payload);
            const message = await messageService.sendMessage(senderId, data);
            const savedMessage = message.toJSON();

            io.to(`user:${data.receiverId}`).emit('new_message', savedMessage);

            if (typeof ack === 'function') ack({ success: true, data: savedMessage });
        } catch (error) {
            const errMessage = error instanceof AppError ? error.message : 'Something went wrong';
            if (typeof ack === 'function') ack({ success: false, message: errMessage });
        }
    });

    socket.on('typing', (payload: unknown) => {
        const result = typingDto.safeParse(payload);
        if (!result.success) return;

        io.to(`user:${result.data.receiverId}`).emit('user_typing', {
            userId: senderId,
            isTyping: result.data.isTyping,
        });
    });
};
