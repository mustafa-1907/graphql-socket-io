import { loginDto, registerDto, resetPasswordDto, sendOtpDto, verifyAccountDto } from '../dto/auth.dto';
import  { forgetPasswordDto, LoginDTO, RegisterDTO, SendOtpDTO, VerifyAccountDTO } from '../dto/auth.dto';
import { authService } from './../services/auth.service'
import type { AuthService } from './../services/auth.service';
import type { Request, Response, NextFunction } from 'express';
import { validateData } from './../../../lib/validation/validation'
import { toMs } from '../../../pkgs/utils/time';
import { OTP_EXPIRY_TIME } from '../utils/otp.utils';

export class AuthController {
    private controllerAuthService: AuthService;
    constructor() {
        this.controllerAuthService = authService;
    }

    register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const data: RegisterDTO = validateData(registerDto, req.body)
            const createdUser = await this.controllerAuthService.register(data)
            res.json({
                message: "User Created Successfuly",
                success: true,
                data: createdUser
            })

        } catch (error) {
            next(error)
        }
    }

    login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const data: LoginDTO = validateData(loginDto, req.body);
            const token = await this.controllerAuthService.login(data.email, data.password);
            res.cookie('access_token', token, {
                httpOnly: true,
                sameSite: "lax",
                maxAge: OTP_EXPIRY_TIME,
            });
            res.status(200).json({
                message: "Login successfuly",
                success: true,
            })
        } catch (error) {
            next(error)
        }
    }

    sendOtp = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const data: SendOtpDTO = validateData(sendOtpDto, req.body);
            await authService.sendOtp(data);
            res.status(200).json({
                message: "OTP Send Successfuly! Check Your Email",
                success: true,
            })
        } catch (error) {
            next(error)
        }
    }

    verifyAccount = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data: VerifyAccountDTO = validateData(verifyAccountDto, req.body)
            await this.controllerAuthService.verifyAccount(data);
            res.status(200).json({
                message: "Account Verified Successfuly!",
                success: true,
            })

        } catch (error) {
            next(error)
        }
    }

    forgetPassword = async (req: Request, res: Response, next: NextFunction) => {
        try {
            // const { email } = req.body;
            const { email } = validateData(forgetPasswordDto, req.body)
            await this.controllerAuthService.forgetPassword(email)
            res.json({
                message: "Email sent Successfuly",
                success: true,
            })
        }
        catch (error) {
            next(error)
        }

    }
    resetPassword = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { email, code, password } = validateData(resetPasswordDto, req.body)
            await this.controllerAuthService.resetPassword(email, code, password)
            res.json({
                message: "Password updated Successfuly!",
                success: true,
            })
        }
        catch (error) {
            next(error)
        }
    }
}

export const authController = new AuthController()