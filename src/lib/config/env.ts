import 'dotenv/config'
import { z } from 'zod'
import { NodemailerConfig } from '../../pkgs/emails/nodemailer/nodemailer.interface';
import { MailjetConfig } from '../../pkgs/emails/mailjet/mailjet.interface';

class Env {
    private schema;
    private parsed;

    constructor() {
        this.schema = z.object({
            PORT: z.string().default("3000"),
            // db
            DB_URL: z.string(),
            // jwt
            JWT_SECRET: z.string(),
            //email provider
            EMAIL_PROVIDER: z.enum(["mailjet", "nodemailer"]).default("nodemailer"),
            // nodemailer
            NODEMAILER_HOST: z.string(),
            NODEMAILER_PORT: z.coerce.number().default(465),
            NODEMAILER_USER: z.email(),
            NODEMAILER_PASS: z.string(),
            EMAIL_FROM: z.email(),
            EMAIL_FROM_NAME: z.string(),
            // mailjet
            MAILJET_API_KEY: z.string(),
            MAILJET_API_SECRET: z.string(),
            MAILJET_FROM_EMAIL: z.email(),
        });
        this.parsed = this.schema.parse(process.env)
    }

    get port(): string {
        return this.parsed.PORT
    }

    get db(): { url: string } {
        return {
            url: this.parsed.DB_URL,
        }
    }
    get jwt(): { secret: string } {
        return {
            secret: this.parsed.JWT_SECRET,
        }
    }
    get emailProvider(): "mailjet" | "nodemailer" {
        return this.parsed.EMAIL_PROVIDER;
    }
    get nodemailer(): NodemailerConfig {
        return {
            user: this.parsed.NODEMAILER_USER,
            host: this.parsed.NODEMAILER_HOST,
            port: this.parsed.NODEMAILER_PORT,
            password: this.parsed.NODEMAILER_PASS,
            fromEmail: this.parsed.EMAIL_FROM,
            fromName: this.parsed.EMAIL_FROM_NAME,
        }
    }
    get mailjet(): MailjetConfig {
        return {
            apiKey: this.parsed.MAILJET_API_KEY,
            apiSecret: this.parsed.MAILJET_API_SECRET,
            fromEmail: this.parsed.MAILJET_FROM_EMAIL,
            fromName: this.parsed.EMAIL_FROM_NAME
        }
    }
}

export const env = new Env();