import { Router } from 'express';
import { commentController, CommentController } from './controller/comment.controller';
import { authenticate } from '../../lib/middlewares/authenticate';

// /posts/:postId/comments  -> create + list comments of a post
export class PostCommentRouter {
    private commentController: CommentController;
    private router: Router;
    constructor() {
        // mergeParams to read :postId from the parent path
        this.router = Router({ mergeParams: true });
        this.commentController = commentController;
        this.initializeRoutes();
    }

    private initializeRoutes(): void {
        this.router.use(authenticate);

        this.router.post('/', this.commentController.createComment);
        this.router.get('/', this.commentController.getPostComments);
    }

    getRouter(): Router {
        return this.router;
    }
}

// /comments/:id  -> single comment operations
export class CommentRouter {
    private commentController: CommentController;
    private router: Router;
    constructor() {
        this.router = Router();
        this.commentController = commentController;
        this.initializeRoutes();
    }

    private initializeRoutes(): void {
        this.router.use(authenticate);

        this.router.get('/:id', this.commentController.getComment);
        this.router.patch('/:id', this.commentController.updateComment);
        this.router.delete('/:id', this.commentController.deleteComment);
    }

    getRouter(): Router {
        return this.router;
    }
}

export const postCommentRouter = new PostCommentRouter().getRouter();
export const commentRouter = new CommentRouter().getRouter();
