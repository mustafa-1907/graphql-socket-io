import nodemailer, { Transporter } from 'nodemailer';
import type{ IEmailProvider } from '../email.interface';
import type{ NodemailerConfig } from './nodemailer.interface';


export class NodemailerProvider implements IEmailProvider {
  
  private transporter: Transporter;
  private fromEmail: string;
  private fromName: string;

  constructor(config: NodemailerConfig) {
    this.transporter = nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: true,
      auth: {
        user: config.user,
        pass: config.password,
      },
    });
    this.fromEmail = config.fromEmail;
    this.fromName = config.fromName;
  }

  async sendMail(email: string, subject: string, html: string): Promise<void> {
    await this.transporter.sendMail({
      from: `"${this.fromName}" <${this.fromEmail}>`,
      to: email,
      subject,
      html,
    });
  }
}