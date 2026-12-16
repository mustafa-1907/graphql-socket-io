import { createPostDto, updatePostDto, postIdParamDto } from '../dto/post.dto';
import type { CreatePostDTO, UpdatePostDTO } from '../dto/post.dto';
import { postService } from '../services/post.service';
import type { PostService } from '../services/post.service';
import type { Request, Response, NextFunction } from 'express';
import { validateData } from './../../../lib/validation/validation'

export class PostController {
    private controllerPostService: PostService;
    constructor() {
        this.controllerPostService = postService;
    }

    createPost = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const data: CreatePostDTO = validateData(createPostDto, req.body);
            const post = await this.controllerPostService.createPost(req.user!.sub, data);
            res.status(201).json({
                message: "Post Created Successfully",
                success: true,
                data: post
            })
        } catch (error) {
            next(error)
        }
    }

    getMyPosts = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const posts = await this.controllerPostService.getMyPosts(req.user!.sub);
            res.status(200).json({
                message: "Posts Retrieved Successfully",
                success: true,
                data: posts
            })
        } catch (error) {
            next(error)
        }
    }

    getPost = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { id } = validateData(postIdParamDto, req.params);
            const post = await this.controllerPostService.getPostById(id);
            res.status(200).json({
                message: "Post Retrieved Successfully",
                success: true,
                data: post
            })
        } catch (error) {
            next(error)
        }
    }

    updatePost = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { id } = validateData(postIdParamDto, req.params);
            const data: UpdatePostDTO = validateData(updatePostDto, req.body);
            const post = await this.controllerPostService.updatePost(req.user!.sub, id, data);
            res.status(200).json({
                message: "Post Updated Successfully",
                success: true,
                data: post
            })
        } catch (error) {
            next(error)
        }
    }

    deletePost = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { id } = validateData(postIdParamDto, req.params);
            await this.controllerPostService.deletePost(req.user!.sub, id);
            res.status(200).json({
                message: "Post Deleted Successfully",
                success: true,
            })
        } catch (error) {
            next(error)
        }
    }
}

export const postController = new PostController()
