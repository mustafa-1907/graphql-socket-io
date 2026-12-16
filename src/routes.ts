import { Router } from 'express';
import { authRouter } from './app/auth/auth.route';
import { postRouter } from './app/post/post.route';
import { postCommentRouter, commentRouter } from './app/comment/comment.route';
export const appRouter = Router();
appRouter.use('/auth', authRouter)
appRouter.use('/posts', postRouter)
appRouter.use('/posts/:postId/comments', postCommentRouter)
appRouter.use('/comments', commentRouter)
