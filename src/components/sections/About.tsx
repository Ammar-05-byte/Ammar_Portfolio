"use client";

import Image from "next/image";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

const education = [
    {
        logo: "/images/vit-logo.png",
        institution: "Vellore Institute of Technology (VIT)",
        degree: "Bachelor of Technology - BTech, Computer Science and Engineering (Cyber Security)",
        duration: "2024 - 2028",
        grade: "8.5 CGPA",
    },
    {
        logo: "/images/amu-logo.png",
        institution: "Aligarh Muslim University",
        degree: "Class XII, Senior Secondary School Examination",
        duration: "2021 - 2023",
        grade: "92%",
    },
];

/**
 * About section with refined description and education
 */
export function About() {
    return (
        <section id="about" className="py-24 sm:py-32" aria-label="About">
            <div className="section-container">
                <SectionHeading
                    title="About Me"
                    subtitle="Passionate learner, aspiring innovator"
                />

                {/* About Description */}
                <AnimatedSection className="mx-auto max-w-3xl text-center mt-12" delay={0.2}>
                    <p className="text-lg leading-relaxed text-[var(--color-text-secondary)] mb-6">
                        I am a passionate Computer Science student and early-stage developer driven by curiosity and continuous growth. I am actively building AI-powered tools and exploring scalable digital systems while strengthening my foundations in software engineering.
                    </p>
                    <p className="text-lg leading-relaxed text-[var(--color-text-secondary)]">
                        As an emerging developer, I believe in learning by building experimenting with real-world problems, collaborating with teams, and constantly pushing myself beyond comfort zones. My journey is at an early stage, but my commitment to growth, innovation, and long-term impact remains strong.
                    </p>
                </AnimatedSection>

                {/* Education Section */}
                <div className="mt-20">
                    <AnimatedSection delay={0.1}>
                        <h2 className="text-2xl font-bold text-center mb-12">Education</h2>
                    </AnimatedSection>
                    
                    <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto items-stretch">
                        {education.map((edu, index) => (
                            <AnimatedSection key={edu.institution} delay={0.2 + 0.1 * index} className="h-full">
                                <div className="group h-full flex gap-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 transition-all duration-300 hover:border-bronze/30 hover:shadow-xl hover:shadow-bronze/5 hover:-translate-y-1">
                                    <div className="flex-shrink-0">
                                        <div className="relative h-16 w-16 overflow-hidden rounded-xl bg-white p-2">
                                            <Image
                                                src={edu.logo}
                                                alt={`${edu.institution} logo`}
                                                fill
                                                className="object-contain"
                                            />
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-lg font-bold text-[var(--color-text)]">
                                            {edu.institution}
                                        </h3>
                                        <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                                            {edu.degree}
                                        </p>
                                        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
                                            <span className="text-bronze font-medium">{edu.duration}</span>
                                            <span className="text-[var(--color-text-secondary)]">•</span>
                                            <span className="text-[var(--color-text-secondary)]">Grade: {edu.grade}</span>
                                        </div>
                                    </div>
                                </div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
