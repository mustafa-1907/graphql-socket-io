import type { GraphQLContext } from '../context';
import { requireAuth } from '../context';
import { validateData } from '../../lib/validation/validation';
import { objectIdDto } from '../../lib/validation/objectId';
import { profileNotFound } from '../../app/user/error/user.errors';

const loadUser = async (ctx: GraphQLContext, id: string) => {
    const user = await ctx.loaders.user(id);
    if (!user) throw profileNotFound;
    return user;
};

export const userResolvers = {
    Query: {
        me: async (_: unknown, __: unknown, ctx: GraphQLContext) => {
            const userId = requireAuth(ctx);
            return loadUser(ctx, userId);
        },
        user: async (_: unknown, args: { id: string }, ctx: GraphQLContext) => {
            requireAuth(ctx);
            const id = validateData(objectIdDto, args.id);
            return loadUser(ctx, id);
        },
    },
    User: {
        email: (user: any, _: unknown, ctx: GraphQLContext) => {
            return ctx.userId === user.id ? user.email : null;
        },
    },
};
