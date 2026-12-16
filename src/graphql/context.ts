import type { Request } from 'express';
import { getUserIdFromToken } from '../app/auth/utils/token';
import { userRepository } from '../app/user/repository/user.repository';
import { loginError } from '../lib/errors/errors';

export interface GraphQLContext extends Record<PropertyKey, unknown>{
    // null = not logged in
    userId: string | null;
    loaders: {
        user: (id: string) => Promise<any>;
    };
}

const createLoaders = (): GraphQLContext['loaders'] => {
    const userCache = new Map<string, Promise<any>>();
    return {
        user: (id: string) => {
            if (!userCache.has(id)) {
                userCache.set(id, userRepository.findUserById(id));
            }
            return userCache.get(id)!;
        },
    };
};

export const buildContext = async ({ req }: { req: Request }): Promise<GraphQLContext> => {
    const authHeader = req.headers.authorization;
    const bearerToken = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : undefined;
    const token = req.cookies?.access_token ?? bearerToken;

    return {
        userId: getUserIdFromToken(token),
        loaders: createLoaders(),
    };
};

export const requireAuth = (ctx: GraphQLContext): string => {
    if (!ctx.userId) {
        throw loginError;
    }
    return ctx.userId;
};
