import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">WorkBot</h1>
      <p className="max-w-prose text-lg leading-8 text-muted-foreground">
        WorkBot runs the routine workflows that keep a company moving, such as
        approvals, hand-offs, requests and follow-ups, across the tools teams
        already use. Teams describe a process once, an AI agent carries it out
        step by step, and people stay in the loop for the decisions that need them.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link href="/settings" className={cn(buttonVariants({ size: "lg" }))}>
          Settings
        </Link>
        {/* An API route, not a page: a plain link, so Next doesn't prefetch it. */}
        <a href="/api/health" className={cn(buttonVariants({ size: "lg", variant: "outline" }))}>
          Health check
        </a>
      </div>
    </section>
  );
}
