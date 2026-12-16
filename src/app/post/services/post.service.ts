import { postRepository, PostRepository } from '../repository/post.repository'
import { commentRepository, CommentRepository } from '../../comment/repository/comment.repository'
import type { CreatePostDTO, UpdatePostDTO } from '../dto/post.dto'
import { postNotFound, notPostOwner } from '../errors/post.errors'

export class PostService {
    private servicePostRepository: PostRepository;
    private serviceCommentRepository: CommentRepository;
    constructor() {
        this.servicePostRepository = postRepository;
        this.serviceCommentRepository = commentRepository;
    }

    // Create Post
    createPost = async (userId: string, postData: CreatePostDTO) => {
        return await this.servicePostRepository.createPost(userId, postData);
    }

    // Get All Posts (of the logged-in user)
    getMyPosts = async (userId: string) => {
        return await this.servicePostRepository.findPostsByAuthor(userId);
    }

    // Get Single Post
    getPostById = async (postId: string) => {
        const post = await this.servicePostRepository.findPostById(postId);
        if (!post) {
            throw postNotFound;
        }
        return post;
    }

    // Update Post (owner only)
    updatePost = async (userId: string, postId: string, postData: UpdatePostDTO) => {
        const post = await this.getPostById(postId);
        if (post.author.toString() !== userId) {
            throw notPostOwner;
        }
        const updatedPost = await this.servicePostRepository.updatePost(postId, postData);
        if (!updatedPost) {
            throw postNotFound;
        }
        return updatedPost;
    }

    // Delete Post (owner only) + its comments
    deletePost = async (userId: string, postId: string): Promise<void> => {
        const post = await this.getPostById(postId);
        if (post.author.toString() !== userId) {
            throw notPostOwner;
        }
        await this.servicePostRepository.deletePost(postId);
        await this.serviceCommentRepository.deleteCommentsByPost(postId);
    }
}

export const postService = new PostService()
