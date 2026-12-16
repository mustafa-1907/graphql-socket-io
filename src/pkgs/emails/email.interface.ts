export interface IEmailProvider {
    sendMail(email: string, subject: string, html: string): Promise<void>
}