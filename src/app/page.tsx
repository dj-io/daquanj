import { HeroSection } from "@/components/hero";
import { resolveHeroRole } from "@/lib/constants";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ role?: string | string[] }>;
}) {
  const { role } = await searchParams

  return (
    <main className="flex items-center justify-center min-h-svh overflow-x-clip bg-background">
      <HeroSection role={resolveHeroRole(role)} />
    </main>
  );
}
