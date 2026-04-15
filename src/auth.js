import { betterAuth } from "better-auth";
import "dotenv/config";
import Database from "better-sqlite3";

const db = new Database("better-auth.sqlite");

export const auth = betterAuth({
  //   baseURL: process.env.BETTER_AUTH_URL,
  //   secret: process.env.BETTER_AUTH_SECRET,
  database: db,
  emailAndPassword: {
    enabled: true,
    autoSignIn: false,
  },
  cookies: {
    scure: false,
    sameSite: "lax",
  },
});
