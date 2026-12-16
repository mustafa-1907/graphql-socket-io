import { messageRepository, MessageRepository } from '../repository/message.repository'
import { userRepository, UserRepository } from '../../user/repository/user.repository'
import type { SendMessageDTO, ChatHistoryDTO } from '../dto/message.dto'
import { receiverNotFound, cannotMessageYourself } from '../errors/message.errors'

export class MessageService {
    private serviceMessageRepository: MessageRepository;
    private serviceUserRepository: UserRepository;
    constructor() {
        this.serviceMessageRepository = messageRepository;
        this.serviceUserRepository = userRepository;
    }

    // Send Message (used by the socket send_message event) -> saved in MongoDB
    sendMessage = async (senderId: string, data: SendMessageDTO) => {
        if (senderId === data.receiverId) {
            throw cannotMessageYourself;
        }
        const receiver = await this.serviceUserRepository.findUserById(data.receiverId);
        if (!receiver) {
            throw receiverNotFound;
        }
        return await this.serviceMessageRepository.createMessage(senderId, data.receiverId, data.content);
    }

    // Chat History (used by the GraphQL messages query) -> oldest to newest
    getConversation = async (userId: string, data: ChatHistoryDTO) => {
        const otherUser = await this.serviceUserRepository.findUserById(data.withUserId);
        if (!otherUser) {
            throw receiverNotFound;
        }
        const messages = await this.serviceMessageRepository.findConversation(
            userId, data.withUserId, data.limit, data.before
        );
        return messages.reverse();
    }
}

export const messageService = new MessageService()
