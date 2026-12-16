import { AppError } from '../../../pkgs/error/error';


export const inValidOtp = new AppError("InValid OTP ", 409)
export const otpExpired = new AppError("the OTP has Expired! ", 403)