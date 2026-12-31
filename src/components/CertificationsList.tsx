import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { Certification } from "@/types/portfolio";

export function CertificationsList({ certifications }: { certifications: Certification[] }) {
    return (
        <ul className="mx-auto max-w-3xl divide-y divide-white/10">
            {certifications.map((cert) => (
                <li key={cert.name} className="flex items-center gap-4 py-5">
                    <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white">
                        {cert.logo ? (
                            <Image src={cert.logo} alt="" fill sizes="48px" className="object-contain p-1.5" />
                        ) : (
                            <span className="font-bold text-background">{cert.issuer.split(" ").map((word) => word[0]).join("").slice(0, 2)}</span>
                        )}
                    </div>
                    <div className="min-w-0 flex-1">
                        <p className="font-semibold leading-snug">{cert.name}</p>
                        <p className="mt-1 text-sm text-muted-foreground">{[cert.issuer, cert.date].filter(Boolean).join(", ")}</p>
                    </div>
                    {cert.url && (
                        <a href={cert.url} target="_blank" rel="noopener noreferrer" aria-label={`View course: ${cert.name}`} className="p-2 text-muted-foreground transition-colors hover:text-foreground">
                            <ExternalLink className="h-5 w-5" />
                        </a>
                    )}
                </li>
            ))}
        </ul>
    );
}
