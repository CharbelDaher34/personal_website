import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LiveBadge } from "@/components/LiveBadge";
import { cn } from "@/lib/utils";
import { Project } from "@/types/portfolio";

export function ProjectCard({ project }: { project: Project }) {
    return (
        <Card className={cn("group relative flex h-full flex-col overflow-hidden border-white/5 bg-black/20 backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/20 hover:border-primary/30", project.live && "border-emerald-400/40 md:grid md:grid-cols-[1.3fr_1fr] md:grid-rows-[1fr_auto_auto_1fr] md:gap-0 md:py-0")}>
            {/* Image Section */}
            <div className={cn("relative aspect-video w-full overflow-hidden", project.live && "md:row-span-4")}>
                {project.images?.[0] ? (
                <Image
                    src={project.images[0]}
                    alt={project.image_alt ?? project.title}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                ) : (
                    <div className="flex h-full items-center justify-center bg-primary/15 p-8 text-center text-2xl font-bold">
                        {project.title}
                    </div>
                )}
            </div>

            <CardHeader className={cn("space-y-2 p-6 pb-2", project.live && "md:col-start-2 md:row-start-2 md:px-8")}>
                {project.live && <LiveBadge>{project.context}</LiveBadge>}
                <div className="flex items-start justify-between gap-4">
                    <CardTitle className={cn("text-xl font-bold leading-tight text-white transition-colors group-hover:text-primary", project.live && "md:text-3xl")}>
                        <Link href={`/projects/${project.slug.current}`} className="after:absolute after:inset-0 after:z-30">
                            {project.title}
                        </Link>
                    </CardTitle>
                    {project.context && !project.live && (
                        <span className="shrink-0 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                            {project.context}
                        </span>
                    )}
                </div>
            </CardHeader>

            <CardContent className={cn("flex flex-1 flex-col p-6 pt-2", project.live && "md:col-start-2 md:row-start-3 md:px-8")}>
                <p className={cn("mb-6 text-sm leading-relaxed text-muted-foreground/90", project.live ? "md:text-lg" : "line-clamp-3")}>
                    {project.short_summary}
                </p>

                <div className="mt-auto flex flex-wrap gap-2">
                    {project.tech_stack.slice(0, 4).map((tech) => (
                        <span
                            key={tech}
                            className="inline-flex items-center rounded-md border border-white/5 bg-white/5 px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/20 hover:bg-primary/5 hover:text-primary"
                        >
                            {tech}
                        </span>
                    ))}
                    {project.tech_stack.length > 4 && (
                        <span className="inline-flex items-center rounded-md border border-white/5 bg-white/5 px-2.5 py-1 text-xs font-medium text-muted-foreground">
                            +{project.tech_stack.length - 4}
                        </span>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
