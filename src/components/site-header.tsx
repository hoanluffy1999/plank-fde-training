import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  return (
    <header className="border-b">
      <div className="mx-auto flex h-14 w-full max-w-3xl items-center justify-between px-6">
        <Link href="/" className="text-base font-semibold tracking-tight">
          WorkBot
        </Link>
        <nav>
          <Link href="/settings" className={cn(buttonVariants({ variant: "ghost" }))}>
            Settings
          </Link>
        </nav>
      </div>
    </header>
  );
}
