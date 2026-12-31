import Link from "next/link";
import { Project, WhatIBuild } from "@/types/portfolio";

export function WhatIBuildSection({ content, projects }: { content: WhatIBuild; projects: Project[] }) {
    return (
        <section className="container max-w-7xl py-16 md:py-24">
            <h2 className="text-3xl font-bold tracking-tight md:text-5xl">{content.title}</h2>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground md:text-xl">{content.intro}</p>

            <ol className="mt-10 grid overflow-hidden rounded-2xl border border-primary/50 sm:grid-cols-2 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
                {content.parts.map((part) => (
                    <li key={part.title} className="border-b border-primary/30 bg-primary/15 p-5 last:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0">
                        <h3 className="text-lg font-semibold">{part.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-foreground/75">{part.text}</p>
                    </li>
                ))}
            </ol>

            <div className="mt-12 grid gap-10 md:grid-cols-2">
                {content.kinds.map((kind) => (
                    <div key={kind.title}>
                        <h3 className="text-xl font-semibold md:text-2xl">{kind.title}</h3>
                        <p className="mt-2 leading-relaxed text-muted-foreground">{kind.text}</p>
                        <ul className="mt-4 flex flex-wrap gap-2">
                            {projects.filter((project) => kind.projects.includes(project.slug.current)).map((project) => (
                                <li key={project.slug.current}>
                                    <Link href={`/projects/${project.slug.current}`} className="block rounded-full border border-white/20 px-4 py-2 text-sm font-medium transition-colors hover:border-primary hover:bg-primary/20">
                                        {project.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
}
