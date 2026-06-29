import type { ReactNode } from "react";

export function Marquee({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-hidden border-y border-border/60 bg-primary/5">
      <div className="flex w-max animate-marquee py-3 gap-12 font-display text-lg text-primary/80 whitespace-nowrap">
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="flex items-center gap-12 px-6">
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
