import { cn } from "@/lib/utils"

/** The Cinewright mark: a lens that reads as a C. Drawn in Paper ("Cinewright" file). */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 100 100" aria-hidden="true" className="size-7.5 shrink-0">
        <rect width="100" height="100" rx="22" className="fill-primary" />
        <path
          d="M70.353 37.282A24 24 0 1 0 70.353 62.718"
          fill="none"
          strokeWidth="12"
          className="stroke-background"
        />
        <circle cx="50" cy="50" r="7" className="fill-background" />
      </svg>
      <span className="font-heading text-base/5 font-bold tracking-[-0.01em]">
        Cinewright
      </span>
    </span>
  )
}
