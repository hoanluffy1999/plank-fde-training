/**
 * The only module that reads process.env. Import `env` from "@/lib/env"
 * everywhere else; ESLint rejects process.env outside this file.
 *
 * Add each variable here, failing fast when a required one is missing,
 * and list it in .env.example.
 */
export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  /** "production", "preview" or "development" on Vercel; undefined locally. */
  vercelEnv: process.env.VERCEL_ENV,
} as const;
