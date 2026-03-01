"use client";

import { AnimatedSection } from "./AnimatedSection";

interface SectionHeadingProps {
    title: string;
    subtitle?: string;
    align?: "left" | "center";
}

/**
 * Consistent section heading with animated reveal.
 * Used at the top of each major section.
 */
export function SectionHeading({
    title,
    subtitle,
    align = "center",
}: SectionHeadingProps) {
    return (
        <AnimatedSection
            className={`mb-16 ${align === "center" ? "text-center" : "text-left"}`}
        >
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                {title}
                <span className="text-gradient">.</span>
            </h2>
            {subtitle && (
                <p className="mx-auto mt-4 max-w-2xl text-lg text-[var(--color-text-secondary)]">
                    {subtitle}
                </p>
            )}
            {/* Decorative line */}
            <div
                className={`mt-6 h-1 w-16 rounded-full bg-bronze ${align === "center" ? "mx-auto" : ""
                    }`}
            />
        </AnimatedSection>
    );
}
