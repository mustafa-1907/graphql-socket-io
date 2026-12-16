import { createCommentDto, updateCommentDto, commentIdParamDto, postIdParamDto } from '../dto/comment.dto';
import type { CreateCommentDTO, UpdateCommentDTO } from '../dto/comment.dto';
import { commentService } from '../services/comment.service';
import type { CommentService } from '../services/comment.service';
import type { Request, Response, NextFunction } from 'express';
import { validateData } from './../../../lib/validation/validation'

export class CommentController {
    private controllerCommentService: CommentService;
    constructor() {
        this.controllerCommentService = commentService;
    }

    createComment = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { postId } = validateData(postIdParamDto, req.params);
            const data: CreateCommentDTO = validateData(createCommentDto, req.body);
            const comment = await this.controllerCommentService.createComment(req.user!.sub, postId, data);
            res.status(201).json({
                message: "Comment Created Successfully",
                success: true,
                data: comment
            })
        } catch (error) {
            next(error)
        }
    }

    getPostComments = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { postId } = validateData(postIdParamDto, req.params);
            const comments = await this.controllerCommentService.getPostComments(postId);
            res.status(200).json({
                message: "Comments Retrieved Successfully",
                success: true,
                data: comments
            })
        } catch (error) {
            next(error)
        }
    }

    getComment = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { id } = validateData(commentIdParamDto, req.params);
            const comment = await this.controllerCommentService.getCommentById(id);
            res.status(200).json({
                message: "Comment Retrieved Successfully",
                success: true,
                data: comment
            })
        } catch (error) {
            next(error)
        }
    }

    updateComment = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { id } = validateData(commentIdParamDto, req.params);
            const data: UpdateCommentDTO = validateData(updateCommentDto, req.body);
            const comment = await this.controllerCommentService.updateComment(req.user!.sub, id, data);
            res.status(200).json({
                message: "Comment Updated Successfully",
                success: true,
                data: comment
            })
        } catch (error) {
            next(error)
        }
    }

    deleteComment = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { id } = validateData(commentIdParamDto, req.params);
            await this.controllerCommentService.deleteComment(req.user!.sub, id);
            res.status(200).json({
                message: "Comment Deleted Successfully",
                success: true,
            })
        } catch (error) {
            next(error)
        }
    }
}

export const commentController = new CommentController()
