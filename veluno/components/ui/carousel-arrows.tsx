import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface CarouselArrowsProps {
  onPrev?: () => void;
  onNext?: () => void;
  className?: string;
  inverse?: boolean;
}

export function CarouselArrows({
  onPrev,
  onNext,
  className,
  inverse = false,
}: CarouselArrowsProps) {
  const base =
    "flex h-10 w-10 items-center justify-center rounded-full border transition-colors";
  const theme = inverse
    ? "border-cream/30 text-cream hover:bg-cream hover:text-ink"
    : "border-ink/15 text-ink hover:bg-ink hover:text-cream";

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <button
        type="button"
        aria-label="Previous"
        onClick={onPrev}
        className={cn(base, theme)}
      >
        <ArrowLeft size={16} />
      </button>
      <button
        type="button"
        aria-label="Next"
        onClick={onNext}
        className={cn(base, theme)}
      >
        <ArrowRight size={16} />
      </button>
    </div>
  );
}
