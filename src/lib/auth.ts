import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI as string);
const db = client.db();

export const auth = betterAuth({
  database: mongodbAdapter(db, { client }),
  trustedOrigins: [process.env.BETTER_AUTH_URL as string],
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
    sendResetPassword: async ({ user, url }) => {
      if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
        console.log(`\n[Password reset] ${user.email}\n${url}\n`);
        return;
      }
      const nodemailer = await import("nodemailer");
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      });
            await transporter.sendMail({
              from: `"Bechedaw.com" <${process.env.SMTP_USER}>`,
              to: user.email,
              subject: "Reset your Bechedaw.com password",
              text: `Hello ${user.name},\n\nWe received a request to reset the password for your Bechedaw.com account.\n\nReset your password using this link (valid for 1 hour):\n${url}\n\nIf you did not request this, you can safely ignore this email. Your password will not change.\n\n— The Bechedaw.com team`,
              html: `
          <div style="font-family:Arial,sans-serif;max-width:480px;margin:auto;color:#172B23">
            <h2 style="color:#166534">Bechedaw.com</h2>
            <p>Hello ${user.name},</p>
            <p>We received a request to reset the password for your Bechedaw.com account.</p>
            <p>
              <a href="${url}" style="background:#166534;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;display:inline-block">
                Reset password
              </a>
            </p>
            <p style="font-size:13px;color:#647067">
              This link is valid for 1 hour. If you did not request this, you can safely ignore this email. Your password will not change.
            </p>
            <p style="font-size:13px;color:#647067">— The Bechedaw.com team</p>
          </div>`,
            });
    },
  },
  user: {
    modelName: "users",
    fields: { image: "profileImage" },
    additionalFields: {
      role: { type: "string", defaultValue: "user", input: false },
      sellerStatus: { type: "string", required: false, input: false },
      isBanned: { type: "boolean", defaultValue: false, input: false },
      phone: { type: "string", required: false },
      address: { type: "string", required: false },
      wantsToSell: { type: "boolean", required: false },
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const { wantsToSell, ...rest } = user as Record<string, unknown>;
          return {
            data: {
              ...rest,
              role: wantsToSell ? "seller" : "user",
              sellerStatus: wantsToSell ? "pending" : undefined,
            },
          };
        },
      },
    },
  },
  plugins: [jwt()],
});
