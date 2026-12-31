import { HeroSection } from "@/components/HeroSection";
import { FeaturedProjectsSection } from "@/components/FeaturedProjectsSection";
import { ServicesSection } from "@/components/ServicesSection";
import { portfolio } from "@/lib/portfolio";

export default function Home() {
  const featuredProjects = portfolio.projects.filter((p) => p.featured);
  const services = portfolio.services;

  return (
    <div className="flex flex-col min-h-screen w-full">
      <HeroSection info={portfolio.personalInfo} />
      {services.length > 0 && <ServicesSection services={services} />}
      {featuredProjects.length > 0 && <FeaturedProjectsSection projects={featuredProjects} />}
    </div>
  );
}
