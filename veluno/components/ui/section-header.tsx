import Link from "next/link";
import { Button } from "@/components/ui/button";

interface SectionHeaderProps {
  title: string;
  href?: string;
  dark?: boolean;
}

export function SectionHeader({ title, href = "#", dark = false }: SectionHeaderProps) {
  return (
    <div className="mb-6 flex items-center justify-between md:mb-8">
      <h2
        className={`text-2xl font-medium md:text-3xl ${
          dark ? "text-cream" : "text-ink"
        }`}
      >
        {title}
      </h2>
      <Button asChild variant={dark ? "inverse" : "outline"} size="sm">
        <Link href={href}>View All</Link>
      </Button>
    </div>
  );
}
