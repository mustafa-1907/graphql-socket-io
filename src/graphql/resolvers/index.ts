import { DateTimeScalar } from './scalars';
import { userResolvers } from './user.resolvers';
import { postResolvers } from './post.resolvers';
import { commentResolvers } from './comment.resolvers';
import { messageResolvers } from './message.resolvers';

export const resolvers = {
    DateTime: DateTimeScalar,
    Query: {
        ...userResolvers.Query,
        ...postResolvers.Query,
        ...commentResolvers.Query,
        ...messageResolvers.Query,
    },
    Mutation: {
        ...postResolvers.Mutation,
        ...commentResolvers.Mutation,
    },
    User: userResolvers.User,
    Post: postResolvers.Post,
    Comment: commentResolvers.Comment,
    Message: messageResolvers.Message,
};
