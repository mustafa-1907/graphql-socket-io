import type { GraphQLContext } from '../context';
import { requireAuth } from '../context';
import { validateData } from '../../lib/validation/validation';
import { objectIdDto } from '../../lib/validation/objectId';
import { createCommentDto, updateCommentDto } from '../../app/comment/dto/comment.dto';
import { commentService } from '../../app/comment/services/comment.service';
import { postService } from '../../app/post/services/post.service';

export const commentResolvers = {
    Query: {
        postComments: async (_: unknown, args: { postId: string }, ctx: GraphQLContext) => {
            requireAuth(ctx);
            const postId = validateData(objectIdDto, args.postId);
            return commentService.getPostComments(postId);
        },
        comment: async (_: unknown, args: { id: string }, ctx: GraphQLContext) => {
            requireAuth(ctx);
            const id = validateData(objectIdDto, args.id);
            return commentService.getCommentById(id);
        },
    },

    Mutation: {
        createComment: async (_: unknown, args: { input: { postId: string; content: string } }, ctx: GraphQLContext) => {
            const userId = requireAuth(ctx);
            const postId = validateData(objectIdDto, args.input.postId);
            const data = validateData(createCommentDto, { content: args.input.content });
            return commentService.createComment(userId, postId, data);
        },
        updateComment: async (_: unknown, args: { id: string; input: unknown }, ctx: GraphQLContext) => {
            const userId = requireAuth(ctx);
            const id = validateData(objectIdDto, args.id);
            const data = validateData(updateCommentDto, args.input);
            return commentService.updateComment(userId, id, data);
        },
        deleteComment: async (_: unknown, args: { id: string }, ctx: GraphQLContext) => {
            const userId = requireAuth(ctx);
            const id = validateData(objectIdDto, args.id);
            await commentService.deleteComment(userId, id);
            return true;
        },
    },

    // nested fields
    Comment: {
        author: (comment: any, _: unknown, ctx: GraphQLContext) => ctx.loaders.user(comment.author.toString()),
        post: (comment: any) => postService.getPostById(comment.post.toString()),
    },
};
