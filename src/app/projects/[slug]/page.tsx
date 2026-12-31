import Link from "next/link";
import { notFound } from "next/navigation";
import { portfolio } from "@/lib/portfolio";
import { LiveBadge } from "@/components/LiveBadge";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Github, ArrowLeft } from "lucide-react";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { diagrams } from "@/diagrams";
import { ImageCarousel } from "@/components/ImageCarousel";

interface ProjectDetailPageProps {
    params: Promise<{
        slug: string;
    }>;
}

export async function generateStaticParams() {
    return portfolio.projects.map((project) => ({
        slug: project.slug.current,
    }));
}

export async function generateMetadata({ params }: ProjectDetailPageProps) {
    const { slug } = await params;
    const project = portfolio.projects.find((p) => p.slug.current === slug);
    return project ? { title: `${project.title} - ${portfolio.personalInfo.name}`, description: project.short_summary } : {};
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
    const { slug } = await params;
    const project = portfolio.projects.find((p) => p.slug.current === slug);

    if (!project) {
        notFound();
    }

    const Diagram = diagrams[slug];

    return (
        <div className="container pt-28 pb-12 md:pb-24 max-w-5xl">
            <Button asChild variant="ghost" className="mb-8">
                <Link href="/projects">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Projects
                </Link>
            </Button>

            <div className="space-y-8">
                {/* Header */}
                <div className="space-y-4">
                    {project.live ? <LiveBadge>{project.context}</LiveBadge> : project.context && <p className="text-sm font-medium text-primary-foreground/80">{project.context}</p>}
                    <h1 className="text-4xl font-bold tracking-tight">{project.title}</h1>
                    <p className="text-xl text-muted-foreground">{project.short_summary}</p>
                    <div className="flex flex-wrap gap-2">
                        {project.tech_stack.map((tech) => (
                            <Badge key={tech} variant="secondary">
                                {tech}
                            </Badge>
                        ))}
                    </div>
                    <div className="flex gap-4">
                        {project.project_url && (
                            <Button asChild>
                                <Link href={project.project_url} target="_blank" rel="noopener noreferrer">
                                    <Github className="mr-2 h-4 w-4" /> View on GitHub
                                </Link>
                            </Button>
                        )}
                    </div>
                </div>

                {/* Image Carousel */}
                {project.images && project.images.length > 0 && (
                    <div className="rounded-lg overflow-hidden shadow-xl">
                        <ImageCarousel images={project.images} title={project.image_alt ?? project.title} />
                    </div>
                )}

                {/* Video */}
                {project.video_url && (
                    <div className="rounded-lg overflow-hidden shadow-xl aspect-video">
                        <iframe
                            width="100%"
                            height="100%"
                            src={project.video_url}
                            title={`${project.title} video`}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="w-full h-full"
                        />
                    </div>
                )}

                {project.description && <MarkdownRenderer content={project.description} className="text-lg" />}

                {project.steps && project.steps.length > 0 && (
                    <section className="space-y-6 pt-8">
                        <h2 className="text-2xl font-bold md:text-3xl">How it works</h2>
                        <ol className="grid gap-x-10 gap-y-6 md:grid-cols-2">
                            {project.steps.map((step, index) => (
                                <li key={step.title} className="flex gap-4">
                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/20 text-sm font-semibold">
                                        {index + 1}
                                    </span>
                                    <div>
                                        <h3 className="text-lg font-semibold">{step.title}</h3>
                                        <p className="mt-1 leading-relaxed text-muted-foreground">{step.text}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </section>
                )}

                {(Diagram || project.architecture) && (
                    <section className="space-y-6 pt-8">
                        <h2 className="text-2xl font-bold md:text-3xl">Architecture</h2>
                        {Diagram ? <Diagram /> : project.architecture && <ArchitectureDiagram architecture={project.architecture} />}
                    </section>
                )}

                {project.highlights && project.highlights.length > 0 && (
                    <section className="space-y-6 pt-8">
                        <h2 className="text-2xl font-bold md:text-3xl">What makes it solid</h2>
                        <dl className="grid gap-x-10 gap-y-6 md:grid-cols-2">
                            {project.highlights.map((item) => (
                                <div key={item.title}>
                                    <dt className="text-lg font-semibold">{item.title}</dt>
                                    <dd className="mt-1 leading-relaxed text-muted-foreground">{item.text}</dd>
                                </div>
                            ))}
                        </dl>
                    </section>
                )}
            </div>
        </div>
    );
}
