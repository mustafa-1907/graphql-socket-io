import { Types } from "mongoose";
import { EOTPType, OTP } from "../model/otp.model"

export interface IOTP {
    code: string,
    email: string,
    type: EOTPType,
    expiresAt: Date,
}

export class OTPRepository {

    async createOtp(otpData: IOTP) {
        await OTP.deleteMany({
            email: otpData.email,
            type: otpData.type
        });

        return await OTP.create(otpData);
    }


    async getOtp(email: string, type: EOTPType) {
        return await OTP.findOne({ email: email, type: type }, {}, {})
    }


    async deleteOtp(otpID: Types.ObjectId) {
        return await OTP.deleteMany({ _id: otpID })
    }


}

export const otpRepository = new OTPRepository();