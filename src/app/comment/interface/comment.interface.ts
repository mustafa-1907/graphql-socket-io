import type { Types } from 'mongoose'

export interface IComment {
    post: Types.ObjectId,
    author: Types.ObjectId,
    content: string,
}
