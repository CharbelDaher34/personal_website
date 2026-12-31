export interface TitledText {
    title: string;
    text: string;
}

export interface Architecture {
    caption: string;
    layers: { label: string; nodes: { name: string; detail: string }[] }[];
}

export interface Project {
    title: string;
    slug: { current: string };
    short_summary: string;
    featured: boolean;
    context?: string;
    /** A real product in use: shown first, larger, with a green badge. */
    live?: boolean;
    in_cv?: boolean;
    images?: string[];
    image_alt?: string;
    tech_stack: string[];
    description?: string;
    steps?: TitledText[];
    architecture?: Architecture;
    highlights?: TitledText[];
    project_url?: string;
    video_url?: string;
}

export interface ExperienceJob {
    job_title: string;
    company: string;
    location: string;
    start_date: string;
    end_date?: string;
    description: string;
    achievements?: string[];
    /** Extra lines that appear only in the CV. */
    cv_achievements?: string[];
    logo?: string;
}

export interface Education {
    school: string;
    degree: string;
    location: string;
    startDate: string;
    endDate: string;
}

export interface Certification {
    name: string;
    logo?: string;
    issuer: string;
    date?: string;
    url?: string;
}

export interface PersonalInfo {
    name: string;
    email: string;
    phone?: string;
    linkedin?: string;
    github?: string;
    role: string;
    headline: { before: string; highlight: string; after: string };
    tagline: string;
    seo_description: string;
    bio: string;
    location: string;
    profile_photo?: string;
    /** Set only to use your own PDF in place of the generated CV. */
    cv_url?: string;
}

export interface Service {
    title: string;
    description: string;
    icon: string;
}

export interface PortfolioData {
    personalInfo: PersonalInfo;
    education: Education[];
    experience: ExperienceJob[];
    projects: Project[];
    skills: { label: string; items: string[] }[];
    languages: string[];
    services: Service[];
    certifications: Certification[];
}
