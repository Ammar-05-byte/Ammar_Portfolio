import { Project, SkillCategory, Testimonial, NavItem } from "./types";

/* ─── Navigation ─── */
export const navItems: NavItem[] = [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Achievements", href: "#achievements" },
    { label: "Contact", href: "#contact" },
];

/* ─── Projects ─── */
export const projects: Project[] = [
    {
        id: "project-1",
        title: "E-Commerce Platform",
        description:
            "A full-stack e-commerce solution with real-time inventory, Stripe payments, and AI-powered product recommendations.",
        longDescription:
            "Built from scratch using Next.js 14, this enterprise-grade e-commerce platform handles thousands of daily transactions. Features include dynamic product filtering, wishlist management, multi-currency support, and an admin dashboard with real-time analytics.",
        image:
            "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=500&fit=crop",
        tags: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
        liveUrl: "https://example.com",
        githubUrl: "https://github.com",
        features: [
            "Real-time inventory management",
            "AI-powered recommendations",
            "Multi-currency checkout",
            "Admin analytics dashboard",
        ],
        year: "2024",
    },
    {
        id: "project-2",
        title: "SaaS Analytics Dashboard",
        description:
            "Interactive analytics dashboard with real-time data visualization, custom reports, and team collaboration tools.",
        longDescription:
            "A comprehensive analytics platform designed for SaaS businesses. Built with React and D3.js for stunning data visualizations. Includes custom report builders, scheduled exports, and role-based team access.",
        image:
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
        tags: ["React", "D3.js", "Node.js", "MongoDB"],
        liveUrl: "https://example.com",
        githubUrl: "https://github.com",
        features: [
            "Real-time data streaming",
            "Custom report builder",
            "Role-based access control",
            "Scheduled data exports",
        ],
        year: "2024",
    },
    {
        id: "project-3",
        title: "AI Content Studio",
        description:
            "An AI-powered content management platform with automated SEO optimization and multi-channel publishing.",
        longDescription:
            "This platform leverages GPT-4 and custom ML models to help content teams create, optimize, and distribute content across multiple channels. Features include AI-generated drafts, SEO scoring, and automated social media scheduling.",
        image:
            "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=500&fit=crop",
        tags: ["Next.js", "OpenAI", "Python", "Redis"],
        liveUrl: "https://example.com",
        githubUrl: "https://github.com",
        features: [
            "AI content generation",
            "Real-time SEO scoring",
            "Multi-channel publishing",
            "Performance analytics",
        ],
        year: "2023",
    },
    {
        id: "project-4",
        title: "Fitness Tracking App",
        description:
            "Cross-platform mobile fitness app with workout tracking, nutrition planning, and social challenges.",
        longDescription:
            "A React Native fitness application with a beautiful UI and smooth animations. Integrates with Apple Health and Google Fit for comprehensive health tracking. Social features include community challenges and trainer connections.",
        image:
            "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&h=500&fit=crop",
        tags: ["React Native", "Firebase", "Node.js", "GraphQL"],
        liveUrl: "https://example.com",
        githubUrl: "https://github.com",
        features: [
            "Workout tracking & planning",
            "Nutrition logging",
            "Social challenges",
            "Health API integrations",
        ],
        year: "2023",
    },
    {
        id: "project-5",
        title: "Real Estate Marketplace",
        description:
            "Modern property listing platform with virtual tours, mortgage calculators, and agent matching.",
        longDescription:
            "A sophisticated real estate platform featuring 3D property tours, advanced search filters with map integration, and an intelligent agent matching system. Built for performance with server-side rendering and image optimization.",
        image:
            "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=500&fit=crop",
        tags: ["Next.js", "Three.js", "PostgreSQL", "MapBox"],
        liveUrl: "https://example.com",
        githubUrl: "https://github.com",
        features: [
            "3D virtual tours",
            "Interactive map search",
            "Mortgage calculator",
            "AI agent matching",
        ],
        year: "2023",
    },
    {
        id: "project-6",
        title: "Collaborative Design Tool",
        description:
            "Real-time collaborative design tool for teams with version control and design system management.",
        longDescription:
            "A Figma-inspired collaborative design tool built for the web. Supports real-time cursors, canvas editing with WebSocket sync, version history, and a design token system for maintaining consistency across projects.",
        image:
            "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=500&fit=crop",
        tags: ["React", "WebSocket", "Canvas API", "AWS"],
        liveUrl: "https://example.com",
        githubUrl: "https://github.com",
        features: [
            "Real-time collaboration",
            "Canvas-based editing",
            "Version control",
            "Design system tokens",
        ],
        year: "2022",
    },
];

/* ─── Skills ─── */
export const skillCategories: SkillCategory[] = [
    {
        title: "Frontend",
        skills: [
            { name: "React / Next.js", level: 95 },
            { name: "TypeScript", level: 92 },
            { name: "Tailwind CSS", level: 90 },
            { name: "Framer Motion", level: 85 },
            { name: "Vue.js", level: 78 },
        ],
    },
    {
        title: "Backend",
        skills: [
            { name: "Node.js", level: 90 },
            { name: "Python", level: 82 },
            { name: "PostgreSQL", level: 85 },
            { name: "GraphQL", level: 80 },
            { name: "REST APIs", level: 92 },
        ],
    },
    {
        title: "Design",
        skills: [
            { name: "Figma", level: 88 },
            { name: "UI/UX Design", level: 85 },
            { name: "Prototyping", level: 82 },
            { name: "Design Systems", level: 80 },
            { name: "Motion Design", level: 75 },
        ],
    },
    {
        title: "Tools",
        skills: [
            { name: "Git / GitHub", level: 92 },
            { name: "Docker", level: 80 },
            { name: "AWS / Vercel", level: 85 },
            { name: "CI/CD", level: 82 },
            { name: "Testing", level: 78 },
        ],
    },
];

/* ─── Testimonials ─── */
export const testimonials: Testimonial[] = [
    {
        id: "testimonial-1",
        name: "Sarah Chen",
        role: "Product Manager",
        company: "TechCorp",
        content:
            "Ammar transformed our vision into a stunning digital experience. His attention to detail and ability to create smooth, performant interfaces is truly exceptional. The project was delivered ahead of schedule with impeccable quality.",
        avatar:
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    },
    {
        id: "testimonial-2",
        name: "Michael Torres",
        role: "CTO",
        company: "StartupXYZ",
        content:
            "Working with Ammar was a game-changer for our platform. He brought deep technical expertise and a design sensibility that elevated our product. His code is clean, well-documented, and maintainable.",
        avatar:
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    },
    {
        id: "testimonial-3",
        name: "Emily Rodriguez",
        role: "Design Director",
        company: "AgencyPro",
        content:
            "Ammar bridges the gap between design and development like no one else. He took our Figma designs and brought them to life with pixel-perfect accuracy and beautiful animations that delighted our users.",
        avatar:
            "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    },
    {
        id: "testimonial-4",
        name: "David Kim",
        role: "Founder",
        company: "InnovateLab",
        content:
            "Ammar is not just a developer — he's a strategic partner. He challenged our assumptions, suggested improvements we hadn't considered, and delivered a product that exceeded our expectations in every way.",
        avatar:
            "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    },
];

/* ─── Social Links ─── */
export const socialLinks = [
    { name: "GitHub", url: "https://github.com/Ammar-05-byte", icon: "github" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/ammar-abdullah781", icon: "linkedin" },
];
