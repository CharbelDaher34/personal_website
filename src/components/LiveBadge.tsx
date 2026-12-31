import { ReactNode } from "react";

export function LiveBadge({ children }: { children: ReactNode }) {
    return (
        <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-emerald-400/60 bg-emerald-400/15 px-3 py-1 text-sm font-semibold text-emerald-200">
            <span aria-hidden className="h-2 w-2 rounded-full bg-emerald-400" />
            {children}
        </span>
    );
}
