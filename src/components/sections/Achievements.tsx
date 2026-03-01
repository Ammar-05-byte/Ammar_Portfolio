"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Trophy, Award } from "lucide-react";

const achievements = [
    {
        icon: <Trophy size={28} />,
        title: "NTSE Scholar",
        subtitle: "National Talent Search Examination",
        issuer: "NCERT, Government of India",
        date: "Jan 2021",
        description: "NTSE is a national-level examination conducted for Class X students across India. Scholarships are awarded to the top 2500 students nationwide. Qualified both Stage 1 and Stage 2.",
    },
    {
        icon: <Award size={28} />,
        title: "Qualifier – SIH Internal Hackathon 2025",
        subtitle: "",
        issuer: "Vellore Institute of Technology",
        date: "Sep 2025",
        description: "Secured a position in the top 100 teams (out of 300) across VIT, earning the opportunity to represent VIT Vellore.",
    },
];

/**
 * Achievements section showcasing awards and recognitions
 */
export function Achievements() {
    return (
        <section id="achievements" className="py-24 sm:py-32" aria-label="Achievements">
            <div className="section-container">
                <SectionHeading
                    title="Achievements"
                    subtitle="Recognition and accomplishments"
                />

                <div className="mt-16 grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
                    {achievements.map((achievement, index) => (
                        <AnimatedSection key={achievement.title} delay={0.15 * index}>
                            <div className="group h-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-8 transition-all duration-300 hover:border-bronze/30 hover:shadow-xl hover:shadow-bronze/5 hover:-translate-y-1">
                                <div className="flex items-start gap-4">
                                    <div className="flex-shrink-0 inline-flex rounded-xl bg-bronze/10 p-4 text-bronze transition-colors group-hover:bg-bronze/20">
                                        {achievement.icon}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold text-[var(--color-text)]">
                                            {achievement.title}
                                        </h3>
                                        {achievement.subtitle && (
                                            <p className="text-sm text-[var(--color-text-secondary)] mt-1">
                                                {achievement.subtitle}
                                            </p>
                                        )}
                                        <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
                                            <span className="text-bronze font-medium">{achievement.issuer}</span>
                                            <span className="text-[var(--color-text-secondary)]">•</span>
                                            <span className="text-[var(--color-text-secondary)]">{achievement.date}</span>
                                        </div>
                                    </div>
                                </div>
                                <p className="mt-5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                                    {achievement.description}
                                </p>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </section>
    );
}
