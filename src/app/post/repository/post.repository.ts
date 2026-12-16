import { Post } from '../model/post.model'
import type { CreatePostDTO, UpdatePostDTO } from '../dto/post.dto'

export class PostRepository {

    async createPost(authorId: string, postData: CreatePostDTO) {
        return await Post.create({ ...postData, author: authorId })
    }

    async findPostsByAuthor(authorId: string) {
        return Post.find({ author: authorId }).sort({ createdAt: -1 })
    }

    async findPostById(id: string) {
        return Post.findById(id)
    }

    async updatePost(id: string, postData: UpdatePostDTO) {
        return Post.findByIdAndUpdate(id, postData, { new: true, runValidators: true })
    }

    async deletePost(id: string) {
        return Post.findByIdAndDelete(id)
    }
}

export const postRepository = new PostRepository()
