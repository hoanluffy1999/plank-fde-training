/**
 * The only module that reads process.env. Import `env` from "@/lib/env"
 * everywhere else; ESLint rejects process.env outside this file.
 *
 * Add each variable here, failing fast when a required one is missing,
 * and list it in .env.example.
 */
export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  /** Set by Vercel: "production", "preview" or "development". Unset locally. */
  vercelEnv: process.env.VERCEL_ENV,
  /** Set by Vercel: the full SHA of the deployed commit. Unset locally. */
  vercelGitCommitSha: process.env.VERCEL_GIT_COMMIT_SHA,
} as const;
