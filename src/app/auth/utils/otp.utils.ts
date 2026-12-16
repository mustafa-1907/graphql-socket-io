import crypto from "node:crypto";
import { toMs } from "../../../pkgs/utils/time";

export function generateOtp(): string {
    return crypto.randomInt(100000, 999999).toString()
}


export const OTP_EXPIRY_TIME = toMs(1, "hours")