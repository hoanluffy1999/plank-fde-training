import type { Metadata } from "next";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { config, type Environment } from "@/lib/config";

export const metadata: Metadata = { title: "Settings" };

const badgeVariant = {
  production: "default",
  preview: "secondary",
  development: "outline",
} as const satisfies Record<Environment, "default" | "secondary" | "outline">;

export default function SettingsPage() {
  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-3xl font-semibold tracking-tight">Settings</h1>
      <Card>
        <CardHeader>
          <CardTitle>Deployment</CardTitle>
          <CardDescription>Where this build of WorkBot is running.</CardDescription>
        </CardHeader>
        <CardContent>
          <dl className="grid grid-cols-[auto_1fr] items-center gap-x-6 gap-y-3 text-sm">
            <dt className="text-muted-foreground">Environment</dt>
            <dd>
              <Badge variant={badgeVariant[config.environment]}>{config.environment}</Badge>
            </dd>
            <dt className="text-muted-foreground">Commit</dt>
            <dd>
              <code className="font-mono">{config.commit}</code>
            </dd>
          </dl>
        </CardContent>
      </Card>
    </section>
  );
}
