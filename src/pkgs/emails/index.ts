import { env } from "../../lib/config/env";
import { IEmailProvider } from "./email.interface";
import { MailjetProvider } from "./mailjet/mailjet";
import { NodemailerProvider } from "./nodemailer/nodemailer";
export type EmailProviderType = "mailjet" | "nodemailer";

export function getEmailProvider(provider: EmailProviderType): IEmailProvider {
    switch (provider) {
        case "mailjet":
            return new MailjetProvider({
                apiKey: env.mailjet.apiKey,
                apiSecret: env.mailjet.apiSecret,
                fromEmail: env.mailjet.fromEmail,
                fromName: env.mailjet.fromName,
            });
        case "nodemailer":
            return new NodemailerProvider({
                user: env.nodemailer.user,
                host: env.nodemailer.host,
                password: env.nodemailer.password,
                port: env.nodemailer.port,
                fromEmail: env.nodemailer.fromEmail,
                fromName: env.nodemailer.fromName,
            });
        default:
            throw new Error("Unknown EMAIL_PROVIDER");
    }
}

export const emailProvider = getEmailProvider(env.emailProvider);
