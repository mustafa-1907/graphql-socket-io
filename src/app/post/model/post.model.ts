import { model, Schema } from 'mongoose'
import type { IPost } from '../interface/post.interface'

const strip = (doc: any, ret: any) => {
    delete ret.__v;
    return ret;
};

const postSchema = new Schema<IPost>({
    author: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'Author is required!'],
        index: true,
    },
    content: {
        type: String,
        required: [true, 'Content is required!'],
        minLength: [1, 'Content must be at least 1 character long!'],
        maxLength: [5000, 'Content must be at most 5000 characters long!'],
        trim: true,
    },
}, {
    timestamps: true,
    toObject: { transform: strip },
    toJSON: { transform: strip }
})

export const Post = model('Post', postSchema)
