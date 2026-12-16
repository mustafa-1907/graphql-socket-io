import type { GraphQLContext } from '../context';
import { requireAuth } from '../context';
import { validateData } from '../../lib/validation/validation';
import { chatHistoryDto } from '../../app/message/dto/message.dto';
import { messageService } from '../../app/message/services/message.service';

export const messageResolvers = {
    Query: {
        messages: async (
            _: unknown,
            args: { withUserId: string; limit?: number | null; before?: Date | null },
            ctx: GraphQLContext
        ) => {
            const userId = requireAuth(ctx);
            const data = validateData(chatHistoryDto, {
                withUserId: args.withUserId,
                limit: args.limit ?? undefined,
                before: args.before ?? undefined,
            });
            return messageService.getConversation(userId, data);
        },
    },

    // nested fields
    Message: {
        sender: (message: any, _: unknown, ctx: GraphQLContext) => ctx.loaders.user(message.sender.toString()),
        receiver: (message: any, _: unknown, ctx: GraphQLContext) => ctx.loaders.user(message.receiver.toString()),
    },
};
