import { model, Schema } from 'mongoose'
import type { IMessage } from '../interface/message.interface'

const strip = (doc: any, ret: any) => {
    delete ret.__v;
    return ret;
};

const messageSchema = new Schema<IMessage>({
    sender: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'Sender is required!'],
    },
    receiver: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'Receiver is required!'],
    },
    content: {
        type: String,
        required: [true, 'Content is required!'],
        minLength: [1, 'Content must be at least 1 character long!'],
        maxLength: [2000, 'Content must be at most 2000 characters long!'],
        trim: true,
    },
}, {
    timestamps: true,
    toObject: { transform: strip },
    toJSON: { transform: strip }
})

// load a chat between two users fast
messageSchema.index({ sender: 1, receiver: 1, createdAt: -1 })

export const Message = model('Message', messageSchema)
