import { z } from 'zod'
import { objectIdDto } from '../../../lib/validation/objectId'

export const createPostDto = z.object({
    content: z.string().trim().min(1).max(5000),
})

export const updatePostDto = z.object({
    content: z.string().trim().min(1).max(5000),
})

export const postIdParamDto = z.object({
    id: objectIdDto,
})

export type CreatePostDTO = z.infer<typeof createPostDto>
export type UpdatePostDTO = z.infer<typeof updatePostDto>
