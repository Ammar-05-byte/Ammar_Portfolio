"use client";

import Image from "next/image";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

const activities = [
    {
        logo: "/images/csi-logo.png",
        role: "Senior Core Management",
        organization: "Computer Society of India - VIT Student Chapter",
        description: "Leading strategic initiatives and coordinating cross-functional teams to drive technical workshops, hackathons, and industry connect sessions. Responsible for mentoring junior members and fostering a culture of innovation within the chapter.",
    },
    {
        logo: "/images/iic-logo.png",
        role: "IIC Events Team Member",
        organization: "Institution's Innovation Council, VIT Vellore",
        description: "Planning, organizing, and executing a wide range of events aligned with the diverse domains of the Institution's Innovation Council (IIC).",
    },
    {
        logo: "/images/iic-logo.png",
        role: "IIC Lateral Trainee",
        organization: "Institution's Innovation Council",
        description: "Enhancing participation from VAIAL School, VIT Vellore, towards Startup initiatives while effectively communicating the vision and objectives of the Institution's Innovation Council (IIC).",
    },
];

/**
 * Extra-Curricular Activities section
 */
export function ExtraCurricular() {
    return (
        <section id="experience" className="py-24 sm:py-32" aria-label="Extra-Curricular Activities">
            <div className="section-container">
                <SectionHeading
                    title="Extra-Curricular Activities"
                    subtitle="Leadership roles and community involvement"
                />

                <div className="mt-16 grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
                    {activities.map((activity, index) => (
                        <AnimatedSection key={activity.role} delay={0.15 * index}>
                            <div className="group h-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-8 transition-all duration-300 hover:border-bronze/30 hover:shadow-xl hover:shadow-bronze/5 hover:-translate-y-2">
                                <div className="mb-6 relative h-16 w-16 overflow-hidden rounded-xl bg-white p-2 mx-auto">
                                    <Image
                                        src={activity.logo}
                                        alt={`${activity.organization} logo`}
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                                <h3 className="text-xl font-bold text-[var(--color-text)] text-center">
                                    {activity.role}
                                </h3>
                                <p className="mt-3 text-sm font-medium text-bronze text-center">
                                    {activity.organization}
                                </p>
                                <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)] text-center">
                                    {activity.description}
                                </p>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </section>
    );
}
