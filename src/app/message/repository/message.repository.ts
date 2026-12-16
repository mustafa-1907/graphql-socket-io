import { Message } from '../model/message.model'

export class MessageRepository {

    async createMessage(senderId: string, receiverId: string, content: string) {
        return await Message.create({ sender: senderId, receiver: receiverId, content })
    }

    // messages between two users (both directions), newest first
    async findConversation(userId: string, otherUserId: string, limit: number, before?: Date) {
        const filter: Record<string, unknown> = {
            $or: [
                { sender: userId, receiver: otherUserId },
                { sender: otherUserId, receiver: userId },
            ],
        }
        if (before) {
            filter.createdAt = { $lt: before }
        }
        return Message.find(filter).sort({ createdAt: -1 }).limit(limit)
    }
}

export const messageRepository = new MessageRepository()
