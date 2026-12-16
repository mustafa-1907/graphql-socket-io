import { Router } from 'express';
import { postController, PostController } from './controller/post.controller';
import { authenticate } from '../../lib/middlewares/authenticate';

export class PostRouter {
    private postController: PostController;
    private router: Router;
    constructor() {
        this.router = Router();
        this.postController = postController;
        this.initializeRoutes();
    }

    private initializeRoutes(): void {
        // every post endpoint needs a logged-in user
        this.router.use(authenticate);

        this.router.post('/', this.postController.createPost);
        this.router.get('/', this.postController.getMyPosts);
        this.router.get('/:id', this.postController.getPost);
        this.router.patch('/:id', this.postController.updatePost);
        this.router.delete('/:id', this.postController.deletePost);
    }

    getRouter(): Router {
        return this.router;
    }
}

export const postRouter = new PostRouter().getRouter();
