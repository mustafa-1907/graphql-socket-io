import { model, Schema } from 'mongoose'

export enum EOTPType {
    REGISTER = "register",
    VERIFY_USER = "verify-user",
    FORGET_PASSWORD = "forget-password"
}
const otpSchema = new Schema({
    code: { type: String, required: true, match: /^\d{6}$/ },
    email: { type: String, required: true, lowercase: true, trim: true },
    type: {
        type: String,
        enum: EOTPType,
        message: '{VALUE} is not a supported order status',
        required: true
    },
    expiresAt: { type: Date, required: true, index: { expires: 0 } },
}, {
    timestamps: {
        createdAt: true,
        updatedAt: false,
    }
})
otpSchema.index(
    { email: 1, type: 1 },
    { unique: true }
);

export const OTP = model('OTP', otpSchema)