import Mailjet from 'node-mailjet';
import type{ MailjetConfig } from './mailjet.interface';
import type{ IEmailProvider } from '../email.interface';



export class MailjetProvider implements IEmailProvider{
  private client: Mailjet;
  private fromEmail: string;
  private fromName: string;

  constructor(config: MailjetConfig) {
    this.client = new Mailjet({
      apiKey: config.apiKey,
      apiSecret: config.apiSecret,
    });
    this.fromEmail = config.fromEmail;
    this.fromName = config.fromName;
  }

  async sendMail(email: string, subject: string, html: string): Promise<void> {
    await this.client.post('send', { version: 'v3.1' }).request({
      Messages: [
        {
          From: {
            Email: this.fromEmail,
            Name: this.fromName,
          },
          To: [
            {
              Email: email,
            },
          ],
          Subject: subject,
          HTMLPart: html,
        },
      ],
    });
  }
}


// emails/index.ts
// 1. اقرأ EMAIL_PROVIDER من process.env
// 2. لو "mailjet" ارجع new MailjetProvider({...})
// 3. غير كده ارجع new NodemailerProvider({...})
// 4. export const emailService = createEmailProvider()