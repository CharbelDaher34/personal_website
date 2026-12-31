import { ReactNode } from "react";
import { ArrowDown, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

/** Small building blocks for the hand-made diagrams. Everything stacks on phones. */

const tones = {
    plain: "border-white/15 bg-white/5",
    main: "border-primary bg-primary/35",
    wait: "border-amber-400/60 bg-amber-400/10",
    good: "border-emerald-400/60 bg-emerald-400/10",
};

export function Box({ title, children, tone = "plain", className }: { title: string; children?: ReactNode; tone?: keyof typeof tones; className?: string }) {
    return (
        <div className={cn("flex flex-col justify-center rounded-xl border px-4 py-3", tones[tone], className)}>
            <p className="font-semibold leading-snug">{title}</p>
            {children && <div className="mt-1 text-sm leading-snug text-foreground/75">{children}</div>}
        </div>
    );
}

/** Points down on phones. On wider screens it points right, or left with `back`, or stays down with `down`. */
export function Arrow({ label, back, down, className }: { label?: string; back?: boolean; down?: boolean; className?: string }) {
    return (
        <div className={cn("flex items-center justify-center gap-2 py-1 text-center text-sm leading-tight text-foreground/75", !down && "md:flex-col md:gap-1 md:px-1", className)}>
            {label && <span>{label}</span>}
            {back ? (
                <>
                    <ArrowDown aria-hidden className="h-5 w-5 shrink-0 text-primary md:hidden" />
                    <ArrowLeft aria-hidden className="hidden h-5 w-5 shrink-0 text-primary md:block" />
                </>
            ) : (
                <ArrowDown aria-hidden className={cn("h-5 w-5 shrink-0 text-primary", !down && "md:-rotate-90")} />
            )}
        </div>
    );
}

export function Zone({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
    return (
        <section className={cn("rounded-2xl border border-dashed border-white/20 p-4", className)}>
            <h3 className="mb-3 text-sm font-semibold text-foreground/75">{title}</h3>
            {children}
        </section>
    );
}
