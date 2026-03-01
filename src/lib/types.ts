/* ─── TypeScript interfaces for the portfolio ─── */

export interface Project {
    id: string;
    title: string;
    description: string;
    longDescription: string;
    image: string;
    tags: string[];
    liveUrl?: string;
    githubUrl?: string;
    features: string[];
    year: string;
}

export interface Skill {
    name: string;
    level: number; // 0-100
    icon?: string;
}

export interface SkillCategory {
    title: string;
    skills: Skill[];
}

export interface Testimonial {
    id: string;
    name: string;
    role: string;
    company: string;
    content: string;
    avatar: string;
}

export interface SocialLink {
    name: string;
    url: string;
    icon: string;
}

export interface NavItem {
    label: string;
    href: string;
}
