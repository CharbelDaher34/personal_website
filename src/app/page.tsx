import { HeroSection } from "@/components/HeroSection";
import { FeaturedProjectsSection } from "@/components/FeaturedProjectsSection";
import { WhatIBuildSection } from "@/components/WhatIBuildSection";
import { ServicesSection } from "@/components/ServicesSection";
import { portfolio } from "@/lib/portfolio";

export default function Home() {
  const featuredProjects = portfolio.projects.filter((p) => p.featured);
  const services = portfolio.services;

  return (
    <div className="flex flex-col min-h-screen w-full">
      <HeroSection info={portfolio.personalInfo} />
      {portfolio.whatIBuild && <WhatIBuildSection content={portfolio.whatIBuild} projects={portfolio.projects} />}
      {featuredProjects.length > 0 && <FeaturedProjectsSection projects={featuredProjects} />}
      {services.length > 0 && <ServicesSection services={services} />}
    </div>
  );
}
