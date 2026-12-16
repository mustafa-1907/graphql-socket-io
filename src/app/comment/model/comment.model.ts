import { model, Schema } from 'mongoose'
import type { IComment } from '../interface/comment.interface'

const strip = (doc: any, ret: any) => {
    delete ret.__v;
    return ret;
};

const commentSchema = new Schema<IComment>({
    post: {
        type: Schema.Types.ObjectId,
        ref: 'Post',
        required: [true, 'Post is required!'],
    },
    author: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'Author is required!'],
    },
    content: {
        type: String,
        required: [true, 'Content is required!'],
        minLength: [1, 'Content must be at least 1 character long!'],
        maxLength: [1000, 'Content must be at most 1000 characters long!'],
        trim: true,
    },
}, {
    timestamps: true,
    toObject: { transform: strip },
    toJSON: { transform: strip }
})

// get all comments of a post fast
commentSchema.index({ post: 1, createdAt: -1 })

export const Comment = model('Comment', commentSchema)
