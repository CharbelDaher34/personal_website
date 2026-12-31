import { ArrowDown } from "lucide-react";
import { Architecture } from "@/types/portfolio";

export function ArchitectureDiagram({ architecture }: { architecture: Architecture }) {
    return (
        <figure>
            <ol className="rounded-2xl border border-white/10 bg-card/40 p-4 md:p-8">
                {architecture.layers.map((layer, index) => (
                    <li key={layer.label}>
                        {index > 0 && (
                            <ArrowDown aria-hidden className="mx-auto my-2 h-5 w-5 text-primary md:ml-[calc(50%+4.5rem)]" />
                        )}
                        <div className="grid gap-3 md:grid-cols-[9rem_1fr] md:items-center md:gap-6">
                            <p className="text-sm font-semibold text-primary-foreground/80 md:text-right">{layer.label}</p>
                            <ul className="grid gap-3 sm:auto-cols-fr sm:grid-flow-col">
                                {layer.nodes.map((node) => (
                                    <li key={node.name} className="rounded-xl border border-primary/25 bg-primary/10 px-4 py-3">
                                        <p className="font-semibold leading-snug">{node.name}</p>
                                        <p className="mt-1 text-sm leading-snug text-muted-foreground">{node.detail}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </li>
                ))}
            </ol>
            <figcaption className="mt-3 text-sm text-muted-foreground">{architecture.caption}</figcaption>
        </figure>
    );
}
