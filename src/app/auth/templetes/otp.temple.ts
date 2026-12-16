import { EOTPType } from "../model/otp.model";

export function otpTemplate(type: EOTPType, otp: string): string {
    return `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
        </head>
        <body style="margin:0;padding:30px;background:#f4f4f4;font-family:Arial,sans-serif;">
            <div style="max-width:500px;margin:auto;padding:30px;background:#fff;border-radius:10px;text-align:center;">

                <h2 style="color:#333;">Verification Code</h2>

                <p style="color:#666;">
                    Use the code below to complete your ${type} process.
                </p>

                <div style="margin:25px 0;padding:15px;background:#f0f4ff;border-radius:8px;">
                    <h1 style="color:#2158F7;letter-spacing:8px;">
                        ${otp}
                    </h1>
                </div>

                <p style="color:#888;font-size:13px;">
                    This code will expire in 1 hour.
                </p>

                <p style="color:#999;font-size:12px;">
                    If you didn't request this code, please ignore this email.
                </p>

            </div>
        </body>
        </html>
    `;
}