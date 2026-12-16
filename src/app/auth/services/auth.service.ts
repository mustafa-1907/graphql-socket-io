import { userNotVerified, invalidCredentials, userAlreadyExists, userNotFound, userAlreadyRegisterd, userAlreadyVerified } from './../errors/auth.errors'
import { AuthRepository, authRepository } from '../repository/auth.repository'
import type { RegisterDTO, SendOtpDTO, VerifyAccountDTO } from '../dto/auth.dto'
import { comparePassword } from '../../../pkgs/utils/hash'
import { generateToken } from '../utils/token'
import { OTPRepository, otpRepository } from '../repository/otp.repository'
import { generateOtp, OTP_EXPIRY_TIME } from '../utils/otp.utils'
import type { IUser } from '../../user/interface/user.interface'
import { emailProvider, getEmailProvider } from '../../../pkgs/emails'
import { EOTPType } from '../model/otp.model'
import { toSeconds } from '../../../pkgs/utils/time'
import { otpTemplate } from '../templetes/otp.temple'
import { env } from '../../../lib/config/env'
import { inValidOtp, otpExpired } from '../errors/otp.errors'
import { Mongoose, ObjectId } from 'mongoose'
import { getActiveResourcesInfo } from 'node:process'
import { codec } from 'zod'

export class AuthService {
    private serviceAuthRepository: AuthRepository;
    private otpRepository: OTPRepository;
    constructor() {
        this.serviceAuthRepository = authRepository;
        this.otpRepository = otpRepository
    }
    // Register
    register = async (userData: RegisterDTO): Promise<IUser> => {
        const userExists = await this.serviceAuthRepository.findUserByEmail(userData.email)
        if (userExists) {
            throw userAlreadyExists
        }
        const createdUser = await this.serviceAuthRepository.createUser(userData);
        return createdUser;
    }

    // Login
    login = async (email: string, password: string): Promise<string> => {
        const userExits = await this.serviceAuthRepository.findUserByEmailWithPassword(email);
        if (!userExits) {
            throw invalidCredentials;
        }
        const passwordMatch = await comparePassword(password, userExits.password)
        if (!passwordMatch) {
            throw invalidCredentials;
        }
        if (userExits.isVerified === false) {
            throw userNotVerified
        }
        const token = generateToken({
            sub: userExits._id.toString(),
            name: userExits.fullName,
        })
        return token
    }



    sendOtp = async (data: SendOtpDTO): Promise<void> => {
        const email = data.email;
        const type = data.type;

        const userExists =
            await this.serviceAuthRepository.findUserByEmail(email);

        if (!userExists) {
            throw userNotFound;
        }

        if (type === EOTPType.REGISTER && userExists) {
            throw userAlreadyRegisterd;
        }

        if (
            (type === EOTPType.VERIFY_USER || type === EOTPType.FORGET_PASSWORD)
            && !userExists
        ) {
            throw userNotFound;
        }

        if (type === EOTPType.VERIFY_USER && userExists.isVerified) {
            throw userAlreadyVerified;
        }

        const otp = generateOtp();


        await otpRepository.createOtp({
            code: otp,
            email,
            type,
            expiresAt: new Date(Date.now() + OTP_EXPIRY_TIME),
        });

        await emailProvider.sendMail(
            email,
            `Your Code For ${type}:`,
            otpTemplate(type, otp)
        );
    }
    verifyAccount = async ({ email, code }: VerifyAccountDTO): Promise<void> => {

        const emailExist = await this.serviceAuthRepository.findUserByEmail(email);
        if (!emailExist) {
            return;
        }

        const otp = await this.otpRepository.getOtp(email, EOTPType.VERIFY_USER)

        if (!otp) {
            throw inValidOtp;
        }
        if (otp.expiresAt < new Date()) throw otpExpired;
        if (otp?.code !== code) {
            throw inValidOtp;
        }

        await this.serviceAuthRepository.verifyUser(email);
        await otpRepository.deleteOtp(otp._id);

    }

    forgetPassword = async (email: string): Promise<void> => {
        const emailExist = await this.serviceAuthRepository.findUserByEmail(email);

        if (!emailExist) {
            return
        }
        await this.sendOtp({ email: email, type: EOTPType.FORGET_PASSWORD })
    }


    resetPassword = async (email: string, code: string, newPassword: string) => {
        const type = EOTPType.FORGET_PASSWORD
        const emailExist = await this.serviceAuthRepository.findUserByEmail(email);

        if (!emailExist) {
            return
        }
        const otp = await this.otpRepository.getOtp(email, type)
        if (!otp) {
            throw otpExpired;
        }
        if (otp.expiresAt < new Date()) throw otpExpired;

        if (otp?.code !== code) {
            throw inValidOtp;
        }
        newPassword = newPassword.toString();
        this.serviceAuthRepository.updatePassword(email, newPassword)
        this.otpRepository.deleteOtp(otp._id)
    }

}


export const authService = new AuthService()