import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI as string);
const db = client.db();

export const auth = betterAuth({
  database: mongodbAdapter(db, { client }),
  emailAndPassword: { enabled: true, minPasswordLength: 6 },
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