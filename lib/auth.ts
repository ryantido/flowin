import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import nodemailer from "nodemailer";
import prisma from "./prisma";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST as string,
  port: Number(process.env.SMTP_PORT as string),
  secure: Number(process.env.SMTP_PORT as string) === 465,
  auth: {
    user: process.env.SMTP_USER as string,
    pass: process.env.SMTP_PASS as string,
  },
});

transporter
  .verify()
  .then(() => console.log("SMTP OK"))
  .catch(console.error);

export const auth = betterAuth({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL as string,
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    sendResetPassword: async ({ user, url }) => {
      void transporter.sendMail({
        to: user.email,
        from: process.env.SMTP_FROM as string,
        subject: "Réinitialisation de votre mot de passe",
        html: `
        <body style="font-family: Arial, sans-serif; background-color: #f9f9f9; margin: 0; padding: 0;">
          <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 0 10px rgba(0,0,0,0.1);">
            <tr>
              <td style="padding: 20px; text-align: center; background-color: #2563eb; color: #ffffff;">
                <h1 style="margin: 0; font-size: 24px;">Bienvenue sur Flowin</h1>
              </td>
            </tr>
            <tr>
              <td style="padding: 20px; color: #333333;">
                <p style="font-size: 16px; margin-bottom: 16px;">
                  Bienvenue <strong>${user.name ?? ""}</strong>,
                </p>
                <p style="font-size: 16px; margin-bottom: 16px;">
                  Veuillez cliquer sur le lien ci-dessous pour réinitialiser votre mot de passe.
                </p>
                <p style="margin: 30px 0;">
                  <a href="${url}" style="display: inline-block; background-color: #2563eb; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 6px; font-weight: bold;">
                    Réinitialiser mon mot de passe
                  </a>
                </p>
                <p style="font-size: 14px; color: #666666; margin-top: 20px;">
                  Si le bouton ne fonctionne pas, copiez-collez le lien suivant dans votre navigateur :
                </p>
                <p style="font-size: 12px; word-break: break-all; background-color: #f4f4f4; padding: 10px; border-radius: 4px;">
                  ${url}
                </p>
                <p style="font-size: 14px; color: #999999; margin-top: 30px;">
                  Si vous n'avez pas demandé une réinitialisation de mot de passe, vous pouvez ignorer cet email.
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding: 20px; text-align: center; font-size: 12px; color: #999999; background-color: #f1f1f1;">
                &copy; ${new Date().getFullYear()} Flowin. Tous droits réservés.
              </td>
            </tr>
          </table>
        </body>
      `,
      });
    },
  },
  emailVerification: {
    sendVerificationEmail: async ({ user, url }) => {
      void transporter.sendMail({
        to: user.email,
        from: process.env.SMTP_FROM as string,
        subject: "Vérification de votre adresse e-mail",
        html: `
        <body style="font-family: Arial, sans-serif; background-color: #f9f9f9; margin: 0; padding: 0;">
          <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 0 10px rgba(0,0,0,0.1);">
            <tr>
              <td style="padding: 20px; text-align: center; background-color: #2563eb; color: #ffffff;">
                <h1 style="margin: 0; font-size: 24px;">Bienvenue sur Flowin</h1>
              </td>
            </tr>
            <tr>
              <td style="padding: 20px; color: #333333;">
                <p style="font-size: 16px; margin-bottom: 16px;">
                  Bienvenue <strong>${user.name ?? ""}</strong>,
                </p>
                <p style="font-size: 16px; margin-bottom: 16px;">
                  Merci de vous être inscrit sur <strong>Flowin</strong> ! Pour finaliser votre inscription, veuillez vérifier votre adresse email.
                </p>
                <p style="margin: 30px 0;">
                  <a href="${url}" style="display: inline-block; background-color: #2563eb; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 6px; font-weight: bold;">
                    Vérifier mon adresse
                  </a>
                </p>
                <p style="font-size: 14px; color: #666666; margin-top: 20px;">
                  Si le bouton ne fonctionne pas, copiez-collez le lien suivant dans votre navigateur :
                </p>
                <p style="font-size: 12px; word-break: break-all; background-color: #f4f4f4; padding: 10px; border-radius: 4px;">
                  ${url}
                </p>
                <p style="font-size: 14px; color: #999999; margin-top: 30px;">
                  Si vous n'avez pas créé de compte sur Flowin, vous pouvez ignorer cet email.
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding: 20px; text-align: center; font-size: 12px; color: #999999; background-color: #f1f1f1;">
                &copy; ${new Date().getFullYear()} Flowin. Tous droits réservés.
              </td>
            </tr>
          </table>
        </body>
      `,
      });
    },
    sendOnSignUp: true,
    sendOnSignIn: true,
    autoSignInAfterVerification: true,
    expiresIn: 60 * 60,
  },
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID as string,
      clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
    },
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
  session: {
    expiresIn: 15 * 24 * 60 * 60,
    sessionCookieName: "qh_session",
  },
  plugins: [nextCookies()],
});
