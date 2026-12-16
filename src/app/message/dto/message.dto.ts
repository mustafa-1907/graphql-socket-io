import { z } from 'zod'
import { objectIdDto } from '../../../lib/validation/objectId'

export const sendMessageDto = z.object({
    receiverId: objectIdDto,
    content: z.string().trim().min(1).max(2000),
})

export const chatHistoryDto = z.object({
    withUserId: objectIdDto,
    limit: z.coerce.number().int().min(1).max(100).default(50),
    before: z.coerce.date().optional(),
})

export const typingDto = z.object({
    receiverId: objectIdDto,
    isTyping: z.boolean().default(true),
})

export type SendMessageDTO = z.infer<typeof sendMessageDto>
export type ChatHistoryDTO = z.infer<typeof chatHistoryDto>
export type TypingDTO = z.infer<typeof typingDto>
