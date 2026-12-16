import type { GraphQLContext } from '../context';
import { requireAuth } from '../context';
import { validateData } from '../../lib/validation/validation';
import { objectIdDto } from '../../lib/validation/objectId';
import { createPostDto, updatePostDto, feedDto } from '../../app/post/dto/post.dto';
import { postService } from '../../app/post/services/post.service';
import { commentRepository } from '../../app/comment/repository/comment.repository';

export const postResolvers = {
    Query: {
        myPosts: async (_: unknown, __: unknown, ctx: GraphQLContext) => {
            const userId = requireAuth(ctx);
            return postService.getMyPosts(userId);
        },
        feed: async (_: unknown, args: { limit?: number | null; page?: number | null }, ctx: GraphQLContext) => {
            requireAuth(ctx);
            const data = validateData(feedDto, {
                limit: args.limit ?? undefined,
                page: args.page ?? undefined,
            });
            return postService.getFeed(data);
        },
        post: async (_: unknown, args: { id: string }, ctx: GraphQLContext) => {
            requireAuth(ctx);
            const id = validateData(objectIdDto, args.id);
            return postService.getPostById(id);
        },
    },

    Mutation: {
        createPost: async (_: unknown, args: { input: unknown }, ctx: GraphQLContext) => {
            const userId = requireAuth(ctx);
            const data = validateData(createPostDto, args.input);
            return postService.createPost(userId, data);
        },
        updatePost: async (_: unknown, args: { id: string; input: unknown }, ctx: GraphQLContext) => {
            const userId = requireAuth(ctx);
            const id = validateData(objectIdDto, args.id);
            const data = validateData(updatePostDto, args.input);
            return postService.updatePost(userId, id, data);
        },
        deletePost: async (_: unknown, args: { id: string }, ctx: GraphQLContext) => {
            const userId = requireAuth(ctx);
            const id = validateData(objectIdDto, args.id);
            await postService.deletePost(userId, id);
            return true;
        },
    },

    // nested fields
    Post: {
        author: (post: any, _: unknown, ctx: GraphQLContext) => ctx.loaders.user(post.author.toString()),
        comments: (post: any) => commentRepository.findCommentsByPost(post.id),
        commentsCount: (post: any) => commentRepository.countCommentsByPost(post.id),
    },
};
