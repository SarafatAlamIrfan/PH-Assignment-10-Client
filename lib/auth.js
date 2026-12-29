import { betterAuth } from "better-auth";
import { APIError } from "better-auth/api";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI);
const db = client.db(process.env.DB_NAME || "startupforge");

// re-open the connection if it was closed (serverless)
export async function connectDB() {
  await client.connect();
}

const SELF_SERVE_ROLES = ["founder", "collaborator"];

// read a cookie from the request that triggered a hook
function readCookie(context, name) {
  const header =
    context?.headers?.get?.("cookie") || context?.request?.headers?.get?.("cookie") || "";
  const match = header.match(new RegExp(`(?:^|;\\s*)${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

export const auth = betterAuth({
  database: mongodbAdapter(db, { client }),

  // the users collection
  user: {
    modelName: "users",
    additionalFields: {
      role: { type: "string", required: false, defaultValue: "collaborator", input: true },
      skills: { type: "string", required: false, defaultValue: "", input: true },
      bio: { type: "string", required: false, defaultValue: "", input: true },
      isBlocked: { type: "boolean", required: false, defaultValue: false, input: false },
      isPremium: { type: "boolean", required: false, defaultValue: false, input: false },
    },
  },

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
  },

  databaseHooks: {
    user: {
      create: {
        // decide the role of a new user
        before: async (user, context) => {
          let role = user.role;
          // Google sign up sends the chosen role in a short lived cookie
          if (!SELF_SERVE_ROLES.includes(role)) role = readCookie(context, "sf_role");
          if (!SELF_SERVE_ROLES.includes(role)) role = "collaborator";

          // the admin account is set by an environment variable
          if (process.env.ADMIN_EMAIL && user.email === process.env.ADMIN_EMAIL) {
            role = "admin";
          }
          return { data: { ...user, role, isBlocked: false, isPremium: false } };
        },
      },
      update: {
        // users can never change their own role, block or premium status
        before: async (data) => {
          const { role, isBlocked, isPremium, ...rest } = data;
          return { data: rest };
        },
      },
    },
    session: {
      create: {
        // blocked users cannot log in
        before: async (session, context) => {
          const user = await context?.context?.internalAdapter?.findUserById(session.userId);
          if (user?.isBlocked) {
            throw new APIError("FORBIDDEN", {
              message: "Your account has been blocked. Contact support for help.",
            });
          }
        },
      },
    },
  },
});
