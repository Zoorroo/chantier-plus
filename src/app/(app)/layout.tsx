import { Suspense, type ReactNode } from "react";
import { DemoRibbon } from "../../components/ui";
import { Shell } from "../../components/shell";
import { requireUser } from "../../lib/auth/current-user";

export const instant = false;

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<ShellFallback />}>
      <Frame>{children}</Frame>
    </Suspense>
  );
}

async function Frame({ children }: { children: ReactNode }) {
  const user = await requireUser();
  return (
    <>
      <Shell user={user}>
        <div id="contenu">{children}</div>
      </Shell>
      <DemoRibbon />
    </>
  );
}

function ShellFallback() {
  return <div className="min-h-screen bg-canvas" />;
}
