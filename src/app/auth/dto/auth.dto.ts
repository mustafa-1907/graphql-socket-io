import { z } from 'zod'
import { EGender } from '../../user/interface/user.interface';
import { IOTP } from './../repository/otp.repository';
import { EOTPType } from '../model/otp.model';

const nameDto = z.string().min(3).max(50)
export const registerDto = z.object({
    firstName: nameDto,
    lastName: nameDto,
    email: z.email().lowercase().trim(),
    password: z.string().min(6),
    dateOfBirth: z.coerce.date(),
    gender: z.enum(EGender).default(EGender.OTHER),
})

export const loginDto = z.object({
    email: z.email().lowercase().trim(),
    password: z.string()
})

export const sendOtpDto = z.object({
    email: z.email().toLowerCase().trim(),
    type: z.enum(EOTPType, {
        error: (issue) =>
            issue.input === undefined
                ? 'OTP type is required'
                : 'Invalid OTP type',
    })
})


export const verifyAccountDto = z.object({
    email: z.email().toLowerCase().trim(),
    code: z.string(),
});

export const forgetPasswordDto = z.object({
    email: z.email().toLowerCase().trim(),
})

export const resetPasswordDto = z.object({
    email: z.email().toLowerCase().trim(),
    code: z.string().trim(),
    password: z.string(),
})

export type LoginDTO = z.infer<typeof loginDto>;
export type RegisterDTO = z.infer<typeof registerDto>;
export type SendOtpDTO = z.infer<typeof sendOtpDto>;
export type VerifyAccountDTO = z.infer<typeof verifyAccountDto>
export type ResetPasswordDTO = z.infer<typeof resetPasswordDto>
export type ForgetPasswordDTO = z.infer<typeof forgetPasswordDto>
