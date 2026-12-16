import { z } from 'zod'
import { objectIdDto } from '../../../lib/validation/objectId'

export const createCommentDto = z.object({
    content: z.string().trim().min(1).max(1000),
})

export const updateCommentDto = z.object({
    content: z.string().trim().min(1).max(1000),
})

export const commentIdParamDto = z.object({
    id: objectIdDto,
})

export const postIdParamDto = z.object({
    postId: objectIdDto,
})

export type CreateCommentDTO = z.infer<typeof createCommentDto>
export type UpdateCommentDTO = z.infer<typeof updateCommentDto>
