import { env } from "@/lib/env";

export type Environment = "production" | "preview" | "development";

const ENVIRONMENTS: readonly Environment[] = ["production", "preview", "development"];

function toEnvironment(value: string | undefined): Environment {
  return ENVIRONMENTS.find((e) => e === value) ?? "development";
}

/**
 * Deployment facts for the app. On Vercel they come from VERCEL_ENV and
 * VERCEL_GIT_COMMIT_SHA; on your machine they fall back to
 * "development" and "local".
 */
export const config = {
  environment: toEnvironment(env.vercelEnv),
  commit: env.vercelGitCommitSha?.slice(0, 7) || "local",
} as const;
