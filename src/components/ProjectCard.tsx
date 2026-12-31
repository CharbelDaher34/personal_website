import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Project } from "@/types/portfolio";

export function ProjectCard({ project }: { project: Project }) {
    return (
        <Card className="group relative flex h-full flex-col overflow-hidden border-white/5 bg-black/20 backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/20 hover:border-primary/30">
            {/* Image Section */}
            <div className="relative aspect-video w-full overflow-hidden">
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

            <CardHeader className="space-y-2 p-6 pb-2">
                <div className="flex items-start justify-between gap-4">
                    <CardTitle className="text-xl font-bold leading-tight text-white transition-colors group-hover:text-primary">
                        <Link href={`/projects/${project.slug.current}`} className="after:absolute after:inset-0 after:z-30">
                            {project.title}
                        </Link>
                    </CardTitle>
                    {project.context && (
                        <span className="shrink-0 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                            {project.context}
                        </span>
                    )}
                </div>
            </CardHeader>

            <CardContent className="flex flex-1 flex-col p-6 pt-2">
                <p className="mb-6 line-clamp-3 text-sm leading-relaxed text-muted-foreground/90">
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
