import { Comment } from '../model/comment.model'
import type { CreateCommentDTO, UpdateCommentDTO } from '../dto/comment.dto'

export class CommentRepository {

    async createComment(authorId: string, postId: string, commentData: CreateCommentDTO) {
        return await Comment.create({ ...commentData, author: authorId, post: postId })
    }

    async findCommentsByPost(postId: string) {
        return Comment.find({ post: postId }).sort({ createdAt: -1 })
    }

    async findCommentById(id: string) {
        return Comment.findById(id)
    }

    async updateComment(id: string, commentData: UpdateCommentDTO) {
        return Comment.findByIdAndUpdate(id, commentData, { new: true, runValidators: true })
    }

    async deleteComment(id: string) {
        return Comment.findByIdAndDelete(id)
    }

    // used when the post is deleted
    async deleteCommentsByPost(postId: string) {
        return Comment.deleteMany({ post: postId })
    }
}

export const commentRepository = new CommentRepository()
