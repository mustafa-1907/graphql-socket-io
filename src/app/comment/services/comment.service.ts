import { commentRepository, CommentRepository } from '../repository/comment.repository'
import { postRepository, PostRepository } from '../../post/repository/post.repository'
import type { CreateCommentDTO, UpdateCommentDTO } from '../dto/comment.dto'
import { commentNotFound, notCommentOwner, notAllowedToDeleteComment } from '../errors/comment.errors'
import { postNotFound } from '../../post/errors/post.errors'

export class CommentService {
    private serviceCommentRepository: CommentRepository;
    private servicePostRepository: PostRepository;
    constructor() {
        this.serviceCommentRepository = commentRepository;
        this.servicePostRepository = postRepository;
    }

    // make sure the post exists
    private checkPostExists = async (postId: string) => {
        const post = await this.servicePostRepository.findPostById(postId);
        if (!post) {
            throw postNotFound;
        }
        return post;
    }

    // Create Comment
    createComment = async (userId: string, postId: string, commentData: CreateCommentDTO) => {
        await this.checkPostExists(postId);
        return await this.serviceCommentRepository.createComment(userId, postId, commentData);
    }

    // Get Post Comments
    getPostComments = async (postId: string) => {
        await this.checkPostExists(postId);
        return await this.serviceCommentRepository.findCommentsByPost(postId);
    }

    // Get Single Comment
    getCommentById = async (commentId: string) => {
        const comment = await this.serviceCommentRepository.findCommentById(commentId);
        if (!comment) {
            throw commentNotFound;
        }
        return comment;
    }

    // Update Comment (comment owner only)
    updateComment = async (userId: string, commentId: string, commentData: UpdateCommentDTO) => {
        const comment = await this.getCommentById(commentId);
        if (comment.author.toString() !== userId) {
            throw notCommentOwner;
        }
        const updatedComment = await this.serviceCommentRepository.updateComment(commentId, commentData);
        if (!updatedComment) {
            throw commentNotFound;
        }
        return updatedComment;
    }

    // Delete Comment (comment owner OR post owner)
    deleteComment = async (userId: string, commentId: string): Promise<void> => {
        const comment = await this.getCommentById(commentId);
        const post = await this.servicePostRepository.findPostById(comment.post.toString());

        const isCommentOwner = comment.author.toString() === userId;
        const isPostOwner = post?.author.toString() === userId;

        if (!isCommentOwner && !isPostOwner) {
            throw notAllowedToDeleteComment;
        }
        await this.serviceCommentRepository.deleteComment(commentId);
    }
}

export const commentService = new CommentService()
