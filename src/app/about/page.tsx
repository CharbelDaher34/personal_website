import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { cvFileName, cvUrl, portfolio } from "@/lib/portfolio";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";


export default function AboutPage() {
    const about = portfolio.personalInfo;

    return (
        <div className="container pt-28 pb-12 md:pb-24">
            <div className="grid gap-12 md:grid-cols-2 items-start">
                {about.profile_photo && <div className="relative aspect-square overflow-hidden rounded-xl shadow-xl">
                    <Image
                        src={about.profile_photo}
                        alt="Profile Photo"
                        fill
                        className="object-cover"
                        priority
                    />
                </div>}
                <div className="flex flex-col gap-6">
                    <h1 className="text-4xl font-bold tracking-tight">About Me</h1>
                    <MarkdownRenderer content={about.bio} />
                        <div className="flex gap-4">
                            <Button asChild>
                                <a href={cvUrl} download={cvFileName}>
                                    <Download className="mr-2 h-4 w-4" /> Download CV
                                </a>
                            </Button>
                        </div>
                </div>
            </div>
        </div>
    );
}
