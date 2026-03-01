"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { skillCategories } from "@/lib/data";

/**
 * Skills section with category tabs and animated progress bars.
 * Each bar animates its width from 0 to the skill level when in view.
 */
export function Skills() {
    const [activeCategory, setActiveCategory] = useState(0);
    const barsRef = useRef(null);
    const isInView = useInView(barsRef, { once: true, margin: "-50px" });

    return (
        <section
            id="skills"
            className="bg-[var(--color-bg-secondary)] py-24 sm:py-32"
            aria-label="Skills"
        >
            <div className="section-container">
                <SectionHeading
                    title="Skills & Expertise"
                    subtitle="Technologies and tools I work with"
                />

                {/* Category Tabs */}
                <AnimatedSection className="flex flex-wrap justify-center gap-3">
                    {skillCategories.map((category, index) => (
                        <button
                            key={category.title}
                            onClick={() => setActiveCategory(index)}
                            className={`focus-ring rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ${activeCategory === index
                                    ? "bg-bronze text-charcoal shadow-lg shadow-bronze/20"
                                    : "border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-bronze/30 hover:text-[var(--color-text)]"
                                }`}
                            aria-pressed={activeCategory === index}
                        >
                            {category.title}
                        </button>
                    ))}
                </AnimatedSection>

                {/* Skill Bars */}
                <div ref={barsRef} className="mx-auto mt-12 max-w-2xl space-y-6">
                    {skillCategories[activeCategory].skills.map((skill, index) => (
                        <AnimatedSection key={skill.name} delay={0.08 * index}>
                            <div className="group">
                                <div className="mb-2 flex items-center justify-between">
                                    <span className="text-sm font-medium">{skill.name}</span>
                                    <span className="text-sm text-[var(--color-text-secondary)]">
                                        {skill.level}%
                                    </span>
                                </div>
                                <div className="h-2.5 overflow-hidden rounded-full bg-[var(--color-border)]">
                                    <motion.div
                                        className="h-full rounded-full bg-gradient-to-r from-bronze-dark via-bronze to-bronze-light"
                                        initial={{ width: 0 }}
                                        animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                                        transition={{
                                            duration: 1,
                                            delay: 0.15 * index,
                                            ease: [0.25, 0.4, 0.25, 1],
                                        }}
                                    />
                                </div>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </section>
    );
}
