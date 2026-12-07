import { connection } from "next/server";

import { config } from "@/lib/config";

export async function GET() {
  // Answer at request time, not from a build-time prerender.
  await connection();
  return Response.json({ status: "ok", commit: config.commit });
}
