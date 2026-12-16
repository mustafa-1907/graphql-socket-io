
export interface NodemailerConfig {
  host: string;
  port: number;
  secure?: boolean;
  user: string;
  password: string;
  fromEmail: string;
  fromName: string;
}