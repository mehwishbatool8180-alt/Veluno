import { cn } from "@/lib/utils";

interface PillTagProps {
  children: React.ReactNode;
  className?: string;
}

export function PillTag({ children, className }: PillTagProps) {
  return (
    <span
      className={cn(
        "inline-block rounded-pill bg-white/90 px-3 py-1 text-xs font-medium text-ink",
        className
      )}
    >
      {children}
    </span>
  );
}
